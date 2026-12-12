import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import path from "node:path";
import test, { after } from "node:test";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";

const root = fileURLToPath(new URL("..", import.meta.url));
const vite = await createServer({
  appType: "custom",
  configFile: false,
  root,
  resolve: { alias: { "@": root } },
  server: { middlewareMode: true },
});

after(async () => {
  await vite.close();
});

test("sync API route excludes eod_reports, removes isolate cache, and enforces no-store + 502 on failure", async () => {
  const syncRouteSource = await readFile(path.join(root, "app/api/employee/sync/route.ts"), "utf8");

  assert.match(syncRouteSource, /export const dynamic = "force-dynamic";/);
  assert.match(syncRouteSource, /"Cache-Control":\s*"no-store/);
  assert.doesNotMatch(syncRouteSource, /inMemoryEmployeeCache/);
  assert.doesNotMatch(syncRouteSource, /\beod_reports:\s*emp\.eodReports/);
  assert.match(syncRouteSource, /changedEmployeeIds/);
  assert.match(syncRouteSource, /status:\s*502/);
  assert.match(syncRouteSource, /persistedToSupabase:\s*false/);
});

test("eod API route enforces dynamic no-store responses and avoids merging stale cache over Supabase", async () => {
  const eodRouteSource = await readFile(path.join(root, "app/api/employee/eod/route.ts"), "utf8");

  assert.match(eodRouteSource, /export const dynamic = "force-dynamic";/);
  assert.match(eodRouteSource, /"Cache-Control":\s*"no-store/);
  assert.doesNotMatch(eodRouteSource, /cachedEodReports\.forEach/);
});

test("employee-data client sync checks persistedToSupabase, serializes pushes, and guards stale GETs", async () => {
  const dataSource = await readFile(path.join(root, "lib/employee-data.ts"), "utf8");

  assert.match(dataSource, /data\?\.persistedToSupabase !== true/);
  assert.match(dataSource, /enqueuePushToSupabase/);
  assert.match(dataSource, /localMutationSeq !== seqBeforeFetch/);
  assert.match(dataSource, /export function getLocalMutationSeq/);
  assert.match(dataSource, /export function isEmployeeSyncInFlight/);
});

test("employee-portal debounces realtime syncs, guards single-flight GETs, and tracks local mutations", async () => {
  const portalSource = await readFile(path.join(root, "components/employee-portal.tsx"), "utf8");

  assert.match(portalSource, /let isSyncingRemote = false;/);
  assert.match(portalSource, /const scheduleRealtimeSync = \(\) =>/);
  assert.match(portalSource, /getLocalMutationSeq\(\) !== seqBefore/);
  assert.match(portalSource, /hasPendingEmployeeSync\(\)/);

  // Every saveStoredEmployees call should pass a target scope (or affectedEmpIds)
  const saveCalls = portalSource.match(/saveStoredEmployees\([^)]*\)/g) || [];
  assert.ok(saveCalls.length >= 25, `Expected >=25 saveStoredEmployees calls, found ${saveCalls.length}`);
  for (const call of saveCalls) {
    assert.match(call, /,/, `Expected changedEmployeeIds argument in ${call}`);
  }
});

test("sync POST handler omits eod_reports, filters changedEmployeeIds, and returns 502 on Supabase failure", async () => {
  const originalFetch = globalThis.fetch;
  const routeMod = await vite.ssrLoadModule("/app/api/employee/sync/route.ts");
  const { INITIAL_EMPLOYEES } = await vite.ssrLoadModule("/lib/employee-data.ts");

  try {
    // 1. Verify failure status propagation (502 instead of false 200)
    globalThis.fetch = async (url, init) => {
      const urlStr = String(url);
      if (urlStr.includes("/rest/v1/ems_employees")) {
        const body = JSON.parse(String(init?.body || "{}"));
        assert.equal("eod_reports" in body, false, "Upsert payload must not include non-existent eod_reports column");
        return new Response(JSON.stringify({ message: "db error" }), { status: 400 });
      }
      return new Response("[]", { status: 200 });
    };

    const failReq = new Request("http://localhost/api/employee/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employees: INITIAL_EMPLOYEES,
        changedEmployeeIds: ["emp-bdi-001"],
      }),
    });
    const failRes = await routeMod.POST(failReq);
    assert.equal(failRes.status, 502);
    const failJson = await failRes.json();
    assert.equal(failJson.success, false);
    assert.equal(failJson.persistedToSupabase, false);
    assert.match(failRes.headers.get("cache-control") || "", /no-store/);

    // 2. Verify changedEmployeeIds scoping and 200 persistedToSupabase: true on success
    const upsertedEmployeeIds = [];
    globalThis.fetch = async (url, init) => {
      const urlStr = String(url);
      if (urlStr.includes("/rest/v1/ems_employees") && init?.method === "POST") {
        const body = JSON.parse(String(init.body));
        upsertedEmployeeIds.push(body.id);
        assert.equal("eod_reports" in body, false);
        return new Response(null, { status: 204 });
      }
      if (urlStr.includes("/rest/v1/ems_leads") && init?.method === "GET") {
        return new Response("[]", { status: 200 });
      }
      if (urlStr.includes("/rest/v1/ems_workflow_tasks") && init?.method === "GET") {
        return new Response("[]", { status: 200 });
      }
      return new Response(null, { status: 204 });
    };

    const okReq = new Request("http://localhost/api/employee/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        employees: INITIAL_EMPLOYEES,
        changedEmployeeIds: ["emp-bdi-001"],
      }),
    });
    const okRes = await routeMod.POST(okReq);
    assert.equal(okRes.status, 200);
    const okJson = await okRes.json();
    assert.equal(okJson.success, true);
    assert.equal(okJson.persistedToSupabase, true);
    assert.deepEqual(upsertedEmployeeIds, ["emp-bdi-001"]);
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("client sync serializes pushes, keeps pending flag on 502, and discards stale GETs", async () => {
  const originalWindow = globalThis.window;
  const originalLocalStorage = globalThis.localStorage;
  const originalFetch = globalThis.fetch;
  const originalCustomEvent = globalThis.CustomEvent;

  const storageMap = new Map();
  const mockLocalStorage = {
    getItem: (k) => (storageMap.has(k) ? storageMap.get(k) : null),
    setItem: (k, v) => storageMap.set(k, String(v)),
    removeItem: (k) => storageMap.delete(k),
  };

  globalThis.localStorage = mockLocalStorage;
  globalThis.CustomEvent = class MockCustomEvent {
    constructor(type, init) {
      this.type = type;
      this.detail = init?.detail;
    }
  };
  globalThis.window = {
    dispatchEvent: () => true,
  };

  try {
    const mod = await vite.ssrLoadModule("/lib/employee-data.ts");
    const sample = structuredClone(mod.INITIAL_EMPLOYEES);

    // 1. Failed POST (502 / persistedToSupabase: false) must preserve pending sync marker
    globalThis.fetch = async () =>
      new Response(JSON.stringify({ success: false, persistedToSupabase: false }), {
        status: 502,
        headers: { "Content-Type": "application/json" },
      });

    mod.saveStoredEmployees(sample, ["emp-bdi-001"]);
    await new Promise((r) => setTimeout(r, 20));
    assert.equal(mod.hasPendingEmployeeSync(), true);

    // 2. Concurrent POST serialization & stale GET rejection
    let releaseFirstPost;
    const firstPostGate = new Promise((resolve) => {
      releaseFirstPost = resolve;
    });
    let postCount = 0;
    const postPayloads = [];

    globalThis.fetch = async (url, init) => {
      if (init?.method === "POST") {
        postCount += 1;
        const parsed = JSON.parse(String(init.body));
        postPayloads.push(parsed.employees.find((e) => e.id === "emp-bdi-001")?.leads?.length ?? 0);
        if (postCount === 1) {
          await firstPostGate;
        }
        return new Response(JSON.stringify({ success: true, persistedToSupabase: true }), {
          status: 200,
          headers: { "Content-Type": "application/json" },
        });
      }
      // GET interrupted by a new local mutation mid-flight
      mod.saveStoredEmployees(sample, ["emp-bdi-001"]);
      return new Response(JSON.stringify({ success: true, source: "supabase", employees: sample }), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      });
    };

    const withOneLead = structuredClone(sample);
    withOneLead.find((e) => e.id === "emp-bdi-001").leads = [
      {
        id: "lead-1",
        clientName: "Lead One",
        contactPerson: "A",
        channel: "WhatsApp",
        corridor: "Sri Lanka SME",
        dealValue: "LKR 100,000",
        stage: "New Lead",
        nextFollowUp: "Today",
        notes: "n",
      },
    ];
    const withTwoLeads = structuredClone(withOneLead);
    withTwoLeads.find((e) => e.id === "emp-bdi-001").leads.push({
      id: "lead-2",
      clientName: "Lead Two",
      contactPerson: "B",
      channel: "WhatsApp",
      corridor: "Sri Lanka SME",
      dealValue: "LKR 200,000",
      stage: "New Lead",
      nextFollowUp: "Today",
      notes: "n",
    });

    mod.saveStoredEmployees(withOneLead, ["emp-bdi-001"]);
    mod.saveStoredEmployees(withTwoLeads, ["emp-bdi-001"]);
    assert.equal(postCount, 1, "Second push must wait until first push completes");
    releaseFirstPost();
    await new Promise((r) => setTimeout(r, 30));

    assert.equal(postCount, 2, "Queued push should drain sequentially after first completes");
    assert.deepEqual(postPayloads, [1, 2]);
    assert.equal(mod.hasPendingEmployeeSync(), false);

    // Now test that a GET overtaken by a local mutation mid-flight returns null
    const staleResult = await mod.fetchEmployeesFromSupabase();
    assert.equal(staleResult, null, "Stale GET overtaken by a local mutation must be discarded");
    await new Promise((r) => setTimeout(r, 20));
  } finally {
    globalThis.window = originalWindow;
    globalThis.localStorage = originalLocalStorage;
    globalThis.fetch = originalFetch;
    globalThis.CustomEvent = originalCustomEvent;
  }
});

