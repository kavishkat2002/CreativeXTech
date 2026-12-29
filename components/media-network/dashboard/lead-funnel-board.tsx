"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ChevronDown,
  Download,
  LayoutGrid,
  Phone,
  Plus,
  Search,
  Table as TableIcon,
  Trash2,
  X,
} from "lucide-react";
import { toast } from "sonner";

import {
  ACTIVE_FUNNEL_ORDER,
  CLIENT_WORKSPACES,
  FUNNEL_STAGES,
  INDUSTRY_OPTIONS,
  LEAD_SOURCES,
  exportLeadsCsv,
  formatCompactLkr,
  nextStageOf,
  prevStageOf,
  type ClientWorkspace,
  type LeadSource,
  type LeadStage,
  type MediaCampaign,
  type MediaLead,
} from "@/lib/media-dashboard-store";
import { WhatsAppIcon } from "@/components/lab/whatsapp-icon";

interface LeadFunnelBoardProps {
  leads: MediaLead[];
  campaigns: MediaCampaign[];
  workspaceFilter: ClientWorkspace;
  globalSearch?: string;
  onAddLead: (input: Omit<MediaLead, "id" | "createdAt" | "updatedAt">) => MediaLead;
  onUpdateLead: (id: string, patch: Partial<Omit<MediaLead, "id" | "createdAt">>) => void;
  onMoveStage: (id: string, stage: LeadStage) => void;
  onDeleteLead: (id: string) => void;
  externalAddSignal?: number;
}

function scoreBadge(score: number) {
  if (score >= 85) {
    return { label: `Hot ${score}`, cls: "bg-[#F2541B]/15 text-[#FF9161] border-[#F2541B]/35" };
  }
  if (score >= 65) {
    return { label: `Warm ${score}`, cls: "bg-amber-500/15 text-amber-300 border-amber-500/30" };
  }
  return { label: `New ${score}`, cls: "bg-white/10 text-white/70 border-white/15" };
}

