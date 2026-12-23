"use client";

import React, { useState, useMemo, useRef, useEffect } from "react";
import {
  Plus,
  Trash2,
  Search,
  Download,
  FileSpreadsheet,
  CheckSquare,
  Square,
  Filter,
  X,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Copy,
  TrendingUp,
  Users,
  CheckCircle2,
  Clock,
  Calendar,
  ChevronLeft,
  ChevronRight,
  Save,
  Bell,
} from "lucide-react";
import {
  LeadPipelineItem,
  parseDealValueToLKR,
  formatLKR,
  formatColomboDateIso,
} from "@/lib/employee-data";

interface InternLeadsSheetProps {
  leads: LeadPipelineItem[];
  employeeName: string;
  canDelete?: boolean;
  savedDates?: string[];
  onSaveDaySheet?: (dateIso: string) => void;
  onAddLeadRow: (initialData?: Partial<LeadPipelineItem>) => string;
  onUpdateLeadCell: (
    leadId: string,
    field: keyof LeadPipelineItem,
    value: string
  ) => void;
  onDeleteLeadRows: (leadIds: string[]) => void;
}

const STAGES: LeadPipelineItem["stage"][] = [
  "New Lead",
  "Contacted",
  "Follow-up Needed",
  "Demo Booked",
  "Proposal Sent",
  "Closed Won",
  "Not Interested",
];

const CHANNELS: LeadPipelineItem["channel"][] = [
  "WhatsApp",
  "Email",
  "LinkedIn",
  "Phone",
  "Referral",
];

const CORRIDORS: LeadPipelineItem["corridor"][] = [
  "Sri Lanka SME",
  "Australia",
  "United Kingdom",
  "Global",
];

const DEAL_TYPES: Array<{
  value: NonNullable<LeadPipelineItem["dealType"]>;
  label: string;
}> = [
  { value: "project", label: "Project" },
  { value: "subscription", label: "Subscription" },
  { value: "physical", label: "Physical Item" },
];

const STAGE_STYLES: Record<LeadPipelineItem["stage"], string> = {
  "New Lead": "bg-blue-50 text-blue-700 border-blue-200",
  Contacted: "bg-purple-50 text-purple-700 border-purple-200",
  "Follow-up Needed": "bg-amber-50 text-amber-800 border-amber-200",
  "Demo Booked": "bg-orange-50 text-orange-700 border-orange-200",
  "Proposal Sent": "bg-yellow-50 text-yellow-800 border-yellow-200",
  "Closed Won": "bg-emerald-50 text-emerald-700 border-emerald-200",
  "Not Interested": "bg-rose-50 text-rose-700 border-rose-200",
};

type SortKey = "clientName" | "dealValue" | "stage" | "corridor" | null;
type SortDir = "asc" | "desc";

function shiftIsoDate(dateIso: string, deltaDays: number): string {
  const [y, m, d] = dateIso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  dt.setUTCDate(dt.getUTCDate() + deltaDays);
  return dt.toISOString().slice(0, 10);
}

function formatShortDate(dateIso: string): string {
  const [y, m, d] = dateIso.split("-").map(Number);
  const dt = new Date(Date.UTC(y, (m || 1) - 1, d || 1));
  return dt.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

interface EditableCellProps {
  value: string;
  placeholder?: string;
  onCommit: (nextValue: string) => void;
  autoFocus?: boolean;
  className?: string;
}

function EditableTextCell({
  value,
  placeholder,
  onCommit,
  autoFocus = false,
  className = "",
}: EditableCellProps) {
  const [draft, setDraft] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setDraft(value);
  }, [value]);

  useEffect(() => {
    if (autoFocus && inputRef.current) {
      inputRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [autoFocus]);

  const commitIfChanged = () => {
    const trimmed = draft.trim();
    if (trimmed !== value) {
      onCommit(trimmed);
    }
  };

  return (
    <input
      ref={inputRef}
      type="text"
      value={draft}
      placeholder={placeholder}
      onChange={(e) => setDraft(e.target.value)}
      onBlur={commitIfChanged}
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          e.currentTarget.blur();
        } else if (e.key === "Escape") {
          setDraft(value);
          e.currentTarget.blur();
        }
      }}
      className={`w-full h-full bg-transparent px-3 py-2.5 text-[13px] text-[#111827] placeholder:text-[#9ca3af] focus:bg-[#fff7f5] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#ff5a36] transition-colors ${className}`}
    />
  );
}

