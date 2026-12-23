import { NextRequest, NextResponse } from "next/server";
import { supabaseSelect, supabaseUpsert, supabaseUpdate, supabaseDelete } from "@/lib/supabase";
import {
  ACTIVITY_TELEMETRY_DATE_KEY,
  AttendanceRecord,
  Employee,
  EmployeeActivityTelemetry,
  INITIAL_EMPLOYEES,
  filterOutLegacySeededReviews,
  isLegacySeededReview,
  filterOutTestChecklistTasks,
  isTestChecklistTask,
  syncDealKpisFromLeads,
} from "@/lib/employee-data";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
};

function extractAttendanceAndTelemetry(
  rawAttendance: unknown,
  fallbackAttendance: AttendanceRecord[] = []
): {
  attendance: AttendanceRecord[];
  activityTelemetry?: EmployeeActivityTelemetry;
} {
  if (!Array.isArray(rawAttendance)) {
    return { attendance: fallbackAttendance };
  }
  let activityTelemetry: EmployeeActivityTelemetry | undefined;
  const cleanAttendance: AttendanceRecord[] = [];
  for (const row of rawAttendance) {
    if (!row || typeof row !== "object") continue;
    const rec = row as Record<string, unknown>;
    if (rec.date === ACTIVITY_TELEMETRY_DATE_KEY || rec.__kind === "activity_telemetry") {
      if (rec.telemetry && typeof rec.telemetry === "object") {
        activityTelemetry = rec.telemetry as EmployeeActivityTelemetry;
      }
      continue;
    }
    cleanAttendance.push(row as AttendanceRecord);
  }
  return {
    attendance: cleanAttendance.length > 0 ? cleanAttendance : fallbackAttendance,
    activityTelemetry,
  };
}

function packAttendanceWithTelemetry(
  attendance: AttendanceRecord[],
  telemetry?: EmployeeActivityTelemetry
): Array<Record<string, unknown>> {
  const clean: Array<Record<string, unknown>> = (Array.isArray(attendance) ? attendance : [])
    .filter(
      (row: any) => row && row.date !== ACTIVITY_TELEMETRY_DATE_KEY && row.__kind !== "activity_telemetry"
    )
    .map((row) => ({ ...row }));

  if (telemetry) {
    clean.push({
      __kind: "activity_telemetry",
      date: ACTIVITY_TELEMETRY_DATE_KEY,
      checkIn: "",
      checkOut: "",
      status: "present",
      workMode: telemetry.workMode || "Remote",
      telemetry,
    });
  }
  return clean;
}

const SHEET_LEADS_KIND = "sheet_leads_bucket";

function extractLeadsAndSheetLeads(
  rawLeads: unknown,
  fallbackLeads: any[] = []
): {
  leads: any[];
  sheetLeads: any[];
  savedLeadSheetDates: string[];
} {
  if (!Array.isArray(rawLeads)) {
    return { leads: fallbackLeads, sheetLeads: [], savedLeadSheetDates: [] };
  }
  let sheetLeads: any[] = [];
  let savedLeadSheetDates: string[] = [];
  const cleanLeads: any[] = [];
  for (const row of rawLeads) {
    if (!row || typeof row !== "object") continue;
    const rec = row as Record<string, unknown>;
    if (rec.__kind === SHEET_LEADS_KIND) {
      if (Array.isArray(rec.items)) {
        sheetLeads = rec.items;
      }
      if (Array.isArray(rec.savedDates)) {
        savedLeadSheetDates = rec.savedDates as string[];
      }
      continue;
    }
    cleanLeads.push(row);
  }
  return {
    leads: cleanLeads,
    sheetLeads,
    savedLeadSheetDates,
  };
}

function packLeadsWithSheetLeads(
  leads: any[] = [],
  sheetLeads?: any[],
  savedLeadSheetDates?: string[]
): any[] {
  const clean = (Array.isArray(leads) ? leads : []).filter(
    (row: any) => row && row.__kind !== SHEET_LEADS_KIND
  );
  if (
    (Array.isArray(sheetLeads) && sheetLeads.length > 0) ||
    (Array.isArray(savedLeadSheetDates) && savedLeadSheetDates.length > 0)
  ) {
    clean.push({
      __kind: SHEET_LEADS_KIND,
      items: Array.isArray(sheetLeads) ? sheetLeads : [],
      savedDates: Array.isArray(savedLeadSheetDates) ? savedLeadSheetDates : [],
    });
  }
  return clean;
}