export function LeadFunnelBoard({
  leads,
  campaigns,
  workspaceFilter,
  globalSearch = "",
  onAddLead,
  onUpdateLead,
  onMoveStage,
  onDeleteLead,
}: LeadFunnelBoardProps) {
  const [viewMode, setViewMode] = useState<"kanban" | "table">("kanban");
  const [sourceFilter, setSourceFilter] = useState<string>("All Sources");
  const [industryFilter, setIndustryFilter] = useState<string>("All Industries");
  const [stageFilter, setStageFilter] = useState<LeadStage | "all">("all");
  const [localSearch, setLocalSearch] = useState("");
  const [draggedLeadId, setDraggedLeadId] = useState<string | null>(null);
  const [dragOverStage, setDragOverStage] = useState<LeadStage | null>(null);
  const [showLostTray, setShowLostTray] = useState(false);

  const [selectedLeadId, setSelectedLeadId] = useState<string | null>(null);
  const [addModalOpen, setAddModalOpen] = useState(false);

  // Add Lead form
  const [fName, setFName] = useState("");
  const [fCompany, setFCompany] = useState("");
  const [fPhone, setFPhone] = useState("");
  const [fEmail, setFEmail] = useState("");
  const [fWorkspace, setFWorkspace] = useState<Exclude<ClientWorkspace, "All Clients">>(
    workspaceFilter === "All Clients" ? "Apex EV Motors" : workspaceFilter
  );
  const [fIndustry, setFIndustry] = useState<string>(INDUSTRY_OPTIONS[0]);
  const [fSource, setFSource] = useState<LeadSource>("Meta Ads");
  const [fCampaignId, setFCampaignId] = useState<string>("");
  const [fValue, setFValue] = useState("250000");
  const [fStage, setFStage] = useState<LeadStage>("new");
  const [fScore, setFScore] = useState("78");
  const [fNextAction, setFNextAction] = useState("Send intro deck & pricing");
  const [fNotes, setFNotes] = useState("");

  const combinedQuery = (localSearch || globalSearch).trim().toLowerCase();

  const filteredLeads = useMemo(() => {
    return leads.filter((lead) => {
      if (sourceFilter !== "All Sources" && lead.source !== sourceFilter) return false;
      if (industryFilter !== "All Industries" && lead.industry !== industryFilter) return false;
      if (stageFilter !== "all" && lead.stage !== stageFilter) return false;
      if (combinedQuery) {
        const hay = `${lead.name} ${lead.company} ${lead.industry} ${lead.source} ${lead.nextAction} ${lead.notes}`.toLowerCase();
        if (!hay.includes(combinedQuery)) return false;
      }
      return true;
    });
  }, [leads, sourceFilter, industryFilter, stageFilter, combinedQuery]);

  // Waterfall calculations across active funnel (based on workspace leads before stageFilter)
  const waterfallStats = useMemo(() => {
    const counts: Record<LeadStage, number> = {
      new: 0,
      contacted: 0,
      qualified: 0,
      proposal: 0,
      won: 0,
      lost: 0,
    };
    const values: Record<LeadStage, number> = {
      new: 0,
      contacted: 0,
      qualified: 0,
      proposal: 0,
      won: 0,
      lost: 0,
    };
    for (const l of leads) {
      counts[l.stage] += 1;
      values[l.stage] += l.dealValueLkr;
    }
    const maxCount = Math.max(
      1,
      ...ACTIVE_FUNNEL_ORDER.map((s) => counts[s])
    );
    const cumulative = (idx: number) =>
      ACTIVE_FUNNEL_ORDER.slice(idx).reduce((sum, st) => sum + counts[st], 0);

    return ACTIVE_FUNNEL_ORDER.map((stageId, idx) => {
      const meta = FUNNEL_STAGES.find((f) => f.id === stageId)!;
      const reachedHere = cumulative(idx);
      const reachedPrev = idx === 0 ? reachedHere : cumulative(idx - 1);
      const conversionPct =
        idx === 0
          ? 100
          : reachedPrev > 0
            ? Math.round((reachedHere / reachedPrev) * 100)
            : 0;
      const barWidthPct = Math.max(18, Math.round((counts[stageId] / maxCount) * 100));
      return {
        ...meta,
        count: counts[stageId],
        value: values[stageId],
        conversionPct,
        barWidthPct,
      };
    });
  }, [leads]);

  const lostLeads = useMemo(
    () => filteredLeads.filter((l) => l.stage === "lost"),
    [filteredLeads]
  );

  const selectedLead = useMemo(
    () => leads.find((l) => l.id === selectedLeadId) ?? null,
    [leads, selectedLeadId]
  );

  const handleMoveWithToast = (lead: MediaLead, target: LeadStage) => {
    if (lead.stage === target) return;
    onMoveStage(lead.id, target);
    const meta = FUNNEL_STAGES.find((s) => s.id === target);
    toast.success(`Moved ${lead.name} to ${meta?.label ?? target}`);
  };

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fName.trim() || !fCompany.trim() || !fPhone.trim()) return;
    const numericValue = Math.max(0, Number(fValue) || 0);
    const numericScore = Math.min(100, Math.max(1, Number(fScore) || 70));

    const created = onAddLead({
      name: fName.trim(),
      company: fCompany.trim(),
      workspace: fWorkspace,
      phone: fPhone.trim(),
      email: fEmail.trim(),
      industry: fIndustry,
      source: fSource,
      campaignId: fCampaignId || undefined,
      stage: fStage,
      dealValueLkr: numericValue,
      score: numericScore,
      assignedTo: "Kavindi P.",
      nextAction: fNextAction.trim() || "Initial discovery call",
      notes: fNotes.trim(),
    });

    toast.success(`Added ${created.name} (${formatCompactLkr(created.dealValueLkr)}) to funnel`);
    setAddModalOpen(false);
    setFName("");
    setFCompany("");
    setFPhone("");
    setFEmail("");
    setFNotes("");
  };

  const waHref = (phone: string, leadName: string, company: string) => {
    const digits = phone.replace(/\D/g, "");
    const msg = `Hi ${leadName} from ${company}, following up from CreativeX Media Network regarding your campaign plan.`;
    return `https://wa.me/${digits}?text=${encodeURIComponent(msg)}`;
  };

  return (
    <div className="space-y-6">
      {/* ─── TOP CONVERSION WATERFALL ─── */}
      <div className="rounded-2xl border border-white/10 bg-[#121216] p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#FF9161] uppercase">
              Sales Funnel Conversion Waterfall
            </p>
            <p className="mt-1 text-xs text-white/60">
              Click any stage to filter the pipeline below. Drag cards or use arrows to advance leads.
            </p>
          </div>
          {stageFilter !== "all" && (
            <button
              type="button"
              onClick={() => setStageFilter("all")}
              className="cursor-pointer rounded-full border border-[#F2541B]/40 bg-[#F2541B]/10 px-3 py-1 text-[11px] font-bold text-[#FF9161] hover:bg-[#F2541B]/20"
            >
              Clear Stage Filter
            </button>
          )}
        </div>

        <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {waterfallStats.map((st, idx) => {
            const isSelected = stageFilter === st.id;
            return (
              <button
                key={st.id}
                type="button"
                onClick={() => setStageFilter(isSelected ? "all" : st.id)}
                className={`group cursor-pointer rounded-xl border p-3.5 text-left transition-all ${
                  isSelected
                    ? "border-[#F2541B] bg-[#F2541B]/10"
                    : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.06]"
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-white/85">
                    <span className={`size-2 rounded-full ${st.dotClass}`} />
                    {st.shortLabel}
                  </span>
                  <span className="font-mono text-[10px] font-bold text-white/55">
                    {idx === 0 ? "100%" : `${st.conversionPct}% conv`}
                  </span>
                </div>
                <p className="mt-2 text-2xl font-extrabold tracking-tight text-white">
                  {st.count}
                </p>
                <p className="mt-0.5 font-mono text-[11px] font-semibold text-[#FF9161]">
                  {formatCompactLkr(st.value)}
                </p>
                <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full transition-all duration-300"
                    style={{ width: `${st.barWidthPct}%`, backgroundColor: st.color }}
                  />
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* ─── TOOLBAR ─── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2.5">
          {/* View Mode Toggle */}
          <div className="inline-flex rounded-xl border border-white/10 bg-[#121216] p-1">
            <button
              type="button"
              onClick={() => setViewMode("kanban")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === "kanban"
                  ? "bg-[#F2541B] text-white"
                  : "text-white/65 hover:text-white"
              }`}
            >
              <LayoutGrid className="size-3.5" />
              <span>Pipeline</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode("table")}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-bold transition-colors ${
                viewMode === "table"
                  ? "bg-[#F2541B] text-white"
                  : "text-white/65 hover:text-white"
              }`}
            >
              <TableIcon className="size-3.5" />
              <span>Table</span>
            </button>
          </div>

          <select
            value={sourceFilter}
            onChange={(e) => setSourceFilter(e.target.value)}
            aria-label="Filter by lead source"
            className="h-9 rounded-xl border border-white/10 bg-[#121216] px-3 text-xs font-semibold text-white/85 focus:border-[#F2541B] focus:outline-none"
          >
            <option>All Sources</option>
            {LEAD_SOURCES.map((src) => (
              <option key={src}>{src}</option>
            ))}
          </select>

          <select
            value={industryFilter}
            onChange={(e) => setIndustryFilter(e.target.value)}
            aria-label="Filter by industry"
            className="h-9 rounded-xl border border-white/10 bg-[#121216] px-3 text-xs font-semibold text-white/85 focus:border-[#F2541B] focus:outline-none"
          >
            <option>All Industries</option>
            {INDUSTRY_OPTIONS.map((ind) => (
              <option key={ind}>{ind}</option>
            ))}
          </select>

          <div className="relative">
            <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-white/40" />
            <input
              type="text"
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              placeholder="Filter leads..."
              className="h-9 w-44 rounded-xl border border-white/10 bg-[#121216] pr-3 pl-8 text-xs text-white placeholder:text-white/40 focus:border-[#F2541B] focus:outline-none sm:w-52"
            />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              exportLeadsCsv(filteredLeads);
              toast.success(`Exported ${filteredLeads.length} leads to CSV`);
            }}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3.5 text-xs font-semibold text-white/85 hover:border-white/30 hover:text-white"
          >
            <Download className="size-3.5" />
            <span>Export CSV</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setFWorkspace(
                workspaceFilter === "All Clients" ? "Apex EV Motors" : workspaceFilter
              );
              setAddModalOpen(true);
            }}
            className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#F2541B] px-4 text-xs font-bold text-white hover:bg-[#D84310]"
          >
            <Plus className="size-3.5" />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* ─── KANBAN PIPELINE VIEW ─── */}
      {viewMode === "kanban" ? (
        <div className="space-y-4">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-5">
            {ACTIVE_FUNNEL_ORDER.map((stageId) => {
              const stageMeta = FUNNEL_STAGES.find((f) => f.id === stageId)!;
              const colLeads = filteredLeads.filter((l) => l.stage === stageId);
              const colTotal = colLeads.reduce((s, l) => s + l.dealValueLkr, 0);
              const isOver = dragOverStage === stageId;

              return (
                <div
                  key={stageId}
                  onDragOver={(e) => {
                    e.preventDefault();
                    setDragOverStage(stageId);
                  }}
                  onDragLeave={() => setDragOverStage(null)}
                  onDrop={(e) => {
                    e.preventDefault();
                    setDragOverStage(null);
                    const id = e.dataTransfer.getData("text/plain") || draggedLeadId;
                    const found = leads.find((l) => l.id === id);
                    if (found) handleMoveWithToast(found, stageId);
                    setDraggedLeadId(null);
                  }}
                  className={`flex min-h-[320px] flex-col rounded-2xl border p-3 transition-colors ${
                    isOver
                      ? "border-[#F2541B] bg-[#F2541B]/[0.08]"
                      : "border-white/10 bg-[#121216]"
                  }`}
                >
                  {/* Column Header */}
                  <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                    <div className="flex items-center gap-2">
                      <span className={`size-2 rounded-full ${stageMeta.dotClass}`} />
                      <h3 className="text-xs font-extrabold tracking-wide text-white uppercase">
                        {stageMeta.shortLabel}
                      </h3>
                      <span className="rounded-full bg-white/10 px-1.5 py-0.5 font-mono text-[10px] font-bold text-white/80">
                        {colLeads.length}
                      </span>
                    </div>
                    <span className="font-mono text-[10.5px] font-semibold text-white/55">
                      {formatCompactLkr(colTotal)}
                    </span>
                  </div>

                  {/* Cards */}
                  <div className="mt-3 flex flex-1 flex-col gap-2.5">
                    {colLeads.length === 0 ? (
                      <div className="flex flex-1 items-center justify-center rounded-xl border border-dashed border-white/10 p-4 text-center text-[11px] text-white/35">
                        Drop lead here
                      </div>
                    ) : (
                      colLeads.map((lead) => {
                        const sb = scoreBadge(lead.score);
                        const prev = prevStageOf(lead.stage);
                        const next = nextStageOf(lead.stage);
                        return (
                          <div
                            key={lead.id}
                            draggable
                            onDragStart={(e) => {
                              setDraggedLeadId(lead.id);
                              e.dataTransfer.setData("text/plain", lead.id);
                            }}
                            onDragEnd={() => {
                              setDraggedLeadId(null);
                              setDragOverStage(null);
                            }}
                            onClick={() => setSelectedLeadId(lead.id)}
                            className="group cursor-pointer rounded-xl border border-white/10 bg-[#18181D] p-3.5 transition-all hover:border-[#F2541B]/55 hover:bg-[#1E1E24]"
                          >
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <p className="truncate text-[13px] font-bold text-white">
                                  {lead.name}
                                </p>
                                <p className="truncate text-[11px] text-white/55">
                                  {lead.company}
                                </p>
                              </div>
                              <span
                                className={`shrink-0 rounded-full border px-1.5 py-0.5 font-mono text-[9.5px] font-bold ${sb.cls}`}
                              >
                                {sb.label}
                              </span>
                            </div>

                            <p className="mt-2.5 font-mono text-[13px] font-extrabold text-[#FF9161]">
                              {formatCompactLkr(lead.dealValueLkr)}
                            </p>

                            <div className="mt-2 flex flex-wrap items-center gap-1.5">
                              <span className="rounded bg-white/[0.07] px-1.5 py-0.5 text-[10px] font-medium text-white/75">
                                {lead.source}
                              </span>
                              <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-[10px] text-white/55">
                                {lead.industry}
                              </span>
                            </div>

                            <p className="mt-2 line-clamp-1 text-[10.5px] text-white/50">
                              Next: {lead.nextAction}
                            </p>

                            {/* Keyboard/Touch Stage Controls */}
                            <div
                              className="mt-3 flex items-center justify-between border-t border-white/[0.08] pt-2"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <button
                                type="button"
                                disabled={!prev}
                                onClick={() => prev && handleMoveWithToast(lead, prev)}
                                aria-label={`Move ${lead.name} back`}
                                className="inline-flex h-6 cursor-pointer items-center gap-1 rounded px-1.5 text-[10px] font-semibold text-white/55 hover:bg-white/10 hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
                              >
                                <ArrowLeft className="size-3" />
                              </button>
                              <a
                                href={waHref(lead.phone, lead.name, lead.company)}
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label={`WhatsApp ${lead.name}`}
                                className="inline-flex h-6 items-center gap-1 rounded px-1.5 text-[10px] font-semibold text-emerald-400 hover:bg-emerald-500/15"
                              >
                                <WhatsAppIcon className="size-3" />
                                <span>Chat</span>
                              </a>
                              <button
                                type="button"
                                disabled={!next}
                                onClick={() => next && handleMoveWithToast(lead, next)}
                                aria-label={`Advance ${lead.name}`}
                                className="inline-flex h-6 cursor-pointer items-center gap-0.5 rounded bg-[#F2541B]/15 px-2 text-[10px] font-bold text-[#FF9161] hover:bg-[#F2541B] hover:text-white disabled:cursor-not-allowed disabled:opacity-25"
                              >
                                <span>Advance</span>
                                <ArrowRight className="size-2.5" />
                              </button>
                            </div>
                          </div>
                        );
                      })
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Collapsible Lost / Nurture Tray */}
          <div className="rounded-2xl border border-white/10 bg-[#121216]">
            <button
              type="button"
              onClick={() => setShowLostTray((v) => !v)}
              className="flex w-full cursor-pointer items-center justify-between px-4 py-3 text-left text-xs font-bold text-white/70 hover:text-white"
            >
              <span className="inline-flex items-center gap-2">
                <span className="size-2 rounded-full bg-zinc-400" />
                Lost / Nurture Pool ({lostLeads.length})
              </span>
              <ChevronDown
                className={`size-4 transition-transform ${showLostTray ? "rotate-180" : ""}`}
              />
            </button>
            {showLostTray && (
              <div className="grid grid-cols-1 gap-3 border-t border-white/10 p-4 sm:grid-cols-2 lg:grid-cols-3">
                {lostLeads.length === 0 ? (
                  <p className="text-xs text-white/40">No lost or nurture leads.</p>
                ) : (
                  lostLeads.map((lead) => (
                    <div
                      key={lead.id}
                      onClick={() => setSelectedLeadId(lead.id)}
                      className="flex cursor-pointer items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#18181D] p-3 hover:border-white/25"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-white">{lead.name}</p>
                        <p className="truncate text-[11px] text-white/55">
                          {lead.company} · {formatCompactLkr(lead.dealValueLkr)}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleMoveWithToast(lead, "new");
                        }}
                        className="shrink-0 cursor-pointer rounded-lg bg-white/10 px-2.5 py-1 text-[10.5px] font-bold text-white hover:bg-[#F2541B]"
                      >
                        Re-open
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        /* ─── TABLE VIEW ─── */
        <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#121216]">
          <table className="w-full min-w-[780px] text-left text-xs">
            <thead className="border-b border-white/10 bg-white/[0.03] font-mono text-[10px] tracking-wider text-white/55 uppercase">
              <tr>
                <th className="px-4 py-3">Lead / Brand</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3">Stage</th>
                <th className="px-4 py-3">Deal Value</th>
                <th className="px-4 py-3">Score</th>
                <th className="px-4 py-3">Next Action</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.07]">
              {filteredLeads.map((lead) => (
                <tr
                  key={lead.id}
                  onClick={() => setSelectedLeadId(lead.id)}
                  className="cursor-pointer transition-colors hover:bg-white/[0.04]"
                >
                  <td className="px-4 py-3">
                    <p className="font-bold text-white">{lead.name}</p>
                    <p className="text-[11px] text-white/55">
                      {lead.company} · {lead.industry}
                    </p>
                  </td>
                  <td className="px-4 py-3">
                    <span className="rounded-md bg-white/[0.07] px-2 py-0.5 text-[11px] font-medium text-white/80">
                      {lead.source}
                    </span>
                  </td>
                  <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                    <select
                      value={lead.stage}
                      onChange={(e) =>
                        handleMoveWithToast(lead, e.target.value as LeadStage)
                      }
                      aria-label={`Change stage for ${lead.name}`}
                      className="rounded-lg border border-white/15 bg-[#18181D] px-2 py-1 text-[11px] font-semibold text-white focus:border-[#F2541B] focus:outline-none"
                    >
                      {FUNNEL_STAGES.map((st) => (
                        <option key={st.id} value={st.id}>
                          {st.label}
                        </option>
                      ))}
                    </select>
                  </td>
                  <td className="px-4 py-3 font-mono font-bold text-[#FF9161]">
                    {formatCompactLkr(lead.dealValueLkr)}
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="h-1.5 w-14 overflow-hidden rounded-full bg-white/10">
                        <div
                          className="h-full rounded-full bg-[#F2541B]"
                          style={{ width: `${lead.score}%` }}
                        />
                      </div>
                      <span className="font-mono text-[11px] text-white/75">{lead.score}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-white/70">{lead.nextAction}</td>
                  <td
                    className="px-4 py-3 text-right"
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="inline-flex items-center gap-2">
                      <a
                        href={waHref(lead.phone, lead.name, lead.company)}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`WhatsApp ${lead.name}`}
                        className="inline-flex size-7 items-center justify-center rounded-lg bg-emerald-500/15 text-emerald-400 hover:bg-emerald-500/25"
                      >
                        <WhatsAppIcon className="size-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setSelectedLeadId(lead.id)}
                        className="cursor-pointer rounded-lg border border-white/15 px-2.5 py-1 text-[11px] font-semibold text-white/80 hover:border-[#F2541B] hover:text-white"
                      >
                        Inspect
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* ─── SLIDE-OVER LEAD DETAIL DRAWER ─── */}
      {selectedLead && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Lead details for ${selectedLead.name}`}
          className="fixed inset-0 z-50 flex justify-end bg-black/65 backdrop-blur-xs"
          onClick={() => setSelectedLeadId(null)}
        >
          <div
            className="flex h-full w-full max-w-[440px] flex-col overflow-y-auto border-l border-white/10 bg-[#121216] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#FF9161] uppercase">
                  {selectedLead.workspace}
                </p>
                <h3 className="mt-1 text-xl font-extrabold text-white">
                  {selectedLead.name}
                </h3>
                <p className="text-xs text-white/60">
                  {selectedLead.company} · {selectedLead.industry}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLeadId(null)}
                aria-label="Close lead drawer"
                className="inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
              >
                <X className="size-4" />
              </button>
            </div>

            {/* Quick Contact Actions */}
            <div className="mt-4 grid grid-cols-2 gap-2.5">
              <a
                href={waHref(selectedLead.phone, selectedLead.name, selectedLead.company)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-3 text-xs font-bold !text-white hover:bg-emerald-500"
              >
                <WhatsAppIcon className="size-4" />
                <span>WhatsApp Lead</span>
              </a>
              <a
                href={`tel:${selectedLead.phone}`}
                className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.05] px-3 text-xs font-bold !text-white hover:border-[#F2541B]"
              >
                <Phone className="size-3.5" />
                <span>Call Now</span>
              </a>
            </div>

            <div className="mt-5 space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-white/70">Pipeline Stage</label>
                <select
                  value={selectedLead.stage}
                  onChange={(e) =>
                    handleMoveWithToast(selectedLead, e.target.value as LeadStage)
                  }
                  className="mt-1.5 h-10 w-full rounded-xl border border-white/15 bg-[#18181D] px-3 text-sm font-semibold text-white focus:border-[#F2541B] focus:outline-none"
                >
                  {FUNNEL_STAGES.map((s) => (
                    <option key={s.id} value={s.id}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-white/70">
                    Deal Value (LKR)
                  </label>
                  <input
                    type="number"
                    min={0}
                    step={5000}
                    value={selectedLead.dealValueLkr}
                    onChange={(e) =>
                      onUpdateLead(selectedLead.id, {
                        dealValueLkr: Math.max(0, Number(e.target.value) || 0),
                      })
                    }
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/15 bg-[#18181D] px-3 font-mono text-sm font-bold text-[#FF9161] focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-white/70">
                    Lead Score (1–100)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={selectedLead.score}
                    onChange={(e) =>
                      onUpdateLead(selectedLead.id, {
                        score: Math.min(100, Math.max(1, Number(e.target.value) || 50)),
                      })
                    }
                    className="mt-1.5 h-10 w-full rounded-xl border border-white/15 bg-[#18181D] px-3 font-mono text-sm font-bold text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-white/70">Next Action</label>
                <input
                  type="text"
                  value={selectedLead.nextAction}
                  onChange={(e) =>
                    onUpdateLead(selectedLead.id, { nextAction: e.target.value })
                  }
                  className="mt-1.5 h-10 w-full rounded-xl border border-white/15 bg-[#18181D] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-semibold text-white/70">
                  Discovery &amp; Campaign Notes
                </label>
                <textarea
                  rows={4}
                  value={selectedLead.notes}
                  onChange={(e) =>
                    onUpdateLead(selectedLead.id, { notes: e.target.value })
                  }
                  className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#18181D] p-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                />
              </div>

              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3.5 text-[11px] text-white/60 space-y-1">
                <p>
                  <strong className="text-white/85">Phone:</strong> {selectedLead.phone}
                </p>
                <p>
                  <strong className="text-white/85">Email:</strong> {selectedLead.email || "—"}
                </p>
                <p>
                  <strong className="text-white/85">Source:</strong> {selectedLead.source}
                </p>
                <p>
                  <strong className="text-white/85">Owner:</strong> {selectedLead.assignedTo}
                </p>
              </div>
            </div>

            <div className="mt-auto flex items-center justify-between border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => {
                  onDeleteLead(selectedLead.id);
                  toast.success(`Removed ${selectedLead.name}`);
                  setSelectedLeadId(null);
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-semibold text-red-400 hover:bg-red-500/15"
              >
                <Trash2 className="size-3.5" />
                <span>Delete Lead</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  toast.success("Changes saved locally");
                  setSelectedLeadId(null);
                }}
                className="cursor-pointer rounded-xl bg-[#F2541B] px-5 py-2 text-xs font-bold text-white hover:bg-[#D84310]"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ─── ADD LEAD MODAL ─── */}
      {addModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Add new sales lead"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setAddModalOpen(false)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-[560px] overflow-y-auto rounded-3xl border border-white/15 bg-[#141418] p-6 text-white shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setAddModalOpen(false)}
              aria-label="Close modal"
              className="absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20"
            >
              <X className="size-4" />
            </button>
            <p className="font-mono text-[10px] font-bold tracking-[0.16em] text-[#FF9161] uppercase">
              Sales Lead Funnel
            </p>
            <h3 className="mt-1 text-xl font-extrabold">Add New Lead</h3>

            <form onSubmit={handleAddSubmit} className="mt-5 space-y-3.5 text-xs">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label className="block font-semibold text-white/75">Full Name *</label>
                  <input
                    required
                    value={fName}
                    onChange={(e) => setFName(e.target.value)}
                    placeholder="e.g. Ruwan Perera"
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Company / Brand *</label>
                  <input
                    required
                    value={fCompany}
                    onChange={(e) => setFCompany(e.target.value)}
                    placeholder="e.g. Kandy Vista Hotel"
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-white/75">WhatsApp / Phone *</label>
                  <input
                    required
                    value={fPhone}
                    onChange={(e) => setFPhone(e.target.value)}
                    placeholder="+94 7X XXX XXXX"
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Email</label>
                  <input
                    type="email"
                    value={fEmail}
                    onChange={(e) => setFEmail(e.target.value)}
                    placeholder="name@brand.lk"
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Client Workspace</label>
                  <select
                    value={fWorkspace}
                    onChange={(e) =>
                      setFWorkspace(e.target.value as Exclude<ClientWorkspace, "All Clients">)
                    }
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  >
                    {CLIENT_WORKSPACES.filter((w) => w !== "All Clients").map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Industry</label>
                  <select
                    value={fIndustry}
                    onChange={(e) => setFIndustry(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  >
                    {INDUSTRY_OPTIONS.map((i) => (
                      <option key={i}>{i}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Source Channel</label>
                  <select
                    value={fSource}
                    onChange={(e) => setFSource(e.target.value as LeadSource)}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  >
                    {LEAD_SOURCES.map((s) => (
                      <option key={s}>{s}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Linked Campaign</label>
                  <select
                    value={fCampaignId}
                    onChange={(e) => setFCampaignId(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  >
                    <option value="">None / Organic</option>
                    {campaigns.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Deal Value (LKR) *</label>
                  <input
                    type="number"
                    required
                    min={0}
                    step={5000}
                    value={fValue}
                    onChange={(e) => setFValue(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 font-mono text-sm font-bold text-[#FF9161] focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Initial Stage</label>
                  <select
                    value={fStage}
                    onChange={(e) => setFStage(e.target.value as LeadStage)}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  >
                    {FUNNEL_STAGES.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="sm:col-span-2">
                  <label className="block font-semibold text-white/75">Next Action</label>
                  <input
                    value={fNextAction}
                    onChange={(e) => setFNextAction(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Lead Score</label>
                  <input
                    type="number"
                    min={1}
                    max={100}
                    value={fScore}
                    onChange={(e) => setFScore(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 font-mono text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-white/75">Notes</label>
                <textarea
                  rows={2}
                  value={fNotes}
                  onChange={(e) => setFNotes(e.target.value)}
                  placeholder="Campaign scope, preferred shoot dates, budget context..."
                  className="mt-1 w-full rounded-xl border border-white/15 bg-[#1C1C22] p-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#F2541B] text-sm font-bold text-white hover:bg-[#D84310]"
              >
                <Plus className="size-4" />
                <span>Create Lead in Funnel</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
