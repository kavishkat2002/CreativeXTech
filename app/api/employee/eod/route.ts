import { NextRequest, NextResponse } from "next/server";
import { supabaseInsert, supabaseSelect, supabaseUpdate } from "@/lib/supabase";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
  Pragma: "no-cache",
};

export interface CachedEodRecord {
  id: string;
  employeeId: string;
  employeeName: string;
  supervisorName: string;
  date?: string;
  deliverablesCount: string;
  accomplishments: string;
  blockers?: string | null;
  submittedAt: string;
  status: "pending_review" | "signed_off";
  signedOffBy?: string;
  signedOffAt?: string;
  supervisorNotes?: string;
}

let fallbackEodReports: CachedEodRecord[] = [];

export async function GET() {
  try {
    const rows = await supabaseSelect<Record<string, unknown>>("ems_eod_reports", {
      order: "submitted_at.desc",
    });
    if (rows && rows.length > 0) {
      const dbReports: CachedEodRecord[] = rows.map((r) => ({
        id: String(r.id),
        employeeId: String(r.employee_id || ""),
        employeeName: String(r.employee_name || "Employee"),
        supervisorName: String(r.supervisor_name || "Supervisor"),
        date: r.date ? String(r.date) : String(r.submitted_at || "").slice(0, 10),
        deliverablesCount: String(r.deliverables_count || "0/0"),
        accomplishments: String(r.accomplishments || ""),
        blockers: r.blockers ? String(r.blockers) : null,
        submittedAt: String(r.submitted_at || new Date().toISOString()),
        status: r.status === "signed_off" ? "signed_off" : "pending_review",
        signedOffBy: r.signed_off_by ? String(r.signed_off_by) : undefined,
        signedOffAt: r.signed_off_at ? String(r.signed_off_at) : undefined,
        supervisorNotes: r.supervisor_notes ? String(r.supervisor_notes) : undefined,
      }));
      return NextResponse.json(
        {
          success: true,
          source: "supabase",
          reports: dbReports,
        },
        { headers: NO_STORE_HEADERS }
      );
    }
  } catch (err) {
    console.warn("[ems-eod] Supabase read note:", err);
  }

  return NextResponse.json(
    {
      success: true,
      source: "cache",
      reports: fallbackEodReports,
    },
    { headers: NO_STORE_HEADERS }
  );
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { id, date, employeeId, employeeName, supervisorName, deliverablesCount, accomplishments, blockers } = body;

    if (!employeeId || !accomplishments) {
      return NextResponse.json(
        { error: "Missing required fields for EOD report" },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const reportId = id ? String(id) : `eod-${Date.now()}`;
    const submittedIso = new Date().toISOString();
    const newReport: CachedEodRecord = {
      id: reportId,
      employeeId,
      employeeName: employeeName || "Employee",
      supervisorName: supervisorName || "Supervisor",
      date: date || submittedIso.slice(0, 10),
      deliverablesCount: deliverablesCount || "0/0",
      accomplishments: String(accomplishments).trim(),
      blockers: blockers ? String(blockers).trim() : null,
      submittedAt: submittedIso,
      status: "pending_review" as const,
    };

    const insertError = await supabaseInsert("ems_eod_reports", {
      id: reportId,
      employee_id: employeeId,
      employee_name: employeeName || "Employee",
      supervisor_name: supervisorName || "Supervisor",
      deliverables_count: deliverablesCount || "0/0",
      accomplishments: String(accomplishments).trim(),
      blockers: blockers ? String(blockers).trim() : null,
      submitted_at: newReport.submittedAt,
    });

    if (insertError) {
      console.warn("[ems-eod] Supabase EOD insert note:", insertError);
      fallbackEodReports = [newReport, ...fallbackEodReports.filter((r) => r.id !== reportId)];
    }

    return NextResponse.json(
      {
        success: true,
        report: newReport,
        persistedToSupabase: !insertError,
        message: insertError
          ? "EOD report logged locally (Supabase table setup pending)"
          : "EOD report securely stored in Supabase database",
      },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to submit EOD report";
    console.error("[ems-eod] Error:", err);
    return NextResponse.json(
      { error: message },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = await req.json();
    const { reportId, status, signedOffBy, signedOffAt, supervisorNotes } = body;
    if (!reportId) {
      return NextResponse.json({ error: "Missing reportId" }, { status: 400, headers: NO_STORE_HEADERS });
    }

    fallbackEodReports = fallbackEodReports.map((r) => {
      if (r.id === reportId) {
        return {
          ...r,
          status: status || ("signed_off" as const),
          signedOffBy: signedOffBy || "Supervisor",
          signedOffAt: signedOffAt || new Date().toISOString(),
          supervisorNotes: supervisorNotes || undefined,
        };
      }
      return r;
    });

    await supabaseUpdate("ems_eod_reports", "id", String(reportId), {
      status: status || "signed_off",
      signed_off_by: signedOffBy || "Supervisor",
      signed_off_at: signedOffAt || new Date().toISOString(),
      supervisor_notes: supervisorNotes || null,
    }).catch(() => null);

    return NextResponse.json(
      { success: true, updatedReportId: reportId },
      { headers: NO_STORE_HEADERS }
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Failed to update EOD report";
    return NextResponse.json({ error: message }, { status: 500, headers: NO_STORE_HEADERS });
  }
}