test("pipeline includes Follow-up Needed and Not Interested stages in types, dropdowns, badges, and activeLeads", async () => {
  const dataSource = await readFile(path.join(root, "lib/employee-data.ts"), "utf8");
  const portalSource = await readFile(path.join(root, "components/employee-portal.tsx"), "utf8");

  assert.match(dataSource, /\|\s*"Follow-up Needed"/);
  assert.match(dataSource, /\|\s*"Not Interested"/);

  const followUpOptions = portalSource.match(/<option value="Follow-up Needed">Follow-up Needed<\/option>/g) || [];
  const notInterestedOptions = portalSource.match(/<option value="Not Interested">Not Interested<\/option>/g) || [];
  assert.equal(followUpOptions.length, 2, "Expected Follow-up Needed option in both card dropdown and edit modal");
  assert.equal(notInterestedOptions.length, 2, "Expected Not Interested option in both card dropdown and edit modal");

  assert.match(portalSource, /"Follow-up Needed":\s*"stage-amber"/);
  assert.match(portalSource, /"Not Interested":\s*"stage-danger"/);
  assert.match(portalSource, /l\.stage !== "Closed Won" && l\.stage !== "Not Interested"/);
});

test("weekly schedule includes Saturday and 48.0 hrs standard with only Sunday off", async () => {
  const portalSource = await readFile(path.join(root, "components/employee-portal.tsx"), "utf8");

  assert.match(
    portalSource,
    /dayNames\s*=\s*\["Monday",\s*"Tuesday",\s*"Wednesday",\s*"Thursday",\s*"Friday",\s*"Saturday"\]/
  );
  assert.match(portalSource, /Monday to Saturday/);
  assert.doesNotMatch(portalSource, /Monday to Friday/);
  assert.match(portalSource, /48\.0 hrs standard/);
  assert.match(portalSource, /\/ 48\.0 hrs standard/);
  assert.match(portalSource, /return day === 0;/);
});

