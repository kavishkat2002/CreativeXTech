"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CheckCircle2, ChevronRight } from "lucide-react";
import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";
import { toast } from "sonner";

import {
  ACTIVE_FUNNEL_ORDER,
  FUNNEL_STAGES,
  computeFunnelMetrics,
  formatCompactLkr,
  formatCompactNumber,
  nextStageOf,
  useIsClient,
  useMediaDashboard,
} from "@/lib/media-dashboard-store";

type WidgetTab = "funnel" | "ads" | "pipeline" | "creators";

export function MediaDashboardWidget() {
  const isClient = useIsClient();
  const { state, moveLeadStage, setProductionStatus } = useMediaDashboard();
  const [tab, setTab] = useState<WidgetTab>("funnel");

  const metrics = useMemo(
    () =>
      computeFunnelMetrics(
        state.leads,
        state.campaigns,
        state.creatorDeals
      ),
    [state.leads, state.campaigns, state.creatorDeals]
  );

  const trendData = useMemo(() => metrics.buildTrendSeries("30d"), [metrics]);

  const activeLeads = useMemo(
    () =>
      state.leads
        .filter((l) => l.stage !== "won" && l.stage !== "lost")
        .sort((a, b) => b.score - a.score)
        .slice(0, 3),
    [state.leads]
  );

  const pendingCount = state.productions.filter(
    (p) => p.status === "Needs Approval"
  ).length;

  const tabs: Array<{ id: WidgetTab; title: string; desc: string }> = [
    {
      id: "funnel",
      title: "Sales Lead Funnel",
      desc: "Live stages, conversion & pipeline value",
    },
    {
      id: "ads",
      title: "Ad Performance & ROAS",
      desc: "Meta, Google & TikTok attribution",
    },
    {
      id: "pipeline",
      title: "Production Pipeline",
      desc: `Shoot calendar & approvals (${pendingCount} waiting)`,
    },
    {
      id: "creators",
      title: "Creator Campaign ROI",
      desc: "Reach, saves & promo-code sales",
    },
  ];

  return (
    <section
      id="dashboard"
      className="mx-auto max-w-[1280px] scroll-mt-24 px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
        {/* Left Navigation & CTA */}
        <div className="lg:col-span-4">
          <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#524F49] uppercase">
            <span className="h-[2px] w-7 bg-[#F2541B]" aria-hidden="true" />
            Client Dashboard
          </p>
          <h2 className="mt-2.5 text-[1.95rem] leading-[1.08] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.25rem]">
            Track, Manage &amp;{" "}
            <span className="text-[#F2541B]">Grow in Real Time</span>
          </h2>
          <p className="mt-3 text-[14px] leading-relaxed text-[#524F49]">
            Try our live interactive client portal below — advance real leads
            through the sales funnel, approve edits, or launch the full CRM
            workspace.
          </p>

          <div className="mt-6 flex flex-col gap-2">
            {tabs.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`flex cursor-pointer items-center justify-between rounded-xl border px-4 py-3 text-left transition-all ${
                  tab === item.id
                    ? "border-[#F2541B] bg-[#FFF3ED]"
                    : "border-[#E8E5DF] bg-white hover:border-[#D5D0C7]"
                }`}
              >
                <span>
                  <span className="block text-[13.5px] font-bold text-[#121211]">
                    {item.title}
                  </span>
                  <span className="block text-[11.5px] text-[#7B766E]">
                    {item.desc}
                  </span>
                </span>
                <ChevronRight
                  className={`size-4 ${
                    tab === item.id ? "text-[#F2541B]" : "text-[#A8A29E]"
                  }`}
                />
              </button>
            ))}
          </div>

          <Link
            href="/media-network/dashboard"
            className="mt-6 inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#F2541B] px-6 text-xs font-bold !text-white shadow-[0_12px_24px_-10px_rgba(242,84,27,0.65)] transition-all hover:-translate-y-0.5 hover:bg-[#D84310] sm:w-auto"
          >
            <span>Launch Full Dashboard</span>
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        {/* Right Live Interactive Dark Portal */}
        <div className="lg:col-span-8">
          <div className="overflow-hidden rounded-3xl border border-[#2A2826] bg-[#121110] p-5 text-white shadow-[0_28px_60px_-24px_rgba(18,16,14,0.45)] sm:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-4">
              <div>
                <div className="flex items-center gap-2">
                  <span className="size-2 rounded-full bg-emerald-400" />
                  <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white/60 uppercase">
                    Live Interactive Portal · Synced With CRM
                  </span>
                </div>
                <h3 className="mt-1.5 text-lg font-extrabold text-white">
                  {tab === "funnel"
                    ? "Sales Lead Funnel & Pipeline"
                    : tab === "ads"
                      ? "Active Campaign Performance"
                      : tab === "pipeline"
                        ? "Content Production & Approvals"
                        : "Creator Campaign Attribution"}
                </h3>
              </div>

              <Link
                href="/media-network/dashboard"
                className="inline-flex items-center gap-1 rounded-full border border-[#F2541B]/50 bg-[#F2541B]/15 px-3.5 py-1.5 font-mono text-[10.5px] font-bold !text-[#FF9161] transition-colors hover:bg-[#F2541B] hover:!text-white"
              >
                <span>Open Full App</span>
                <ArrowUpRight className="size-3.5" />
              </Link>
            </div>

            {/* Live Computed KPI Tiles */}
            <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {tab === "funnel" ? (
                <>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="text-[11px] text-white/55">Open Pipeline</p>
                    <p className="mt-1 text-lg font-extrabold">{formatCompactLkr(metrics.totalPipelineLkr)}</p>
                    <p className="mt-1 text-[10.5px] font-semibold text-[#FF8D47]">{metrics.openLeadCount} active leads</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="text-[11px] text-white/55">Closed Won</p>
                    <p className="mt-1 text-lg font-extrabold">{formatCompactLkr(metrics.stageValues.won)}</p>
                    <p className="mt-1 text-[10.5px] font-semibold text-emerald-400">{metrics.stageCounts.won} signed deals</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="text-[11px] text-white/55">Qualified Rate</p>
                    <p className="mt-1 text-lg font-extrabold">{metrics.stageConversionRates.qualified}%</p>
                    <p className="mt-1 text-[10.5px] font-semibold text-[#FF8D47]">{metrics.qualifiedLeadCount} reached qual.</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="text-[11px] text-white/55">Win Rate</p>
                    <p className="mt-1 text-lg font-extrabold">{metrics.winRate}%</p>
                    <p className="mt-1 text-[10.5px] font-semibold text-emerald-400">Live conversion</p>
                  </div>
                </>
              ) : (
                <>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="text-[11px] text-white/55">Blended ROAS</p>
                    <p className="mt-1 text-lg font-extrabold">{metrics.blendedRoas.toFixed(1)}×</p>
                    <p className="mt-1 text-[10.5px] font-semibold text-[#FF8D47]">{formatCompactLkr(metrics.totalAdSpendLkr)} spend</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="text-[11px] text-white/55">Total Reach</p>
                    <p className="mt-1 text-lg font-extrabold">{formatCompactNumber(metrics.totalReach)}</p>
                    <p className="mt-1 text-[10.5px] font-semibold text-[#FF8D47]">Paid + creators</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="text-[11px] text-white/55">Avg. CPL</p>
                    <p className="mt-1 text-lg font-extrabold">{formatCompactLkr(metrics.avgCplLkr)}</p>
                    <p className="mt-1 text-[10.5px] font-semibold text-[#FF8D47]">{metrics.totalCampaignLeads} paid leads</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5">
                    <p className="text-[11px] text-white/55">Creator ROI</p>
                    <p className="mt-1 text-lg font-extrabold">{metrics.creatorRoi.toFixed(1)}×</p>
                    <p className="mt-1 text-[10.5px] font-semibold text-emerald-400">{formatCompactLkr(metrics.creatorRevenueLkr)}</p>
                  </div>
                </>
              )}
            </div>

            {/* Tab Content Area */}
            {tab === "funnel" && (
              <div className="mt-5 space-y-4">
                {/* Real Funnel Bars */}
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 space-y-2.5">
                  {ACTIVE_FUNNEL_ORDER.map((stageId) => {
                    const meta = FUNNEL_STAGES.find((f) => f.id === stageId)!;
                    const max = Math.max(1, metrics.reached.new);
                    const pctWidth = Math.max(
                      12,
                      Math.round((metrics.reached[stageId] / max) * 100)
                    );
                    return (
                      <div key={stageId} className="grid grid-cols-12 items-center gap-2 text-xs">
                        <span className="col-span-3 truncate font-semibold text-white/85">
                          {meta.shortLabel}
                        </span>
                        <div className="col-span-6 h-2.5 overflow-hidden rounded-full bg-white/[0.07]">
                          <div
                            className="h-full rounded-full transition-all duration-300"
                            style={{ width: `${pctWidth}%`, backgroundColor: meta.color }}
                          />
                        </div>
                        <span className="col-span-3 text-right font-mono text-[11px] text-white/75">
                          {metrics.stageCounts[stageId]} · {metrics.stageConversionRates[stageId]}%
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Live Interactive Lead Rows */}
                <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
                  {activeLeads.map((lead) => {
                    const next = nextStageOf(lead.stage);
                    const meta = FUNNEL_STAGES.find((s) => s.id === lead.stage);
                    return (
                      <div
                        key={lead.id}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[13px]"
                      >
                        <div className="min-w-0">
                          <p className="truncate font-bold text-white">
                            {lead.name}{" "}
                            <span className="font-mono text-[10.5px] font-semibold text-[#FF9161]">
                              {formatCompactLkr(lead.dealValueLkr)}
                            </span>
                          </p>
                          <p className="truncate text-[11.5px] text-white/55">
                            {lead.company} · {lead.source}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-white/85">
                            {meta?.shortLabel}
                          </span>
                          {next && (
                            <button
                              type="button"
                              onClick={() => {
                                moveLeadStage(lead.id, next);
                                toast.success(
                                  `Moved ${lead.name} to ${
                                    FUNNEL_STAGES.find((s) => s.id === next)?.label
                                  }`
                                );
                              }}
                              className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-[#F2541B] px-2.5 py-1 text-[10.5px] font-bold text-white transition-colors hover:bg-[#D84310]"
                            >
                              <span>Advance</span>
                              <ArrowRight className="size-3" />
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {tab === "ads" && (
              <div className="mt-5 space-y-4">
                <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-4">
                  <div className="mb-2 flex items-center justify-between text-[11px] text-white/55">
                    <span>Attributed Revenue Trajectory</span>
                    <span className="font-mono text-[#FF8D47]">Live 30D Scale</span>
                  </div>
                  <div className="h-[145px] w-full">
                    {isClient ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trendData} margin={{ top: 6, right: 6, left: 6, bottom: 0 }}>
                          <defs>
                            <linearGradient id="cxWidgetGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#F2541B" stopOpacity={0.45} />
                              <stop offset="95%" stopColor="#F2541B" stopOpacity={0} />
                            </linearGradient>
                          </defs>
                          <XAxis
                            dataKey="period"
                            tick={{ fill: "rgba(255,255,255,0.45)", fontSize: 10 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1A1A20",
                              border: "1px solid rgba(255,255,255,0.15)",
                              borderRadius: "10px",
                              fontSize: "11px",
                              color: "#fff",
                            }}
                            formatter={(val) => [formatCompactLkr(Number(val)), "Revenue"]}
                          />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#F2541B"
                            strokeWidth={2.5}
                            fill="url(#cxWidgetGrad)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    ) : null}
                  </div>
                </div>

                <div className="divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
                  {state.campaigns.slice(0, 3).map((cmp) => {
                    const roas = cmp.spendLkr > 0 ? (cmp.baseRevenueLkr / cmp.spendLkr).toFixed(1) : "0.0";
                    return (
                      <div
                        key={cmp.id}
                        className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 text-[13px]"
                      >
                        <div>
                          <p className="font-bold text-white">{cmp.name}</p>
                          <p className="text-[11.5px] text-white/55">
                            {cmp.channel} · {cmp.baseLeads} leads
                          </p>
                        </div>
                        <div className="flex items-center gap-3">
                          <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-white/80">
                            {cmp.status}
                          </span>
                          <span className="min-w-[72px] text-right font-mono text-xs font-bold text-[#FF9161]">
                            {roas}× ROAS
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {tab === "pipeline" && (
              <div className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
                {state.productions.slice(0, 4).map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-[13px]"
                  >
                    <div className="min-w-0">
                      <p className="truncate font-bold text-white">{item.title}</p>
                      <p className="truncate text-[11.5px] text-white/55">
                        {item.workspace} · {item.format}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      {item.status === "Needs Approval" ? (
                        <button
                          type="button"
                          onClick={() => {
                            setProductionStatus(item.id, "Approved");
                            toast.success(`Approved "${item.title}"`);
                          }}
                          className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-emerald-600 px-3 py-1 text-[11px] font-bold text-white hover:bg-emerald-500"
                        >
                          <CheckCircle2 className="size-3" />
                          <span>Approve</span>
                        </button>
                      ) : (
                        <span className="rounded-full bg-white/10 px-2.5 py-0.5 text-[10.5px] font-semibold text-white/80">
                          {item.status}
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {tab === "creators" && (
              <div className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/10 bg-white/[0.03]">
                {state.creatorDeals.slice(0, 4).map((d) => {
                  const roi = d.feeLkr > 0 ? (d.attributedRevenueLkr / d.feeLkr).toFixed(1) : "0.0";
                  return (
                    <div
                      key={d.id}
                      className="flex flex-wrap items-center justify-between gap-3 px-4 py-3.5 text-[13px]"
                    >
                      <div>
                        <p className="font-bold text-white">
                          {d.creatorName}{" "}
                          <span className="font-normal text-white/50">{d.handle}</span>
                        </p>
                        <p className="text-[11.5px] text-white/55">
                          {formatCompactNumber(d.views)} views · Code {d.promoCode} ({d.attributedOrders} orders)
                        </p>
                      </div>
                      <span className="font-mono text-xs font-extrabold text-emerald-400">
                        {roi}× ROI
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