export async function GET() {
  try {
    const rows = await supabaseSelect<any>("ems_employees", { order: "created_at.asc" });
    if (rows && rows.length > 0) {
      let needsDatabaseFix = false;
      const legacyReviewCleanups: Array<{ id: string; weekly_reviews: any[] }> = [];
      const testChecklistCleanups: Array<{ id: string; checklist: any[]; removedIds: string[] }> = [];
      // Map database row snake_case back to Employee object format
      const employees: Employee[] = rows.map((r) => {
        const seedEmp = INITIAL_EMPLOYEES.find((e) => e.id === r.id);
        let correctedName = r.name;
        let correctedEmail = r.email;
        let correctedPassword = r.password;
        let correctedPhone = r.phone;
        let correctedDesignation = r.designation;
        if (
          r.id === "emp-bdi-001" ||
          r.name === "Kavindu Senanayake" ||
          r.email === "intern.bd@creativexlab.online"
        ) {
          correctedName = "Ikram Lantra";
          correctedEmail = "ikram@creativex.online";
          correctedPassword = "CreativexIkram041";
          correctedPhone = "+94 77 690 2960";
          if (
            r.name !== "Ikram Lantra" ||
            r.email !== "ikram@creativex.online" ||
            r.password !== "CreativexIkram041" ||
            r.phone !== "+94 77 690 2960"
          ) {
            needsDatabaseFix = true;
          }
        }
        if (
          r.id === "emp-sup-001" ||
          r.name === "Dinithi Perera" ||
          r.name === "Thimathi Dissanayaka" ||
          r.email === "supervisor.bd@creativexlab.online" ||
          r.email === "thimathi@creativexlab.online"
        ) {
          correctedName = "Thimathi Dissanayaka";
          correctedEmail = "thimathi@creativexlab.online";
          correctedPassword = "thimathi@2001";
          correctedDesignation = "Head Of Engineering and Business Development";
        }

        let correctedSupervisor = (r.supervisor_name || "")
          .replace(/Dinithi\s*Perera(\s*\(Lead\s*BD\s*Manager\))?/gi, "Thimathi Dissanayaka (Head Of Engineering and Business Development)")
          .replace(/Dinithi/gi, "Thimathi Dissanayaka")
          .replace(/Lead\s*BD\s*Manager/gi, "Head Of Engineering and Business Development")
          .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
          .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
          .trim();
        if (r.id === "emp-bdi-001" && (!correctedSupervisor || correctedSupervisor.toLowerCase().includes("dinithi"))) {
          correctedSupervisor = "Thimathi Dissanayaka (Head Of Engineering and Business Development)";
        }
        if (r.id === "emp-sup-001") {
          correctedSupervisor = "";
        }

        const { attendance: parsedAttendance, activityTelemetry } = extractAttendanceAndTelemetry(
          r.attendance,
          seedEmp?.attendance || []
        );

        const rawWeeklyReviews = Array.isArray(r.weekly_reviews) ? r.weekly_reviews : [];
        const cleanedWeeklyReviews = filterOutLegacySeededReviews(rawWeeklyReviews);
        if (rawWeeklyReviews.some((rev: any) => isLegacySeededReview(rev))) {
          legacyReviewCleanups.push({ id: r.id, weekly_reviews: cleanedWeeklyReviews });
        }

        const rawChecklist = Array.isArray(r.checklist) ? r.checklist : seedEmp?.checklist || [];
        const cleanedChecklist = filterOutTestChecklistTasks(rawChecklist);
        if (rawChecklist.some((item: any) => isTestChecklistTask(item))) {
          const removedIds = rawChecklist
            .filter((item: any) => isTestChecklistTask(item) && item?.id)
            .map((item: any) => String(item.id));
          testChecklistCleanups.push({
            id: r.id,
            checklist: cleanedChecklist,
            removedIds,
          });
        }

        const {
          leads: parsedLeads,
          sheetLeads: parsedSheetLeads,
          savedLeadSheetDates: parsedSavedDates,
        } = extractLeadsAndSheetLeads(
          r.leads,
          seedEmp?.leads || []
        );

        return {
          id: r.id,
          employeeId: r.employee_id || r.id,
          name: correctedName,
          email: correctedEmail,
          password: correctedPassword,
          role: r.role || "employee",
          designation: correctedDesignation,
          department: r.department,
          supervisorId: r.supervisor_id || "",
          supervisorName: correctedSupervisor,
          joiningDate: r.joining_date || "",
          contractType: r.contract_type || "",
          workLocation: r.work_location || "",
          phone: correctedPhone || "",
          allocatedTerritory: r.allocated_territory || "",
          status: r.status || "active",
          avatar: r.avatar,
          bio: r.bio || "",
          kpis: Array.isArray(r.kpis) && r.kpis.length > 0 ? r.kpis : seedEmp?.kpis || [],
          weeklyReviews: cleanedWeeklyReviews,
          attendance: parsedAttendance,
          activityTelemetry,
          leads: parsedLeads,
          sheetLeads: parsedSheetLeads,
          savedLeadSheetDates: parsedSavedDates,
          checklist: cleanedChecklist,
          eodReports: Array.isArray(r.eod_reports)
            ? r.eod_reports
            : Array.isArray(r.eodReports)
            ? r.eodReports
            : seedEmp?.eodReports || [],
        };
      });

      // If Supabase database still holds legacy credentials, persist the corrected fields cleanly via PATCH
      if (needsDatabaseFix) {
        supabaseUpdate("ems_employees", "id", "emp-bdi-001", {
          name: "Ikram Lantra",
          email: "ikram@creativex.online",
          password: "CreativexIkram041",
          phone: "+94 77 690 2960",
        }).catch(() => {});
      }

      if (legacyReviewCleanups.length > 0) {
        legacyReviewCleanups.forEach((cleanup) => {
          supabaseUpdate("ems_employees", "id", cleanup.id, {
            weekly_reviews: cleanup.weekly_reviews,
          }).catch(() => {});
        });
      }

      if (testChecklistCleanups.length > 0) {
        testChecklistCleanups.forEach((cleanup) => {
          supabaseUpdate("ems_employees", "id", cleanup.id, {
            checklist: cleanup.checklist,
          }).catch(() => {});
          cleanup.removedIds.forEach((taskId) => {
            supabaseDelete("ems_workflow_tasks", "id", taskId).catch(() => {});
          });
        });
      }

      // Ensure any initial team profile not yet in the DB is available
      const existingIds = new Set(employees.map((e) => e.id));
      INITIAL_EMPLOYEES.forEach((seed) => {
        if (!existingIds.has(seed.id)) {
          employees.push(seed);
        }
      });

      // Pull standalone EOD reports from ems_eod_reports so supervisor always receives them
      let remoteEodRows: Array<Record<string, unknown>> = [];
      try {
        remoteEodRows = await supabaseSelect<Record<string, unknown>>("ems_eod_reports", {
          order: "submitted_at.desc",
        });
      } catch {}

      const mergedEmployees = employees.map((emp) => {
        const eodMap = new Map<string, NonNullable<Employee["eodReports"]>[number]>();
        (emp.eodReports || []).forEach((rep) => eodMap.set(rep.id, rep));

        remoteEodRows
          .filter((row) => String(row.employee_id || "") === emp.id)
          .forEach((row) => {
            const repId = String(row.id);
            if (!eodMap.has(repId)) {
              const submittedIso = String(row.submitted_at || new Date().toISOString());
              eodMap.set(repId, {
                id: repId,
                date: row.date ? String(row.date) : submittedIso.slice(0, 10),
                submittedAt: new Date(submittedIso).toLocaleTimeString("en-US", {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
                deliverablesCount: String(row.deliverables_count || "0/0"),
                accomplishments: String(row.accomplishments || ""),
                blockers: row.blockers ? String(row.blockers) : undefined,
                status: row.status === "signed_off" ? "signed_off" : "pending_review",
                signedOffBy: row.signed_off_by ? String(row.signed_off_by) : undefined,
                signedOffAt: row.signed_off_at ? String(row.signed_off_at) : undefined,
                supervisorNotes: row.supervisor_notes ? String(row.supervisor_notes) : undefined,
              });
            }
          });

        const finalLeads = Array.isArray(emp.leads) ? emp.leads : [];
        let finalKpis = (Array.isArray(emp.kpis) ? emp.kpis : []).filter(
          (k) => k.title !== "20 Days Probation Challenge" && k.title !== "B2B Sales"
        );
        if (emp.id === "emp-bdi-001") {
          const wonCount = finalLeads.filter((l) => l.stage === "Closed Won").length;
          const seedProfile = INITIAL_EMPLOYEES.find((e) => e.id === emp.id);
          const hasWonKpi = finalKpis.some((k) => k.id === "kpi-bdi-won");
          if (!hasWonKpi) {
            const seedWon = seedProfile?.kpis?.find((k) => k.id === "kpi-bdi-won");
            if (seedWon) {
              finalKpis = [
                ...finalKpis,
                {
                  ...seedWon,
                  current: wonCount,
                  status: wonCount >= seedWon.target ? "exceeding" : wonCount >= seedWon.target * 0.7 ? "on_track" : "needs_attention",
                },
              ];
            }
          }
          for (const extraKpiId of ["kpi-bdi-sub", "kpi-bdi-phys"]) {
            if (!finalKpis.some((k) => k.id === extraKpiId)) {
              const seedExtra = seedProfile?.kpis?.find((k) => k.id === extraKpiId);
              if (seedExtra) {
                finalKpis = [...finalKpis, seedExtra];
              }
            }
          }
          finalKpis = syncDealKpisFromLeads(finalKpis, finalLeads);
        }

        return {
          ...emp,
          kpis: finalKpis,
          leads: finalLeads,
          attendance: Array.isArray(emp.attendance) ? emp.attendance : [],
          checklist: Array.isArray(emp.checklist) ? emp.checklist : [],
          eodReports: Array.from(eodMap.values()),
          weeklyReviews: Array.isArray(emp.weeklyReviews) ? emp.weeklyReviews : [],
        };
      });

      return NextResponse.json(
        {
          success: true,
          source: "supabase",
          employees: mergedEmployees,
        },
        { headers: NO_STORE_HEADERS }
      );
    }
  } catch (err: any) {
    console.warn("[ems-sync] Supabase read note:", err.message);
  }

  // Fallback to initial seed if table not yet initialized in Supabase or unreachable
  return NextResponse.json(
    {
      success: true,
      source: "fallback",
      employees: INITIAL_EMPLOYEES,
    },
    { headers: NO_STORE_HEADERS }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { employees, employee, action, changedEmployeeIds } = body;

    // Fast, conflict-free telemetry heartbeat update (never touches leads, KPIs, or checklist)
    if (action === "activity_heartbeat") {
      const targetId = String(body.employeeId || "").trim();
      const telemetry = body.activityTelemetry as EmployeeActivityTelemetry | undefined;
      if (!targetId || !telemetry || typeof telemetry !== "object") {
        return NextResponse.json(
          { success: false, persistedToSupabase: false, error: "Missing employeeId or activityTelemetry" },
          { status: 400, headers: NO_STORE_HEADERS }
        );
      }

      const existingRows = await supabaseSelect<any>("ems_employees", {
        id: `eq.${targetId}`,
      }).catch(() => []);
      const { attendance: existingAttendance } = extractAttendanceAndTelemetry(
        existingRows?.[0]?.attendance
      );
      const nextAttendance = packAttendanceWithTelemetry(existingAttendance, telemetry);
      const updateErr = await supabaseUpdate("ems_employees", "id", targetId, {
        attendance: nextAttendance,
        updated_at: new Date().toISOString(),
      });

      if (updateErr) {
        return NextResponse.json(
          {
            success: false,
            persistedToSupabase: false,
            error: updateErr,
          },
          { status: 502, headers: NO_STORE_HEADERS }
        );
      }

      return NextResponse.json(
        {
          success: true,
          persistedToSupabase: true,
          action: "activity_heartbeat",
        },
        { headers: NO_STORE_HEADERS }
      );
    }

    const rawList: Employee[] = employees || (employee ? [employee] : []);

    if (rawList.length === 0) {
      return NextResponse.json(
        { error: "No employee data supplied for sync" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    let listToSync = rawList;
    if (Array.isArray(changedEmployeeIds) && changedEmployeeIds.length > 0) {
      const filtered = rawList.filter((e) => changedEmployeeIds.includes(e.id));
      if (filtered.length > 0) {
        listToSync = filtered;
      }
    }

    const dbRows = listToSync.map((emp) => {
      const isIkram =
        emp.id === "emp-bdi-001" ||
        emp.name === "Kavindu Senanayake" ||
        emp.email === "intern.bd@creativexlab.online";
      const isThimathi =
        emp.id === "emp-sup-001" ||
        emp.name === "Dinithi Perera" ||
        emp.name === "Thimathi Dissanayaka" ||
        emp.email === "supervisor.bd@creativexlab.online" ||
        emp.email === "thimathi@creativexlab.online";
      return {
        id: emp.id,
        employee_id: emp.employeeId || emp.id,
        name: isIkram ? "Ikram Lantra" : isThimathi ? "Thimathi Dissanayaka" : emp.name || "Employee",
        email: isIkram
          ? "ikram@creativex.online"
          : isThimathi
          ? "thimathi@creativexlab.online"
          : emp.email || `${emp.id}@creativex.online`,
        password: isIkram ? "CreativexIkram041" : isThimathi ? "thimathi@2001" : emp.password,
        role: emp.role || "employee",
        designation: isThimathi
          ? "Head Of Engineering and Business Development"
          : emp.designation || "Team Member",
        department: emp.department || "General",
        supervisor_id: emp.supervisorId || "",
        supervisor_name: isThimathi
          ? ""
          : (emp.supervisorName || "")
              .replace(/Dinithi\s*Perera(\s*\(Lead\s*BD\s*Manager\))?/gi, "Thimathi Dissanayaka (Head Of Engineering and Business Development)")
              .replace(/Dinithi/gi, "Thimathi Dissanayaka")
              .replace(/Lead\s*BD\s*Manager/gi, "Head Of Engineering and Business Development")
              .replace(/\s*&\s*Kavishka\s*(T\.|Thilakarathna)?/gi, "")
              .replace(/^Kavishka\s*(T\.|Thilakarathna)?$/gi, "")
              .trim(),
        joining_date: emp.joiningDate || "",
        contract_type: emp.contractType || "",
        work_location: emp.workLocation || "",
        phone: isIkram ? "+94 77 690 2960" : emp.phone || "",
        allocated_territory: emp.allocatedTerritory || null,
        status: emp.status || "active",
        avatar: emp.avatar || null,
        bio: emp.bio || null,
        kpis: emp.kpis || [],
        weekly_reviews: filterOutLegacySeededReviews(emp.weeklyReviews || []),
        attendance: packAttendanceWithTelemetry(emp.attendance || [], emp.activityTelemetry),
        leads: packLeadsWithSheetLeads(emp.leads || [], emp.sheetLeads, emp.savedLeadSheetDates),
        checklist: emp.checklist || [],
        updated_at: new Date().toISOString(),
      };
    });

    // 1. Upsert target employee rows into ems_employees in parallel
    const empResults = await Promise.all(
      dbRows.map(async (empRow) => {
        const err = await supabaseUpsert("ems_employees", empRow, "id");
        if (err) {
          console.warn(`[ems-sync] ems_employees upsert error for ${empRow.id}:`, err);
          return `${empRow.id}: ${err}`;
        }
        return null;
      })
    );
    const empErrors = empResults.filter((err): err is string => Boolean(err));

    if (empErrors.length > 0) {
      return NextResponse.json(
        {
          success: false,
          persistedToSupabase: false,
          errors: empErrors,
          message: `Failed to persist to Supabase: ${empErrors.join("; ")}`,
        },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    // 2. Sync secondary mirror tables (ems_leads and ems_workflow_tasks) in parallel batches
    await Promise.all(
      listToSync.map(async (emp) => {
        const tasks: Array<Promise<unknown>> = [];

        if (Array.isArray(emp.leads)) {
          tasks.push(
            (async () => {
              const keepLeadIds = new Set(emp.leads!.map((l) => l.id));
              try {
                const existingLeads = await supabaseSelect<any>("ems_leads", {
                  employee_id: `eq.${emp.id}`,
                });
                const toDelete = existingLeads.filter((el) => !keepLeadIds.has(el.id));
                if (toDelete.length > 0) {
                  await Promise.all(toDelete.map((el) => supabaseDelete("ems_leads", "id", el.id).catch(() => null)));
                }
              } catch (err) {
                console.warn(`[ems-sync] ems_leads cleanup warning for ${emp.id}:`, err);
              }

              if (emp.leads!.length > 0) {
                const leadRows = emp.leads!.map((l) => ({
                  id: l.id,
                  employee_id: emp.id,
                  client_name: l.clientName,
                  contact_person: l.contactPerson,
                  channel: l.channel,
                  corridor: l.corridor,
                  deal_value: l.dealValue,
                  stage: l.stage,
                  next_follow_up: l.nextFollowUp,
                  notes: l.notes,
                  assigned_by: l.assignedBy || null,
                  assigned_to: l.assignedTo || emp.id,
                  updated_at: new Date().toISOString(),
                }));
                const leadErr = await supabaseUpsert("ems_leads", leadRows, "id").catch((e) => String(e));
                if (leadErr) {
                  console.warn(`[ems-sync] ems_leads batch upsert warning for ${emp.id}:`, leadErr);
                }
              }
            })()
          );
        }

        if (Array.isArray(emp.checklist)) {
          tasks.push(
            (async () => {
              const keepTaskIds = new Set(emp.checklist!.map((t) => t.id));
              try {
                const existingTasks = await supabaseSelect<any>("ems_workflow_tasks", {
                  employee_id: `eq.${emp.id}`,
                });
                const toDelete = existingTasks.filter((et) => !keepTaskIds.has(et.id));
                if (toDelete.length > 0) {
                  await Promise.all(
                    toDelete.map((et) => supabaseDelete("ems_workflow_tasks", "id", et.id).catch(() => null))
                  );
                }
              } catch (err) {
                console.warn(`[ems-sync] ems_workflow_tasks cleanup warning for ${emp.id}:`, err);
              }

              if (emp.checklist!.length > 0) {
                const taskRows = emp.checklist!.map((t) => ({
                  id: t.id,
                  employee_id: emp.id,
                  task: t.task,
                  time_slot: t.timeSlot,
                  completed: t.completed,
                  category: t.category,
                  priority: t.priority || "normal",
                  shift_block: t.shiftBlock || "morning",
                  notes: t.notes || null,
                  completed_at: t.completedAt || null,
                  assigned_by: t.assignedBy || null,
                  assigned_to: t.assignedTo || emp.id,
                  updated_at: new Date().toISOString(),
                }));
                const taskErr = await supabaseUpsert("ems_workflow_tasks", taskRows, "id").catch((e) => String(e));
                if (taskErr) {
                  console.warn(`[ems-sync] ems_workflow_tasks batch upsert warning for ${emp.id}:`, taskErr);
                }
              }
            })()
          );
        }

        await Promise.all(tasks);
      })
    );

    return NextResponse.json(
      {
        success: true,
        syncedCount: listToSync.length,
        action: action || "upsert",
        persistedToSupabase: true,
        message: "Successfully synced to Supabase database",
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: any) {
    console.error("[ems-sync] Error saving to Supabase:", err);
    return NextResponse.json(
      {
        success: false,
        persistedToSupabase: false,
        error: err.message || "Failed to sync with Supabase",
      },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}