test("computeEffectiveActivityStatus and formatDurationCompact classify active, away, idle, and offline states", async () => {
  const { computeEffectiveActivityStatus, formatDurationCompact } = await vite.ssrLoadModule(
    "/lib/employee-data.ts"
  );

  assert.equal(formatDurationCompact(0), "0m");
  assert.equal(formatDurationCompact(45), "45s");
  assert.equal(formatDurationCompact(720), "12m");
  assert.equal(formatDurationCompact(8100), "2h 15m");

  const nowMs = Date.parse("2026-12-11T10:00:00.000Z");
  const baseTel = {
    date: "2026-12-11",
    status: "active",
    sessionStartedAt: "2026-12-11T09:00:00.000Z",
    lastInteractionAt: "2026-12-11T09:59:30.000Z",
    lastHeartbeatAt: "2026-12-11T09:59:50.000Z",
    activeSecondsToday: 2700,
    idleSecondsToday: 300,
    tabHiddenSecondsToday: 0,
    interactionCountToday: 120,
    idleAlertsCount: 0,
    tabVisible: true,
    workMode: "Remote",
    recentIdleEvents: [],
  };

  const activeRes = computeEffectiveActivityStatus(baseTel, nowMs);
  assert.equal(activeRes.status, "active");
  assert.equal(activeRes.liveIdleSeconds, 0);
  assert.equal(activeRes.productivityPct, 90);

  const awayRes = computeEffectiveActivityStatus(
    { ...baseTel, status: "away", tabVisible: false },
    nowMs
  );
  assert.equal(awayRes.status, "away");

  const idleRes = computeEffectiveActivityStatus(
    {
      ...baseTel,
      lastInteractionAt: "2026-12-11T09:54:00.000Z",
      currentIdleSince: "2026-12-11T09:54:00.000Z",
    },
    nowMs
  );
  assert.equal(idleRes.status, "idle");
  assert.equal(idleRes.liveIdleSeconds, 360);

  const offlineRes = computeEffectiveActivityStatus(
    { ...baseTel, lastHeartbeatAt: "2026-12-11T09:57:00.000Z" },
    nowMs
  );
  assert.equal(offlineRes.status, "offline");
});