export function InternLeadsSheet({
  leads,
  employeeName,
  canDelete = false,
  savedDates = [],
  onSaveDaySheet,
  onAddLeadRow,
  onUpdateLeadCell,
  onDeleteLeadRows,
}: InternLeadsSheetProps) {
  const todayIso = useMemo(() => formatColomboDateIso(new Date()), []);
  const [selectedDate, setSelectedDate] = useState<string>(todayIso);
  const [viewMode, setViewMode] = useState<"day" | "all">("day");

  const [searchQuery, setSearchQuery] = useState("");
  const [stageFilter, setStageFilter] = useState<string>("all");
  const [corridorFilter, setCorridorFilter] = useState<string>("all");
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set());
  const [newlyAddedId, setNewlyAddedId] = useState<string | null>(null);
  const [sortKey, setSortKey] = useState<SortKey>(null);
  const [sortDir, setSortDir] = useState<SortDir>("asc");

  const savedDatesSet = useMemo(() => new Set(savedDates), [savedDates]);
  const isCurrentDaySaved = savedDatesSet.has(selectedDate);

  // Build list of available dates (today + any date with leads + any saved date), newest first
  const historyDates = useMemo(() => {
    const dateSet = new Set<string>([todayIso]);
    for (const d of savedDates) {
      if (d) dateSet.add(d);
    }
    for (const lead of leads) {
      if (lead.sheetDate) dateSet.add(lead.sheetDate);
    }
    return Array.from(dateSet).sort((a, b) => b.localeCompare(a));
  }, [leads, savedDates, todayIso]);

  // Leads scheduled for follow-up on the currently selected date (from other days)
  const scheduledFollowUpsForDay = useMemo(() => {
    if (viewMode !== "day") return [];
    return leads.filter(
      (lead) =>
        lead.followUpDate === selectedDate &&
        (lead.sheetDate || todayIso) !== selectedDate
    );
  }, [leads, selectedDate, viewMode, todayIso]);

  const handleToggleSort = (key: SortKey) => {
    if (sortKey === key) {
      if (sortDir === "asc") {
        setSortDir("desc");
      } else {
        setSortKey(null);
        setSortDir("asc");
      }
    } else {
      setSortKey(key);
      setSortDir("asc");
    }
  };

  // Leads belonging to the active view (either selectedDate or all days)
  const dateScopedLeads = useMemo(() => {
    if (viewMode === "all") return leads;
    return leads.filter((lead) => (lead.sheetDate || todayIso) === selectedDate);
  }, [leads, viewMode, selectedDate, todayIso]);

  const filteredLeads = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = dateScopedLeads.filter((lead) => {
      if (stageFilter !== "all" && lead.stage !== stageFilter) return false;
      if (corridorFilter !== "all" && lead.corridor !== corridorFilter) return false;
      if (!q) return true;
      return (
        (lead.clientName || "").toLowerCase().includes(q) ||
        (lead.contactPerson || "").toLowerCase().includes(q) ||
        (lead.contactInfo || "").toLowerCase().includes(q) ||
        (lead.channel || "").toLowerCase().includes(q) ||
        (lead.corridor || "").toLowerCase().includes(q) ||
        (lead.dealValue || "").toLowerCase().includes(q) ||
        (lead.stage || "").toLowerCase().includes(q) ||
        (lead.followUpDate || lead.nextFollowUp || "").toLowerCase().includes(q) ||
        (lead.notes || "").toLowerCase().includes(q)
      );
    });

    if (!sortKey) return filtered;

    return [...filtered].sort((a, b) => {
      let cmp = 0;
      if (sortKey === "dealValue") {
        cmp =
          parseDealValueToLKR(a.dealValue || "") -
          parseDealValueToLKR(b.dealValue || "");
      } else {
        const av = String(a[sortKey] || "").toLowerCase();
        const bv = String(b[sortKey] || "").toLowerCase();
        cmp = av.localeCompare(bv);
      }
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [dateScopedLeads, searchQuery, stageFilter, corridorFilter, sortKey, sortDir]);

  const allVisibleSelected =
    filteredLeads.length > 0 &&
    filteredLeads.every((l) => selectedIds.has(l.id));

  const toggleSelectAll = () => {
    if (allVisibleSelected) {
      setSelectedIds(new Set());
    } else {
      setSelectedIds(new Set(filteredLeads.map((l) => l.id)));
    }
  };

  const toggleSelectRow = (id: string) => {
    setSelectedIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
      } else {
        next.add(id);
      }
      return next;
    });
  };

  const handleAddRow = () => {
    setSearchQuery("");
    setStageFilter("all");
    setCorridorFilter("all");
    setSortKey(null);
    const targetDate = viewMode === "day" ? selectedDate : todayIso;
    const newId = onAddLeadRow({ sheetDate: targetDate });
    setNewlyAddedId(newId);
  };

  const handleDuplicateRow = (lead: LeadPipelineItem) => {
    const targetDate = viewMode === "day" ? selectedDate : lead.sheetDate || todayIso;
    const newId = onAddLeadRow({
      clientName: `${lead.clientName || "Lead"} (Copy)`,
      contactPerson: lead.contactPerson,
      contactInfo: lead.contactInfo,
      channel: lead.channel,
      corridor: lead.corridor,
      dealType: lead.dealType,
      dealValue: lead.dealValue,
      stage: "New Lead",
      followUpDate: lead.followUpDate,
      nextFollowUp: lead.nextFollowUp,
      notes: lead.notes,
      sheetDate: targetDate,
    });
    setNewlyAddedId(newId);
  };

  const handleBulkDelete = () => {
    if (!canDelete || selectedIds.size === 0) return;
    const ids = Array.from(selectedIds);
    onDeleteLeadRows(ids);
    setSelectedIds(new Set());
  };

  const handleExportCsv = () => {
    const headers = [
      "#",
      "Sheet Date",
      "Client / Company",
      "Contact Person",
      "Phone / Email",
      "Channel",
      "Region / Corridor",
      "Deal Type",
      "Deal Value",
      "Stage",
      "Follow-Up Date",
      "Notes",
    ];
    const escapeCsv = (val: string) => {
      const str = String(val ?? "");
      if (/[",\n]/.test(str)) {
        return `"${str.replace(/"/g, '""')}"`;
      }
      return str;
    };
    const rows = filteredLeads.map((lead, idx) => [
      String(idx + 1),
      lead.sheetDate || todayIso,
      lead.clientName || "",
      lead.contactPerson || "",
      lead.contactInfo || "",
      lead.channel || "",
      lead.corridor || "",
      lead.dealType || "project",
      lead.dealValue || "",
      lead.stage || "",
      lead.followUpDate || lead.nextFollowUp || "",
      lead.notes || "",
    ]);
    const csvContent = [headers, ...rows]
      .map((row) => row.map(escapeCsv).join(","))
      .join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    const safeName = employeeName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const suffix = viewMode === "day" ? selectedDate : "all-days";
    link.href = url;
    link.download = `${safeName}-leads-sheet-${suffix}.csv`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  const summary = useMemo(() => {
    let totalLkr = 0;
    let wonCount = 0;
    let wonLkr = 0;
    let followUpCount = 0;
    for (const lead of filteredLeads) {
      const val = parseDealValueToLKR(lead.dealValue || "");
      totalLkr += val;
      if (lead.stage === "Closed Won") {
        wonCount += 1;
        wonLkr += val;
      }
      if (lead.stage === "Follow-up Needed" || lead.stage === "New Lead") {
        followUpCount += 1;
      }
    }
    return { totalLkr, wonCount, wonLkr, followUpCount };
  }, [filteredLeads]);

  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    stageFilter !== "all" ||
    corridorFilter !== "all";

  const renderSortIcon = (key: SortKey) => {
    if (sortKey !== key) {
      return <ArrowUpDown size={12} className="text-[#9ca3af] opacity-70" />;
    }
    return sortDir === "asc" ? (
      <ArrowUp size={12} className="text-[#ff5a36]" />
    ) : (
      <ArrowDown size={12} className="text-[#ff5a36]" />
    );
  };

  return (
    <div className="space-y-4">
      {/* Header Row */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#fff2ee] text-[#ff5a36] border border-[#ffd8cc]">
              <FileSpreadsheet size={17} />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-bold text-[#111827] tracking-tight">
                  Leads Spreadsheet
                </h3>
                <span className="rounded-full bg-[#f3f4f6] border border-[#e5e7eb] px-2.5 py-0.5 text-[11px] font-semibold text-[#374151] tabular-nums">
                  {dateScopedLeads.length}{" "}
                  {dateScopedLeads.length === 1 ? "lead" : "leads"}
                </span>
              </div>
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {selectedIds.size > 0 && (
            <button
              type="button"
              disabled={!canDelete}
              onClick={canDelete ? handleBulkDelete : undefined}
              className={
                canDelete
                  ? "inline-flex items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors"
                  : "inline-flex items-center gap-1.5 rounded-lg border border-zinc-200 bg-zinc-100 px-3 py-2 text-xs font-semibold text-zinc-400 cursor-not-allowed opacity-60"
              }
              title={
                canDelete
                  ? "Delete selected rows"
                  : "Only supervisors can delete leads"
              }
            >
              <Trash2 size={14} />
              Delete Selected ({selectedIds.size})
            </button>
          )}
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredLeads.length === 0}
            className="inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3.5 py-2 text-xs font-semibold text-[#374151] hover:bg-[#f9fafb] hover:border-[#9ca3af] disabled:opacity-45 disabled:cursor-not-allowed transition-colors shadow-xs"
            title="Download as CSV for Excel / Google Sheets"
          >
            <Download size={14} />
            Export CSV
          </button>
          <button
            type="button"
            onClick={handleAddRow}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#ff5a36] px-4 py-2 text-xs font-semibold text-white hover:bg-[#e84a27] transition-colors shadow-xs"
          >
            <Plus size={15} />
            Add Lead Row
          </button>
        </div>
      </div>

      {/* Day-by-Day Date Navigator & Day-End Save Bar */}
      <div className="rounded-xl border border-[#e5e7eb] bg-white p-3 shadow-xs space-y-2.5">
        <div className="flex flex-wrap items-center justify-between gap-2.5">
          {/* Left: Date Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex items-center rounded-lg border border-[#e5e7eb] bg-[#f9fafb] p-0.5">
              <button
                type="button"
                onClick={() => setViewMode("day")}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  viewMode === "day"
                    ? "bg-white text-[#111827] shadow-xs"
                    : "text-[#6b7280] hover:text-[#111827]"
                }`}
              >
                Daily Sheet
              </button>
              <button
                type="button"
                onClick={() => setViewMode("all")}
                className={`rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                  viewMode === "all"
                    ? "bg-white text-[#111827] shadow-xs"
                    : "text-[#6b7280] hover:text-[#111827]"
                }`}
              >
                All Days ({leads.length})
              </button>
            </div>

            {viewMode === "day" && (
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => setSelectedDate((d) => shiftIsoDate(d, -1))}
                  className="rounded-lg border border-[#e5e7eb] bg-white p-1.5 text-[#4b5563] hover:bg-[#f9fafb] hover:text-[#111827]"
                  title="Previous day"
                  aria-label="Previous day"
                >
                  <ChevronLeft size={15} />
                </button>

                <div className="relative inline-flex items-center">
                  <Calendar
                    size={13}
                    className="pointer-events-none absolute left-2.5 text-[#6b7280]"
                  />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => {
                      if (e.target.value) setSelectedDate(e.target.value);
                    }}
                    className="rounded-lg border border-[#e5e7eb] bg-[#f9fafb] py-1.5 pl-8 pr-2.5 text-xs font-semibold text-[#111827] focus:bg-white focus:border-[#ff5a36] focus:outline-none"
                    aria-label="Select sheet date"
                  />
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedDate((d) => shiftIsoDate(d, 1))}
                  className="rounded-lg border border-[#e5e7eb] bg-white p-1.5 text-[#4b5563] hover:bg-[#f9fafb] hover:text-[#111827]"
                  title="Next day"
                  aria-label="Next day"
                >
                  <ChevronRight size={15} />
                </button>

                {selectedDate !== todayIso && (
                  <button
                    type="button"
                    onClick={() => setSelectedDate(todayIso)}
                    className="ml-1 rounded-lg border border-[#ffd8cc] bg-[#fff2ee] px-2.5 py-1.5 text-xs font-semibold text-[#ff5a36] hover:bg-[#ffe5dc] transition-colors"
                  >
                    Today
                  </button>
                )}
              </div>
            )}
          </div>

          {/* Right: Always-Available Save Action */}
          {viewMode === "day" && onSaveDaySheet && (
            <div className="flex items-center gap-2">
              {isCurrentDaySaved && (
                <span className="inline-flex items-center gap-1 rounded-lg border border-emerald-200 bg-emerald-50 px-2.5 py-1.5 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 size={13} />
                  Saved ({formatShortDate(selectedDate)})
                </span>
              )}
              <button
                type="button"
                onClick={() => onSaveDaySheet(selectedDate)}
                className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-600 bg-emerald-600 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-emerald-700 transition-colors shadow-xs"
              >
                <Save size={13} />
                {isCurrentDaySaved ? "Save Updates" : "Save Day Sheet"}
              </button>
            </div>
          )}
        </div>

        {/* Previous Days Quick Switcher Pills */}
        {historyDates.length > 1 && (
          <div className="flex items-center gap-1.5 overflow-x-auto pt-1 border-t border-[#f3f4f6]">
            <span className="text-[11px] font-medium text-[#6b7280] shrink-0 mr-1">
              Recent Days:
            </span>
            {historyDates.slice(0, 10).map((d) => {
              const count = leads.filter(
                (l) => (l.sheetDate || todayIso) === d
              ).length;
              const isSaved = savedDatesSet.has(d);
              const isActive = viewMode === "day" && selectedDate === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => {
                    setViewMode("day");
                    setSelectedDate(d);
                  }}
                  className={`inline-flex items-center gap-1 shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors ${
                    isActive
                      ? "border-[#ff5a36] bg-[#fff2ee] text-[#ff5a36] font-semibold"
                      : "border-[#e5e7eb] bg-[#f9fafb] text-[#4b5563] hover:bg-[#f3f4f6]"
                  }`}
                >
                  <span>
                    {d === todayIso ? "Today" : formatShortDate(d)}
                  </span>
                  <span className="text-[10px] opacity-75">({count})</span>
                  {isSaved && (
                    <CheckCircle2 size={11} className="text-emerald-600" />
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Scheduled Follow-Ups Banner for Selected Date */}
      {scheduledFollowUpsForDay.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-3 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-900">
              <Bell size={14} className="text-amber-600" />
              <span>
                {scheduledFollowUpsForDay.length} Follow-Up
                {scheduledFollowUpsForDay.length === 1 ? "" : "s"} Scheduled for{" "}
                {selectedDate === todayIso ? "Today" : formatShortDate(selectedDate)}
              </span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {scheduledFollowUpsForDay.map((lead) => (
              <button
                key={lead.id}
                type="button"
                onClick={() => {
                  setViewMode("day");
                  setSelectedDate(lead.sheetDate || todayIso);
                }}
                className="inline-flex items-center gap-2 rounded-lg border border-amber-200 bg-white px-2.5 py-1.5 text-xs text-[#111827] hover:border-[#ff5a36] transition-colors shadow-xs"
                title={`Open ${lead.sheetDate || todayIso} sheet`}
              >
                <span className="font-semibold">{lead.clientName}</span>
                {lead.contactPerson && (
                  <span className="text-[#6b7280]">· {lead.contactPerson}</span>
                )}
                <span className="rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold text-amber-800">
                  {lead.stage}
                </span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Compact KPI Summary Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <div className="rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#6b7280]">
            <span>Visible Leads</span>
            <Users size={13} className="text-[#9ca3af]" />
          </div>
          <div className="mt-1 text-lg font-bold text-[#111827] tabular-nums">
            {filteredLeads.length}
            {filteredLeads.length !== dateScopedLeads.length && (
              <span className="ml-1 text-xs font-normal text-[#6b7280]">
                / {dateScopedLeads.length}
              </span>
            )}
          </div>
        </div>

        <div className="rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#6b7280]">
            <span>Pipeline Value</span>
            <TrendingUp size={13} className="text-emerald-600" />
          </div>
          <div className="mt-1 text-lg font-bold text-[#111827] tabular-nums">
            {formatLKR(summary.totalLkr)}
          </div>
        </div>

        <div className="rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#6b7280]">
            <span>Closed Won</span>
            <CheckCircle2 size={13} className="text-emerald-600" />
          </div>
          <div className="mt-1 flex items-baseline gap-1.5 tabular-nums">
            <span className="text-lg font-bold text-emerald-700">
              {summary.wonCount}
            </span>
            <span className="text-xs font-medium text-[#6b7280]">
              ({formatLKR(summary.wonLkr)})
            </span>
          </div>
        </div>

        <div className="rounded-xl border border-[#e5e7eb] bg-white px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center justify-between text-[11px] font-medium text-[#6b7280]">
            <span>New / Follow-up</span>
            <Clock size={13} className="text-amber-500" />
          </div>
          <div className="mt-1 text-lg font-bold text-[#111827] tabular-nums">
            {summary.followUpCount}
          </div>
        </div>
      </div>

      {/* Light-Mode Search & Filter Toolbar */}
      <div className="flex flex-wrap items-center gap-2.5 rounded-xl border border-[#e5e7eb] bg-white p-2.5 shadow-xs">
        <div className="relative flex-1 min-w-[220px]">
          <Search
            size={15}
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9ca3af]"
          />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search client, contact, phone/email, notes..."
            className="w-full rounded-lg border border-[#e5e7eb] bg-[#f9fafb] py-2 pl-9 pr-3 text-xs text-[#111827] placeholder:text-[#9ca3af] focus:bg-white focus:border-[#ff5a36] focus:outline-none focus:ring-2 focus:ring-[#ff5a36]/15 transition-all"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex items-center gap-1.5 text-xs font-medium text-[#6b7280] pl-1">
            <Filter size={13} />
            <span className="hidden sm:inline">Filter:</span>
          </div>

          <select
            value={stageFilter}
            onChange={(e) => setStageFilter(e.target.value)}
            className="rounded-lg border border-[#e5e7eb] bg-[#f9fafb] px-3 py-2 text-xs font-medium text-[#374151] focus:bg-white focus:border-[#ff5a36] focus:outline-none focus:ring-2 focus:ring-[#ff5a36]/15"
            aria-label="Filter by stage"
          >
            <option value="all">All Stages</option>
            {STAGES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

          <select
            value={corridorFilter}
            onChange={(e) => setCorridorFilter(e.target.value)}
            className="rounded-lg border border-[#e5e7eb] bg-[#f9fafb] px-3 py-2 text-xs font-medium text-[#374151] focus:bg-white focus:border-[#ff5a36] focus:outline-none focus:ring-2 focus:ring-[#ff5a36]/15"
            aria-label="Filter by region"
          >
            <option value="all">All Regions</option>
            {CORRIDORS.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={() => {
                setSearchQuery("");
                setStageFilter("all");
                setCorridorFilter("all");
              }}
              className="inline-flex items-center gap-1 rounded-lg border border-[#e5e7eb] bg-[#f3f4f6] px-2.5 py-2 text-xs font-medium text-[#4b5563] hover:bg-[#e5e7eb] hover:text-[#111827] transition-colors"
              title="Clear filters"
            >
              <X size={13} /> Clear
            </button>
          )}
        </div>
      </div>

      {/* Excel-Style Light-Mode Spreadsheet Grid */}
      <div className="overflow-hidden rounded-xl border border-[#d1d5db] bg-white shadow-sm">
        <div className="overflow-x-auto max-h-[540px] overflow-y-auto">
          <table className="w-full border-collapse text-left">
            <thead className="sticky top-0 z-20 bg-[#f3f4f6] text-[11px] font-bold uppercase tracking-wider text-[#4b5563]">
              <tr className="border-b border-[#d1d5db]">
                <th className="w-10 border-r border-[#e5e7eb] bg-[#f3f4f6] px-2.5 py-3 text-center">
                  <button
                    type="button"
                    onClick={toggleSelectAll}
                    className="text-[#6b7280] hover:text-[#111827] align-middle"
                    aria-label="Select all rows"
                  >
                    {allVisibleSelected ? (
                      <CheckSquare size={15} className="text-[#ff5a36]" />
                    ) : (
                      <Square size={15} />
                    )}
                  </button>
                </th>
                <th className="w-10 border-r border-[#e5e7eb] bg-[#f3f4f6] px-2 py-3 text-center">
                  #
                </th>
                {viewMode === "all" && (
                  <th className="min-w-[105px] border-r border-[#e5e7eb] bg-[#f3f4f6] px-3 py-3">
                    Date
                  </th>
                )}
                <th className="min-w-[190px] border-r border-[#e5e7eb] bg-[#f3f4f6] px-3 py-3">
                  <button
                    type="button"
                    onClick={() => handleToggleSort("clientName")}
                    className="inline-flex items-center gap-1.5 hover:text-[#111827]"
                  >
                    <span>Client / Company</span>
                    {renderSortIcon("clientName")}
                  </button>
                </th>
                <th className="min-w-[155px] border-r border-[#e5e7eb] px-3 py-3">
                  Contact Person
                </th>
                <th className="min-w-[170px] border-r border-[#e5e7eb] px-3 py-3">
                  Phone / Email
                </th>
                <th className="min-w-[125px] border-r border-[#e5e7eb] px-3 py-3">
                  Channel
                </th>
                <th className="min-w-[145px] border-r border-[#e5e7eb] px-3 py-3">
                  <button
                    type="button"
                    onClick={() => handleToggleSort("corridor")}
                    className="inline-flex items-center gap-1.5 hover:text-[#111827]"
                  >
                    <span>Region</span>
                    {renderSortIcon("corridor")}
                  </button>
                </th>
                <th className="min-w-[130px] border-r border-[#e5e7eb] px-3 py-3">
                  Deal Type
                </th>
                <th className="min-w-[135px] border-r border-[#e5e7eb] px-3 py-3">
                  <button
                    type="button"
                    onClick={() => handleToggleSort("dealValue")}
                    className="inline-flex items-center gap-1.5 hover:text-[#111827]"
                  >
                    <span>Deal Value</span>
                    {renderSortIcon("dealValue")}
                  </button>
                </th>
                <th className="min-w-[165px] border-r border-[#e5e7eb] px-3 py-3">
                  <button
                    type="button"
                    onClick={() => handleToggleSort("stage")}
                    className="inline-flex items-center gap-1.5 hover:text-[#111827]"
                  >
                    <span>Stage</span>
                    {renderSortIcon("stage")}
                  </button>
                </th>
                <th className="min-w-[160px] border-r border-[#e5e7eb] px-3 py-3">
                  Follow-Up Date
                </th>
                <th className="min-w-[230px] border-r border-[#e5e7eb] px-3 py-3">
                  Notes
                </th>
                <th className="sticky right-0 z-30 w-20 bg-[#f3f4f6] px-2 py-3 text-center shadow-[-2px_0_4px_-2px_rgba(0,0,0,0.08)]">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#e5e7eb]">
              {filteredLeads.length === 0 ? (
                <tr>
                  <td
                    colSpan={viewMode === "all" ? 14 : 13}
                    className="px-6 py-12 text-center bg-white"
                  >
                    <div className="mx-auto flex max-w-sm flex-col items-center">
                      <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#fff2ee] text-[#ff5a36] mb-3">
                        <FileSpreadsheet size={20} />
                      </div>
                      <p className="text-sm font-semibold text-[#111827]">
                        {dateScopedLeads.length === 0
                          ? viewMode === "day"
                            ? `No leads logged for ${
                                selectedDate === todayIso
                                  ? "Today"
                                  : formatShortDate(selectedDate)
                              }`
                            : "Your Leads Sheet is empty"
                          : "No leads match your filters"}
                      </p>
                      <p className="mt-1 text-xs text-[#6b7280]">
                        {dateScopedLeads.length === 0
                          ? "Add a lead row to start working on this day's spreadsheet."
                          : "Try clearing your search or changing the Stage / Region filters."}
                      </p>
                      {dateScopedLeads.length === 0 ? (
                        <button
                          type="button"
                          onClick={handleAddRow}
                          className="mt-4 inline-flex items-center gap-1.5 rounded-lg bg-[#ff5a36] px-4 py-2 text-xs font-semibold text-white hover:bg-[#e84a27] transition-colors shadow-xs"
                        >
                          <Plus size={14} />
                          Add Lead Row
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setSearchQuery("");
                            setStageFilter("all");
                            setCorridorFilter("all");
                          }}
                          className="mt-4 inline-flex items-center gap-1.5 rounded-lg border border-[#d1d5db] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#374151] hover:bg-[#f9fafb]"
                        >
                          <X size={13} />
                          Reset Filters
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ) : (
                filteredLeads.map((lead, idx) => {
                  const isSelected = selectedIds.has(lead.id);
                  const isNew = lead.id === newlyAddedId;
                  const rowBg = isSelected
                    ? "bg-[#fff4f1]"
                    : idx % 2 === 1
                    ? "bg-[#fafafa]"
                    : "bg-white";
                  const stickyBg = isSelected
                    ? "bg-[#fff4f1]"
                    : idx % 2 === 1
                    ? "bg-[#fafafa]"
                    : "bg-white";

                  return (
                    <tr
                      key={lead.id}
                      className={`group transition-colors hover:bg-[#fff9f7] ${rowBg}`}
                    >
                      {/* Checkbox */}
                      <td className="border-r border-[#e5e7eb] px-2.5 py-1 text-center">
                        <button
                          type="button"
                          onClick={() => toggleSelectRow(lead.id)}
                          className="text-[#9ca3af] hover:text-[#111827] align-middle"
                          aria-label={`Select row ${idx + 1}`}
                        >
                          {isSelected ? (
                            <CheckSquare size={15} className="text-[#ff5a36]" />
                          ) : (
                            <Square size={15} />
                          )}
                        </button>
                      </td>

                      {/* Row Index */}
                      <td className="border-r border-[#e5e7eb] px-2 py-1 text-center text-[11px] font-mono font-medium text-[#6b7280] tabular-nums">
                        {idx + 1}
                      </td>

                      {/* Sheet Date (only in All Days view) */}
                      {viewMode === "all" && (
                        <td className="border-r border-[#e5e7eb] px-2.5 py-1 text-xs font-medium text-[#4b5563] whitespace-nowrap">
                          {formatShortDate(lead.sheetDate || todayIso)}
                        </td>
                      )}

                      {/* Client / Company */}
                      <td className="border-r border-[#e5e7eb] p-0">
                        <div className="flex items-center">
                          <EditableTextCell
                            value={lead.clientName || ""}
                            placeholder="Company name..."
                            autoFocus={isNew}
                            onCommit={(val) => {
                              if (isNew) setNewlyAddedId(null);
                              onUpdateLeadCell(
                                lead.id,
                                "clientName",
                                val || "Untitled Lead"
                              );
                            }}
                            className="font-semibold text-[#111827]"
                          />
                          {lead.syncedPipelineLeadId && (
                            <span
                              className="mr-2 shrink-0 rounded bg-emerald-50 border border-emerald-200 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-700"
                              title="Synced to Live Deal Pipeline"
                            >
                              Pipeline
                            </span>
                          )}
                        </div>
                      </td>

                      {/* Contact Person */}
                      <td className="border-r border-[#e5e7eb] p-0">
                        <EditableTextCell
                          value={lead.contactPerson || ""}
                          placeholder="Contact name..."
                          onCommit={(val) =>
                            onUpdateLeadCell(lead.id, "contactPerson", val)
                          }
                        />
                      </td>

                      {/* Phone / Email */}
                      <td className="border-r border-[#e5e7eb] p-0">
                        <EditableTextCell
                          value={lead.contactInfo || ""}
                          placeholder="+94 77... / email"
                          onCommit={(val) =>
                            onUpdateLeadCell(lead.id, "contactInfo", val)
                          }
                        />
                      </td>

                      {/* Channel */}
                      <td className="border-r border-[#e5e7eb] p-0">
                        <select
                          value={lead.channel || "WhatsApp"}
                          onChange={(e) =>
                            onUpdateLeadCell(lead.id, "channel", e.target.value)
                          }
                          className="w-full h-full bg-transparent px-2.5 py-2.5 text-[13px] text-[#374151] focus:bg-[#fff7f5] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#ff5a36]"
                        >
                          {CHANNELS.map((ch) => (
                            <option key={ch} value={ch}>
                              {ch}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Region / Corridor */}
                      <td className="border-r border-[#e5e7eb] p-0">
                        <select
                          value={lead.corridor || "Sri Lanka SME"}
                          onChange={(e) =>
                            onUpdateLeadCell(lead.id, "corridor", e.target.value)
                          }
                          className="w-full h-full bg-transparent px-2.5 py-2.5 text-[13px] text-[#374151] focus:bg-[#fff7f5] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#ff5a36]"
                        >
                          {CORRIDORS.map((cor) => (
                            <option key={cor} value={cor}>
                              {cor}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Deal Type */}
                      <td className="border-r border-[#e5e7eb] p-0">
                        <select
                          value={lead.dealType || "project"}
                          onChange={(e) =>
                            onUpdateLeadCell(lead.id, "dealType", e.target.value)
                          }
                          className="w-full h-full bg-transparent px-2.5 py-2.5 text-[13px] text-[#374151] focus:bg-[#fff7f5] focus:outline-none focus:ring-2 focus:ring-inset focus:ring-[#ff5a36]"
                        >
                          {DEAL_TYPES.map((dt) => (
                            <option key={dt.value} value={dt.value}>
                              {dt.label}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Deal Value */}
                      <td className="border-r border-[#e5e7eb] p-0">
                        <EditableTextCell
                          value={lead.dealValue || ""}
                          placeholder="LKR 0"
                          onCommit={(val) =>
                            onUpdateLeadCell(lead.id, "dealValue", val)
                          }
                          className="font-mono font-semibold tabular-nums text-emerald-700"
                        />
                      </td>

                      {/* Stage */}
                      <td className="border-r border-[#e5e7eb] px-2 py-1.5">
                        <select
                          value={lead.stage || "New Lead"}
                          onChange={(e) =>
                            onUpdateLeadCell(lead.id, "stage", e.target.value)
                          }
                          className={`w-full rounded-md border px-2 py-1 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#ff5a36] ${
                            STAGE_STYLES[lead.stage] || STAGE_STYLES["New Lead"]
                          }`}
                        >
                          {STAGES.map((st) => (
                            <option
                              key={st}
                              value={st}
                              className="bg-white text-[#111827]"
                            >
                              {st}
                            </option>
                          ))}
                        </select>
                      </td>

                      {/* Future Follow-Up Date Picker */}
                      <td className="border-r border-[#e5e7eb] px-2 py-1">
                        <input
                          type="date"
                          value={lead.followUpDate || ""}
                          onChange={(e) =>
                            onUpdateLeadCell(lead.id, "followUpDate", e.target.value)
                          }
                          className="w-full rounded-md border border-transparent bg-transparent px-1.5 py-1.5 text-xs text-[#374151] hover:border-[#e5e7eb] focus:border-[#ff5a36] focus:bg-[#fff7f5] focus:outline-none"
                          aria-label={`Follow-up date for ${lead.clientName}`}
                        />
                      </td>

                      {/* Notes */}
                      <td className="border-r border-[#e5e7eb] p-0">
                        <EditableTextCell
                          value={lead.notes || ""}
                          placeholder="Add notes..."
                          onCommit={(val) =>
                            onUpdateLeadCell(lead.id, "notes", val)
                          }
                        />
                      </td>

                      {/* Sticky Actions: Duplicate & Delete */}
                      <td
                        className={`sticky right-0 z-10 px-2 py-1 text-center shadow-[-2px_0_4px_-2px_rgba(0,0,0,0.06)] group-hover:bg-[#fff9f7] ${stickyBg}`}
                      >
                        <div className="inline-flex items-center gap-1">
                          <button
                            type="button"
                            onClick={() => handleDuplicateRow(lead)}
                            className="rounded-md p-1.5 text-[#6b7280] hover:bg-[#f3f4f6] hover:text-[#111827] transition-colors"
                            title="Duplicate row"
                            aria-label={`Duplicate ${lead.clientName}`}
                          >
                            <Copy size={13} />
                          </button>
                          <button
                            type="button"
                            disabled={!canDelete}
                            onClick={
                              canDelete
                                ? () => {
                                    onDeleteLeadRows([lead.id]);
                                    setSelectedIds((prev) => {
                                      const next = new Set(prev);
                                      next.delete(lead.id);
                                      return next;
                                    });
                                  }
                                : undefined
                            }
                            className={
                              canDelete
                                ? "rounded-md p-1.5 text-[#6b7280] hover:bg-rose-50 hover:text-rose-600 transition-colors"
                                : "rounded-md p-1.5 text-[#9ca3af] opacity-40 cursor-not-allowed"
                            }
                            title={
                              canDelete
                                ? "Delete row"
                                : "Only supervisors can delete leads"
                            }
                            aria-label={
                              canDelete
                                ? `Delete ${lead.clientName}`
                                : `Delete ${lead.clientName} (supervisor only)`
                            }
                          >
                            <Trash2 size={13} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Bottom Quick-Add Row + Summary Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#d1d5db] bg-[#f8f9fb] px-3.5 py-2.5 text-xs">
          <button
            type="button"
            onClick={handleAddRow}
            className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[#4b5563] hover:bg-[#fff2ee] hover:text-[#ff5a36] transition-colors font-semibold"
          >
            <Plus size={14} />
            Add New Lead Row
          </button>

          <div className="flex flex-wrap items-center gap-4 text-xs text-[#6b7280] tabular-nums">
            <span>
              Showing{" "}
              <strong className="text-[#111827]">{filteredLeads.length}</strong>{" "}
              of{" "}
              <strong className="text-[#111827]">
                {dateScopedLeads.length}
              </strong>
            </span>
            <span>
              Total Value:{" "}
              <strong className="text-emerald-700">
                {formatLKR(summary.totalLkr)}
              </strong>
            </span>
            <span>
              Closed Won:{" "}
              <strong className="text-[#111827]">
                {summary.wonCount} ({formatLKR(summary.wonLkr)})
              </strong>
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