test("activity_heartbeat persists telemetry inside attendance without touching leads or KPIs, and GET extracts it cleanly", async () => {
  const originalFetch = globalThis.fetch;
  const routeMod = await vite.ssrLoadModule("/app/api/employee/sync/route.ts");
  const { ACTIVITY_TELEMETRY_DATE_KEY } = await vite.ssrLoadModule("/lib/employee-data.ts");

  const sampleTelemetry = {
    date: "2026-12-11",
    status: "active",
    sessionStartedAt: "2026-12-11T09:00:00.000Z",
    lastInteractionAt: "2026-12-11T09:59:30.000Z",
    lastHeartbeatAt: "2026-12-11T09:59:50.000Z",
    activeSecondsToday: 1200,
    idleSecondsToday: 0,
    tabHiddenSecondsToday: 0,
    interactionCountToday: 42,
    idleAlertsCount: 0,
    tabVisible: true,
    workMode: "Remote",
    recentIdleEvents: [],
  };

  let patchedPayload = null;
  try {
    globalThis.fetch = async (url, init) => {
      const urlStr = String(url);
      if (urlStr.includes("/rest/v1/ems_employees") && init?.method === "GET") {
        return new Response(
          JSON.stringify([
            {
              id: "emp-bdi-001",
              employee_id: "CX-EMP-041",
              name: "Ikram Lantra",
              email: "ikram@creativex.online",
              role: "employee",
              designation: "Business Development Intern",
              department: "BD",
              attendance: [
                {
                  date: "2026-12-11",
                  checkIn: "09:00",
                  checkOut: "Active",
                  status: "present",
                  workMode: "Remote",
                },
                ...(patchedPayload ? patchedPayload.attendance.filter((a) => a.date === ACTIVITY_TELEMETRY_DATE_KEY) : []),
              ],
              leads: [],
              kpis: [],
              checklist: [],
            },
          ]),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (urlStr.includes("/rest/v1/ems_employees") && init?.method === "PATCH") {
        patchedPayload = JSON.parse(String(init.body));
        assert.equal("leads" in patchedPayload, false);
        assert.equal("kpis" in patchedPayload, false);
        assert.ok(Array.isArray(patchedPayload.attendance));
        assert.ok(
          patchedPayload.attendance.some((a) => a.date === ACTIVITY_TELEMETRY_DATE_KEY),
          "Expected telemetry sentinel inside patched attendance"
        );
        return new Response(null, { status: 204 });
      }
      if (urlStr.includes("/rest/v1/ems_eod_reports")) {
        return new Response("[]", { status: 200 });
      }
      return new Response(null, { status: 204 });
    };

    const hbReq = new Request("http://localhost/api/employee/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "activity_heartbeat",
        employeeId: "emp-bdi-001",
        activityTelemetry: sampleTelemetry,
      }),
    });
    const hbRes = await routeMod.POST(hbReq);
    assert.equal(hbRes.status, 200);
    const hbJson = await hbRes.json();
    assert.equal(hbJson.persistedToSupabase, true);

    const getRes = await routeMod.GET();
    assert.equal(getRes.status, 200);
    const getJson = await getRes.json();
    const intern = getJson.employees.find((e) => e.id === "emp-bdi-001");
    assert.ok(intern);
    assert.equal(intern.activityTelemetry?.activeSecondsToday, 1200);
    assert.equal(
      intern.attendance.some((a) => a.date === ACTIVITY_TELEMETRY_DATE_KEY),
      false,
      "Sentinel row must be stripped from public emp.attendance"
    );
  } finally {
    globalThis.fetch = originalFetch;
  }
});

test("employee-portal includes browser interaction tracking, idle popup modal, and supervisor monitor", async () => {
  const portalSource = await readFile(path.join(root, "components/employee-portal.tsx"), "utf8");

  assert.match(portalSource, /"visibilitychange"/);
  assert.match(portalSource, /pushEmployeeActivityHeartbeat/);
  assert.match(portalSource, /Inactivity Check-In Required/);
  assert.match(portalSource, /Resume Active Session/);
  assert.match(portalSource, /Remote \/ WFH Browser Activity &amp; Productivity Monitor/);
  assert.match(portalSource, /WFH Inactivity Notice — Immediate Supervisor Visibility/);
  assert.match(portalSource, /Remote Productivity Telemetry/);
  assert.match(portalSource, /WFH Focus Score/);
  assert.match(portalSource, /Zero inactivity alerts recorded today/);
  assert.match(portalSource, /\{day\.timeWindowText\}/);
  assert.doesNotMatch(portalSource, /if \(shiftDurationHours <= 0\) shiftDurationHours = 9\.0/);
});

test("attendance Colombo time helpers and multi-session duration calculation are accurate", async () => {
  const {
    formatColomboDateIso,
    formatColomboTime,
    parseTimeStringToSeconds,
    computeAttendanceWorkedSeconds,
    formatExactShiftDuration,
  } = await vite.ssrLoadModule("/lib/employee-data.ts");

  // 2026-12-11T03:30:15Z is 09:00:15 AM in Asia/Colombo (UTC+05:30)
  const colomboMorning = new Date("2026-12-11T03:30:15.000Z");
  assert.equal(formatColomboDateIso(colomboMorning), "2026-12-11");
  assert.equal(formatColomboTime(colomboMorning, true), "09:00:15");
  assert.equal(formatColomboTime(colomboMorning, false), "09:00");

  // Parsing 12h and 24h strings
  assert.equal(parseTimeStringToSeconds("08:58 AM"), 8 * 3600 + 58 * 60);
  assert.equal(parseTimeStringToSeconds("12:00 AM"), 0);
  assert.equal(parseTimeStringToSeconds("12:30 PM"), 12 * 3600 + 30 * 60);
  assert.equal(parseTimeStringToSeconds("06:10 PM"), 18 * 3600 + 10 * 60);
  assert.equal(parseTimeStringToSeconds("17:08:42"), 17 * 3600 + 8 * 60 + 42);
  assert.equal(parseTimeStringToSeconds("Active"), null);

  // Multi-session split shift: 1h morning + 30m afternoon (must NOT count the 2h gap!)
  const splitRecord = {
    date: "2026-12-11",
    checkIn: "09:00:00",
    checkOut: "12:30:00",
    status: "present",
    workMode: "Remote",
    sessions: [
      {
        checkIn: "09:00:00",
        checkOut: "10:00:00",
        checkInIso: "2026-12-11T03:30:00.000Z",
        checkOutIso: "2026-12-11T04:30:00.000Z",
        workMode: "Remote",
      },
      {
        checkIn: "12:00:00",
        checkOut: "12:30:00",
        checkInIso: "2026-12-11T06:30:00.000Z",
        checkOutIso: "2026-12-11T07:00:00.000Z",
        workMode: "Remote",
      },
    ],
  };
  assert.equal(computeAttendanceWorkedSeconds(splitRecord), 5400);
  assert.equal(formatExactShiftDuration(5400), "1h 30m");

  // Live active session ticks accurately without inflating to 9.0h
  const liveNowMs = Date.parse("2026-12-11T04:02:15.000Z");
  const liveShortRecord = {
    date: "2026-12-11",
    checkIn: "09:30:00",
    checkOut: "Active",
    status: "late",
    workMode: "Remote",
    sessions: [
      {
        checkIn: "09:30:00",
        checkInIso: "2026-12-11T04:00:00.000Z",
        workMode: "Remote",
      },
    ],
  };
  assert.equal(computeAttendanceWorkedSeconds(liveShortRecord, liveNowMs), 135);
  assert.equal(formatExactShiftDuration(135), "2m 15s");

  // Legacy short punch (2 minutes) must never inflate to 9.0h
  const legacyShort = {
    date: "2026-12-11",
    checkIn: "17:08",
    checkOut: "17:10",
    status: "late",
    workMode: "Remote",
  };
  assert.equal(computeAttendanceWorkedSeconds(legacyShort), 120);
  assert.equal(formatExactShiftDuration(120), "2m 00s");
});

test("closed telemetry stays closed after checkout and portal gates tracking on Clock-IN/OUT", async () => {
  const { computeEffectiveActivityStatus } = await vite.ssrLoadModule("/lib/employee-data.ts");
  const portalSource = await readFile(path.join(root, "components/employee-portal.tsx"), "utf8");

  // Even 5 hours after checkout/lastHeartbeatAt, closed shift must remain "closed" with 0 liveIdleSeconds
  const hoursLaterMs = Date.parse("2026-12-11T18:30:00.000Z");
  const closedTel = {
    date: "2026-12-11",
    status: "closed",
    trackingState: "closed",
    shiftCheckedInAt: "2026-12-11T03:30:00.000Z",
    shiftCheckedOutAt: "2026-12-11T12:30:00.000Z",
    syncedToSupervisorAt: "2026-12-11T12:30:00.000Z",
    sessionStartedAt: "2026-12-11T03:30:00.000Z",
    lastInteractionAt: "2026-12-11T12:29:50.000Z",
    lastHeartbeatAt: "2026-12-11T12:30:00.000Z",
    activeSecondsToday: 28800,
    idleSecondsToday: 3200,
    tabHiddenSecondsToday: 600,
    interactionCountToday: 840,
    idleAlertsCount: 1,
    tabVisible: false,
    workMode: "Remote",
    recentIdleEvents: [],
  };

  const closedRes = computeEffectiveActivityStatus(closedTel, hoursLaterMs);
  assert.equal(closedRes.status, "closed");
  assert.equal(closedRes.liveIdleSeconds, 0);
  assert.equal(closedRes.productivityPct, 90);

  assert.match(portalSource, /isSessionEmployeeClockedIn/);
  assert.match(portalSource, /trackingState:\s*"closed"/);
  assert.match(portalSource, /telemetrySummary/);
  assert.match(portalSource, /Shift Closed · Synced/);
  assert.match(portalSource, /Awaiting Clock-IN/);
});

test("Remote Clock IN window is enabled only during 09:00–09:15 AM Colombo time and disabled otherwise", async () => {
  const { isWithinClockInWindow } = await vite.ssrLoadModule("/lib/employee-data.ts");
  const portalSource = await readFile(path.join(root, "components/employee-portal.tsx"), "utf8");

  // Colombo is UTC+05:30 -> 09:00:00 Colombo == 03:30:00Z, 09:15:59 Colombo == 03:45:59Z
  assert.equal(isWithinClockInWindow(new Date("2026-12-11T03:29:59.000Z")), false); // 08:59:59 Colombo
  assert.equal(isWithinClockInWindow(new Date("2026-12-11T03:30:00.000Z")), true);  // 09:00:00 Colombo
  assert.equal(isWithinClockInWindow(new Date("2026-12-11T03:37:30.000Z")), true);  // 09:07:30 Colombo
  assert.equal(isWithinClockInWindow(new Date("2026-12-11T03:45:00.000Z")), true);  // 09:15:00 Colombo
  assert.equal(isWithinClockInWindow(new Date("2026-12-11T03:45:59.000Z")), true);  // 09:15:59 Colombo
  assert.equal(isWithinClockInWindow(new Date("2026-12-11T03:46:00.000Z")), false); // 09:16:00 Colombo
  assert.equal(isWithinClockInWindow(new Date("2026-12-11T15:56:40.000Z")), false); // 21:26:40 Colombo

  assert.match(portalSource, /isWithinClockInWindow/);
  assert.match(portalSource, /disabled=\{!isClockInWindowOpen\}/);
  assert.match(portalSource, /Remote Clock IN \(09:00–09:15 AM\)/);
  assert.match(portalSource, /if \(!isWithinClockInWindow\(now\)\)/);
});

test("removes legacy sample evaluations (rev-1, rev-2), cleans Supabase rows on GET, and supports supervisor deletion", async () => {
  const originalFetch = globalThis.fetch;
  const { INITIAL_EMPLOYEES, filterOutLegacySeededReviews } = await vite.ssrLoadModule("/lib/employee-data.ts");
  const routeMod = await vite.ssrLoadModule("/app/api/employee/sync/route.ts");
  const portalSource = await readFile(path.join(root, "components/employee-portal.tsx"), "utf8");

  // 1. Seeded employees must contain zero rev-1 / rev-2 sample reviews
  const ikramSeed = INITIAL_EMPLOYEES.find((e) => e.id === "emp-bdi-001");
  assert.ok(ikramSeed);
  assert.equal(ikramSeed.weeklyReviews.length, 0);
  for (const emp of INITIAL_EMPLOYEES) {
    assert.equal(
      (emp.weeklyReviews || []).some((r) => r.id === "rev-1" || r.id === "rev-2"),
      false
    );
  }

  // 2. Filter helper removes rev-1/rev-2 & legacy text while preserving real reviews
  const realReview = {
    id: "rev-1797065859383",
    date: "2026-12-12",
    supervisorName: "Thimathi Dissanayaka",
    rating: 5,
    strengths: "Strong client discovery call",
    improvements: "Keep logging CRM notes",
    goalsNextWeek: "Close 2 deals",
  };
  const filtered = filterOutLegacySeededReviews([
    {
      id: "rev-1",
      date: "2026-11-12",
      supervisorName: "Dinithi Perera",
      rating: 5,
      strengths: "Outstanding outreach pace on Sri Lankan SME manufacturing & logistics accounts. Created 14 verified decision-maker opportunities in a single week.",
      improvements: "...",
      goalsNextWeek: "...",
    },
    {
      id: "rev-custom-copy",
      date: "2026-11-05",
      supervisorName: "Kavishka Thilakarathna",
      rating: 4.8,
      strengths: "Sharp understanding of CreativeOS technical architecture (PostgreSQL JSONB, Meta Prophet) when answering first-round client questions.",
      improvements: "...",
      goalsNextWeek: "...",
    },
    realReview,
  ]);
  assert.deepEqual(filtered, [realReview]);

  // 3. GET /api/employee/sync strips legacy reviews and schedules a PATCH cleanup in Supabase
  const patchCalls = [];
  try {
    globalThis.fetch = async (url, init) => {
      const urlStr = String(url);
      const method = (init?.method || "GET").toUpperCase();
      if (urlStr.includes("/rest/v1/ems_employees") && method === "GET") {
        return new Response(
          JSON.stringify([
            {
              id: "emp-bdi-001",
              employee_id: "CX-BDI-001",
              name: "Ikram Lantra",
              email: "ikram@creativex.online",
              password: "CreativexIkram041",
              phone: "+94 77 690 2960",
              role: "employee",
              designation: "Business Development Intern",
              department: "Business Development",
              weekly_reviews: [
                { id: "rev-1", date: "2026-11-12", supervisorName: "Thimathi Dissanayaka", rating: 5, strengths: "Outstanding outreach pace...", improvements: "", goalsNextWeek: "" },
                { id: "rev-2", date: "2026-11-05", supervisorName: "Thimathi Dissanayaka", rating: 4.8, strengths: "Sharp understanding...", improvements: "", goalsNextWeek: "" },
                realReview,
              ],
              kpis: [],
              leads: [],
              attendance: [],
              checklist: [],
            },
          ]),
          { status: 200, headers: { "Content-Type": "application/json" } }
        );
      }
      if (urlStr.includes("/rest/v1/ems_employees") && method === "PATCH") {
        patchCalls.push({ url: urlStr, body: JSON.parse(String(init?.body || "{}")) });
        return new Response("[]", { status: 200, headers: { "Content-Type": "application/json" } });
      }
      return new Response("[]", { status: 200, headers: { "Content-Type": "application/json" } });
    };

    const res = await routeMod.GET();
    assert.equal(res.status, 200);
    const json = await res.json();
    const returnedIkram = json.employees.find((e) => e.id === "emp-bdi-001");
    assert.deepEqual(returnedIkram.weeklyReviews, [realReview]);

    await new Promise((r) => setTimeout(r, 15));
    const reviewCleanupPatch = patchCalls.find((p) => "weekly_reviews" in p.body);
    assert.ok(reviewCleanupPatch, "Expected PATCH cleanup of legacy weekly_reviews in Supabase");
    assert.deepEqual(reviewCleanupPatch.body.weekly_reviews, [realReview]);
  } finally {
    globalThis.fetch = originalFetch;
  }

  // 4. Portal defines handleDeleteReview, renders Remove button for supervisors, and avoids local review resurrection
  assert.match(portalSource, /const handleDeleteReview =/);
  assert.match(portalSource, /handleDeleteReview\(currentViewEmp\.id,\s*rev\.id\)/);
  assert.equal(/localEmp\?\.weeklyReviews/.test(portalSource), false);
});
