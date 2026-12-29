"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clapperboard,
  Download,
  Filter,
  LayoutDashboard,
  Megaphone,
  Menu,
  Play,
  Plus,
  RotateCcw,
  Search,
  Sparkles,
  TrendingUp,
  Users,
  X,
} from "lucide-react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";

import {
  ACTIVE_FUNNEL_ORDER,
  CLIENT_WORKSPACES,
  FUNNEL_STAGES,
  INDUSTRY_OPTIONS,
  computeFunnelMetrics,
  exportLeadsCsv,
  formatCompactLkr,
  formatCompactNumber,
  nextStageOf,
  useIsClient,
  useMediaDashboard,
  type ClientWorkspace,
  type CreatorDeal,
  type MediaCampaign,
  type ProductionStatus,
} from "@/lib/media-dashboard-store";
import { LeadFunnelBoard } from "@/components/media-network/dashboard/lead-funnel-board";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";

type AppTab = "overview" | "funnel" | "campaigns" | "production" | "creators";

const PROD_FILTERS: Array<"All" | ProductionStatus> = [
  "All",
  "Needs Approval",
  "In Edit",
  "Scheduled",
  "Approved",
  "Published",
];

function statusBadge(status: string) {
  switch (status) {
    case "Scaling":
    case "Approved":
    case "Completed":
    case "Published":
      return "bg-emerald-500/15 text-emerald-300 border-emerald-500/30";
    case "Needs Approval":
    case "Optimizing":
      return "bg-[#F2541B]/15 text-[#FF9161] border-[#F2541B]/35";
    case "Active":
    case "Live":
    case "In Edit":
      return "bg-sky-500/15 text-sky-300 border-sky-500/30";
    default:
      return "bg-white/10 text-white/70 border-white/15";
  }
}

export function MediaDashboardApp() {
  const isClient = useIsClient();
  const {
    state,
    addLead,
    updateLead,
    moveLeadStage,
    deleteLead,
    addCampaign,
    toggleCampaignStatus,
    updateCampaignSpend,
    addProduction,
    setProductionStatus,
    addCreatorDeal,
    resetDemoData,
  } = useMediaDashboard();

  const [activeTab, setActiveTab] = useState<AppTab>("overview");
  const [workspace, setWorkspace] = useState<ClientWorkspace>("All Clients");
  const [dateRange, setDateRange] = useState<"7d" | "30d" | "90d">("30d");
  const [globalSearch, setGlobalSearch] = useState("");
  const [prodFilter, setProdFilter] = useState<"All" | ProductionStatus>("All");

  // Creation Modals
  const [campaignModalOpen, setCampaignModalOpen] = useState(false);
  const [productionModalOpen, setProductionModalOpen] = useState(false);
  const [creatorModalOpen, setCreatorModalOpen] = useState(false);

  // New Campaign State
  const [cName, setCName] = useState("");
  const [cChannel, setCChannel] = useState<MediaCampaign["channel"]>("Meta Ads");
  const [cBudget, setCBudget] = useState("250000");

  // New Production State
  const [pTitle, setPTitle] = useState("");
  const [pFormat, setPFormat] = useState("9:16 Reels · 30s");
  const [pShootDate, setPShootDate] = useState("2027-01-08");
  const [pAssignee, setPAssignee] = useState("Sahan K.");

  // New Creator Deal State
  const [crName, setCrName] = useState("");
  const [crHandle, setCrHandle] = useState("");
  const [crPlatform, setCrPlatform] = useState<CreatorDeal["platform"]>("Instagram");
  const [crCode, setCrCode] = useState("");
  const [crFee, setCrFee] = useState("80000");

  const scopedLeads = useMemo(
    () =>
      workspace === "All Clients"
        ? state.leads
        : state.leads.filter((l) => l.workspace === workspace),
    [state.leads, workspace]
  );

  const scopedCampaigns = useMemo(
    () =>
      workspace === "All Clients"
        ? state.campaigns
        : state.campaigns.filter((c) => c.workspace === workspace),
    [state.campaigns, workspace]
  );

  const scopedProductions = useMemo(
    () =>
      workspace === "All Clients"
        ? state.productions
        : state.productions.filter((p) => p.workspace === workspace),
    [state.productions, workspace]
  );

  const scopedCreators = useMemo(
    () =>
      workspace === "All Clients"
        ? state.creatorDeals
        : state.creatorDeals.filter((d) => d.workspace === workspace),
    [state.creatorDeals, workspace]
  );

  const metrics = useMemo(
    () => computeFunnelMetrics(scopedLeads, scopedCampaigns, scopedCreators),
    [scopedLeads, scopedCampaigns, scopedCreators]
  );

  const trendData = useMemo(
    () => metrics.buildTrendSeries(dateRange),
    [metrics, dateRange]
  );

  const pendingApprovals = useMemo(
    () => scopedProductions.filter((p) => p.status === "Needs Approval"),
    [scopedProductions]
  );

  const filteredProductions = useMemo(() => {
    const q = globalSearch.trim().toLowerCase();
    return scopedProductions.filter((p) => {
      if (prodFilter !== "All" && p.status !== prodFilter) return false;
      if (q && !`${p.title} ${p.format} ${p.workspace} ${p.assignee}`.toLowerCase().includes(q)) {
        return false;
      }
      return true;
    });
  }, [scopedProductions, prodFilter, globalSearch]);

  const hotLeads = useMemo(
    () =>
      scopedLeads
        .filter((l) => l.stage !== "won" && l.stage !== "lost")
        .sort((a, b) => b.score - a.score)
        .slice(0, 4),
    [scopedLeads]
  );

  const navItems: Array<{
    id: AppTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: number;
    badgeHot?: boolean;
  }> = [
    { id: "overview", label: "Executive Overview", icon: LayoutDashboard },
    { id: "funnel", label: "Sales Lead Funnel", icon: Filter, badge: metrics.openLeadCount },
    { id: "campaigns", label: "Campaigns & Ads", icon: Megaphone, badge: scopedCampaigns.length },
    {
      id: "production",
      label: "Production & Approvals",
      icon: Clapperboard,
      badge: pendingApprovals.length,
      badgeHot: pendingApprovals.length > 0,
    },
    { id: "creators", label: "Creator ROI", icon: Users, badge: scopedCreators.length },
  ];

  const tabTitles: Record<AppTab, string> = {
    overview: "Executive Overview",
    funnel: "Sales Lead Funnel",
    campaigns: "Campaigns & Ad Spend",
    production: "Production & Approvals",
    creators: "Creator Campaign ROI",
  };

  const handleAddCampaign = (e: React.FormEvent) => {
    e.preventDefault();
    if (!cName.trim()) return;
    const budget = Math.max(10000, Number(cBudget) || 200000);
    addCampaign({
      name: cName.trim(),
      workspace: workspace === "All Clients" ? "Apex EV Motors" : workspace,
      channel: cChannel,
      industry: INDUSTRY_OPTIONS[0],
      status: "Active",
      budgetLkr: budget,
      spendLkr: Math.round(budget * 0.25),
      impressions: 85000,
      clicks: 2900,
      baseLeads: 24,
      baseRevenueLkr: Math.round(budget * 0.95),
    });
    toast.success(`Launched campaign "${cName.trim()}"`);
    setCampaignModalOpen(false);
    setCName("");
  };

  const handleAddProduction = (e: React.FormEvent) => {
    e.preventDefault();
    if (!pTitle.trim()) return;
    addProduction({
      title: pTitle.trim(),
      workspace: workspace === "All Clients" ? "Ceylon Coastal Villas" : workspace,
      format: pFormat,
      shootDate: pShootDate,
      dueDate: pShootDate,
      status: "Scheduled",
      assignee: pAssignee,
      notes: "Added via CreativeX Media OS dashboard.",
    });
    toast.success(`Scheduled "${pTitle.trim()}"`);
    setProductionModalOpen(false);
    setPTitle("");
  };

  const handleAddCreator = (e: React.FormEvent) => {
    e.preventDefault();
    if (!crName.trim() || !crHandle.trim()) return;
    const fee = Math.max(10000, Number(crFee) || 80000);
    addCreatorDeal({
      creatorName: crName.trim(),
      handle: crHandle.startsWith("@") ? crHandle.trim() : `@${crHandle.trim()}`,
      workspace: workspace === "All Clients" ? "Loom & Linen Apparel" : workspace,
      niche: "Lifestyle & Fashion",
      platform: crPlatform,
      views: 92000,
      engagements: 5400,
      promoCode: (crCode || crName.slice(0, 6)).toUpperCase(),
      attributedOrders: 14,
      attributedRevenueLkr: Math.round(fee * 3.4),
      feeLkr: fee,
      status: "Briefed",
    });
    toast.success(`Added creator deal for ${crName.trim()}`);
    setCreatorModalOpen(false);
    setCrName("");
    setCrHandle("");
    setCrCode("");
  };

  const renderSidebarContent = (isMobile = false) => (
    <div className="flex h-full flex-col">
      {/* Brand Header */}
      <div className="flex items-center gap-2.5 border-b border-white/10 px-5 py-4">
        <img
          src="/brand/creativex-logo-light.png"
          alt="CreativeX"
          className="h-6 w-auto object-contain"
        />
        <span className="h-5 w-px bg-white/20" />
        <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#FF9161]">
          <Play className="size-3 fill-[#F2541B] text-[#F2541B]" />
          Media OS
        </span>
      </div>

      {/* Workspace Selector */}
      <div className="border-b border-white/10 p-4">
        <label className="block font-mono text-[9.5px] font-bold tracking-[0.14em] text-white/45 uppercase">
          Client Workspace
        </label>
        <select
          value={workspace}
          onChange={(e) => setWorkspace(e.target.value as ClientWorkspace)}
          aria-label="Select client workspace"
          className="mt-2 h-9 w-full rounded-xl border border-white/15 bg-[#18181D] px-2.5 text-xs font-semibold text-white focus:border-[#F2541B] focus:outline-none"
        >
          {CLIENT_WORKSPACES.map((ws) => (
            <option key={ws} value={ws}>
              {ws}
            </option>
          ))}
        </select>
      </div>

      {/* Navigation */}
      <nav className="flex-1 space-y-1 p-3" aria-label="Dashboard navigation">
        {navItems.map(({ id, label, icon: Icon, badge, badgeHot }) => {
          const active = activeTab === id;
          const btn = (
            <button
              key={id}
              type="button"
              onClick={() => setActiveTab(id)}
              className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-[13px] font-semibold transition-all ${
                active
                  ? "bg-[#F2541B] text-white shadow-[0_8px_18px_-10px_rgba(242,84,27,0.8)]"
                  : "text-white/70 hover:bg-white/[0.06] hover:text-white"
              }`}
            >
              <span className="inline-flex items-center gap-2.5 truncate">
                <Icon className="size-4 shrink-0" />
                <span className="truncate">{label}</span>
              </span>
              {typeof badge === "number" && (
                <span
                  className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold ${
                    active
                      ? "bg-white/20 text-white"
                      : badgeHot
                        ? "bg-[#F2541B] text-white"
                        : "bg-white/10 text-white/65"
                  }`}
                >
                  {badge}
                </span>
              )}
            </button>
          );
          return isMobile ? (
            <SheetClose asChild key={id}>
              {btn}
            </SheetClose>
          ) : (
            btn
          );
        })}
      </nav>

      {/* Bottom Utility Links */}
      <div className="space-y-1 border-t border-white/10 p-3 text-xs">
        <Link
          href="/media-network"
          className="flex items-center gap-2 rounded-xl px-3 py-2 font-semibold !text-white/70 hover:bg-white/[0.06] hover:!text-white"
        >
          <ArrowLeft className="size-3.5" />
          <span>Back to Media Network</span>
        </Link>
        <Link
          href="/lab"
          className="flex items-center gap-2 rounded-xl px-3 py-2 font-medium !text-white/55 hover:bg-white/[0.06] hover:!text-white"
        >
          <Sparkles className="size-3.5" />
          <span>CreativeX Lab</span>
        </Link>
        <button
          type="button"
          onClick={() => {
            resetDemoData();
            toast.success("Demo dataset restored");
          }}
          className="flex w-full cursor-pointer items-center gap-2 rounded-xl px-3 py-2 text-left font-medium text-white/50 hover:bg-white/[0.06] hover:text-amber-300"
        >
          <RotateCcw className="size-3.5" />
          <span>Reset Demo Data</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen bg-[#0A0A0D] text-white">
      {/* Desktop Sticky Sidebar */}
      <aside className="sticky top-0 hidden h-screen w-[256px] shrink-0 border-r border-white/10 bg-[#0E0E12] lg:block">
        {renderSidebarContent(false)}
      </aside>

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Utility Bar */}
        <header className="sticky top-0 z-30 flex flex-wrap items-center justify-between gap-3 border-b border-white/10 bg-[#0A0A0D]/90 px-4 py-3 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <Sheet>
              <SheetTrigger asChild>
                <button
                  type="button"
                  aria-label="Open dashboard menu"
                  className="inline-flex size-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 text-white hover:bg-white/10 lg:hidden"
                >
                  <Menu className="size-4" />
                </button>
              </SheetTrigger>
              <SheetContent
                side="left"
                className="w-[270px] border-r border-white/10 bg-[#0E0E12] p-0 text-white"
              >
                <SheetHeader className="sr-only">
                  <SheetTitle>Media OS Navigation</SheetTitle>
                  <SheetDescription>Switch workspace and dashboard tabs</SheetDescription>
                </SheetHeader>
                {renderSidebarContent(true)}
              </SheetContent>
            </Sheet>

            <div>
              <div className="flex items-center gap-2">
                <span className="size-2 rounded-full bg-emerald-400" />
                <span className="font-mono text-[10px] font-semibold tracking-[0.14em] text-white/50 uppercase">
                  {workspace} · Local-First Live State
                </span>
              </div>
              <h1 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                {tabTitles[activeTab]}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative hidden sm:block">
              <Search className="pointer-events-none absolute top-1/2 left-3 size-3.5 -translate-y-1/2 text-white/40" />
              <input
                type="text"
                value={globalSearch}
                onChange={(e) => setGlobalSearch(e.target.value)}
                placeholder="Search leads, campaigns..."
                className="h-9 w-48 rounded-xl border border-white/10 bg-[#141418] pr-3 pl-8 text-xs text-white placeholder:text-white/40 focus:border-[#F2541B] focus:outline-none"
              />
            </div>

            <div className="inline-flex rounded-xl border border-white/10 bg-[#141418] p-0.5 text-[11px] font-bold">
              {(["7d", "30d", "90d"] as const).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setDateRange(r)}
                  className={`cursor-pointer rounded-lg px-2.5 py-1 uppercase transition-colors ${
                    dateRange === r
                      ? "bg-white text-[#121211]"
                      : "text-white/60 hover:text-white"
                  }`}
                >
                  {r}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                exportLeadsCsv(scopedLeads);
                toast.success(`Exported ${scopedLeads.length} leads to CSV`);
              }}
              className="hidden h-9 cursor-pointer items-center gap-1.5 rounded-xl border border-white/15 bg-white/[0.04] px-3 text-xs font-semibold text-white/85 hover:border-white/30 sm:inline-flex"
            >
              <Download className="size-3.5" />
              <span>CSV</span>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab("funnel")}
              className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#F2541B] px-3.5 text-xs font-bold text-white hover:bg-[#D84310]"
            >
              <Plus className="size-3.5" />
              <span>Lead Funnel</span>
            </button>
          </div>
        </header>

        {/* Scrollable Workspace Content */}
        <main className="flex-1 p-4 sm:p-6 lg:p-7">
          {/* ─── TAB 1: EXECUTIVE OVERVIEW ─── */}
          {activeTab === "overview" && (
            <div className="space-y-6">
              {/* 6 Live KPI Tiles */}
              <div className="grid grid-cols-2 gap-3.5 md:grid-cols-3 xl:grid-cols-6">
                {[
                  { label: "Pipeline Value", value: formatCompactLkr(metrics.totalPipelineLkr), sub: `${metrics.openLeadCount} active deals` },
                  { label: "Closed Won Rev", value: formatCompactLkr(metrics.wonRevenueLkr), sub: "Deals + campaigns" },
                  { label: "Blended ROAS", value: `${metrics.blendedRoas.toFixed(1)}×`, sub: `${formatCompactLkr(metrics.totalAdSpendLkr)} spend` },
                  { label: "Qualified Leads", value: String(metrics.qualifiedLeadCount), sub: `${metrics.totalCampaignLeads} paid leads` },
                  { label: "Avg. Cost / Lead", value: formatCompactLkr(metrics.avgCplLkr), sub: "Across active ads" },
                  { label: "Funnel Win Rate", value: `${metrics.winRate}%`, sub: `${metrics.stageCounts.won} closed won` },
                ].map((kpi) => (
                  <div
                    key={kpi.label}
                    className="rounded-2xl border border-white/10 bg-[#121216] p-4 transition-colors hover:border-[#F2541B]/40"
                  >
                    <p className="text-[11px] font-medium text-white/55">{kpi.label}</p>
                    <p className="mt-1.5 text-xl font-extrabold tracking-tight text-white">
                      {kpi.value}
                    </p>
                    <p className="mt-1 text-[10.5px] font-semibold text-[#FF9161]">
                      {kpi.sub}
                    </p>
                  </div>
                ))}
              </div>

              {/* Row 2: Area Chart + Sales Funnel Snapshot */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                <div className="rounded-2xl border border-white/10 bg-[#121216] p-5 xl:col-span-7">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-extrabold text-white">
                        Revenue &amp; Lead Velocity
                      </h2>
                      <p className="text-xs text-white/55">
                        Dynamic trajectory scaled to active pipeline ({dateRange.toUpperCase()})
                      </p>
                    </div>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#F2541B]/15 px-2.5 py-1 font-mono text-[10.5px] font-bold text-[#FF9161]">
                      <TrendingUp className="size-3" />
                      {formatCompactNumber(metrics.totalReach)} Reach
                    </span>
                  </div>

                  <div className="mt-4 h-[260px] w-full">
                    {isClient ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={trendData} margin={{ top: 10, right: 12, left: 0, bottom: 0 }}>
                          <defs>
                            <linearGradient id="cxDashRevGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#F2541B" stopOpacity={0.45} />
                              <stop offset="95%" stopColor="#F2541B" stopOpacity={0.0} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                          <XAxis
                            dataKey="period"
                            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tickFormatter={(v) => `${(Number(v) / 1_000_000).toFixed(1)}M`}
                            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                            axisLine={false}
                            tickLine={false}
                            width={46}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1A1A20",
                              border: "1px solid rgba(255,255,255,0.15)",
                              borderRadius: "12px",
                              fontSize: "12px",
                              color: "#fff",
                            }}
                            formatter={(val) => [
                              formatCompactLkr(Number(val)),
                              "Revenue",
                            ]}
                          />
                          <Area
                            type="monotone"
                            dataKey="revenue"
                            stroke="#F2541B"
                            strokeWidth={2.75}
                            fillOpacity={1}
                            fill="url(#cxDashRevGrad)"
                          />
                        </AreaChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex h-full items-center justify-center rounded-xl bg-white/[0.03] text-xs text-white/40">
                        Loading live telemetry...
                      </div>
                    )}
                  </div>
                </div>

                {/* Live Funnel Snapshot */}
                <div className="flex flex-col rounded-2xl border border-white/10 bg-[#121216] p-5 xl:col-span-5">
                  <div className="flex items-center justify-between gap-2">
                    <div>
                      <h2 className="text-sm font-extrabold text-white">
                        Sales Lead Funnel
                      </h2>
                      <p className="text-xs text-white/55">Live stage conversion</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setActiveTab("funnel")}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-bold text-[#FF9161] hover:text-white"
                    >
                      <span>Open Board</span>
                      <ArrowRight className="size-3.5" />
                    </button>
                  </div>

                  <div className="mt-5 flex-1 space-y-3.5">
                    {ACTIVE_FUNNEL_ORDER.map((stageId) => {
                      const meta = FUNNEL_STAGES.find((f) => f.id === stageId)!;
                      const count = metrics.stageCounts[stageId];
                      const val = metrics.stageValues[stageId];
                      const conv = metrics.stageConversionRates[stageId];
                      const maxVal = Math.max(1, metrics.reached.new);
                      const width = Math.max(12, Math.round((metrics.reached[stageId] / maxVal) * 100));
                      return (
                        <div key={stageId}>
                          <div className="mb-1.5 flex items-center justify-between text-xs">
                            <span className="inline-flex items-center gap-2 font-semibold text-white/90">
                              <span className={`size-2 rounded-full ${meta.dotClass}`} />
                              {meta.label}
                              <span className="font-mono text-[10.5px] text-white/50">
                                ({count})
                              </span>
                            </span>
                            <span className="font-mono text-[11px] font-bold text-white/80">
                              {formatCompactLkr(val)} ·{" "}
                              <span className="text-[#FF9161]">{conv}%</span>
                            </span>
                          </div>
                          <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.06]">
                            <div
                              className="h-full rounded-full transition-all duration-300"
                              style={{ width: `${width}%`, backgroundColor: meta.color }}
                            />
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Row 3: Channel Attribution Chart + Action Feed */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-12">
                <div className="rounded-2xl border border-white/10 bg-[#121216] p-5 xl:col-span-7">
                  <h2 className="text-sm font-extrabold text-white">
                    Channel Attribution (Spend vs Revenue)
                  </h2>
                  <p className="text-xs text-white/55">
                    Values in LKR Millions across paid media &amp; creators
                  </p>
                  <div className="mt-4 h-[250px] w-full">
                    {isClient ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={metrics.channelBreakdown} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
                          <CartesianGrid stroke="rgba(255,255,255,0.06)" vertical={false} />
                          <XAxis
                            dataKey="channel"
                            tick={{ fill: "rgba(255,255,255,0.55)", fontSize: 10.5 }}
                            axisLine={false}
                            tickLine={false}
                          />
                          <YAxis
                            tickFormatter={(v) => `${v}M`}
                            tick={{ fill: "rgba(255,255,255,0.5)", fontSize: 11 }}
                            axisLine={false}
                            tickLine={false}
                            width={42}
                          />
                          <Tooltip
                            contentStyle={{
                              backgroundColor: "#1A1A20",
                              border: "1px solid rgba(255,255,255,0.15)",
                              borderRadius: "12px",
                              fontSize: "12px",
                              color: "#fff",
                            }}
                          />
                          <Legend wrapperStyle={{ fontSize: "11px" }} />
                          <Bar dataKey="spendM" name="Ad Spend (M)" fill="#52525B" radius={[6, 6, 0, 0]} />
                          <Bar dataKey="revenueM" name="Revenue (M)" fill="#F2541B" radius={[6, 6, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    ) : (
                      <div className="flex h-full items-center justify-center rounded-xl bg-white/[0.03] text-xs text-white/40">
                        Loading chart...
                      </div>
                    )}
                  </div>
                </div>

                {/* Hot Leads + Pending Approvals Feed */}
                <div className="rounded-2xl border border-white/10 bg-[#121216] p-5 xl:col-span-5">
                  <h2 className="text-sm font-extrabold text-white">
                    Priority Actions
                  </h2>
                  <p className="text-xs text-white/55">
                    Pending deliverable approvals &amp; top-scoring leads
                  </p>

                  <div className="mt-4 space-y-2.5">
                    {pendingApprovals.map((item) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between gap-3 rounded-xl border border-[#F2541B]/30 bg-[#F2541B]/[0.07] p-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-white">{item.title}</p>
                          <p className="truncate text-[11px] text-[#FF9161]">
                            Needs Approval · {item.workspace}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setProductionStatus(item.id, "Approved");
                            toast.success(`Approved "${item.title}"`);
                          }}
                          className="shrink-0 cursor-pointer rounded-lg bg-[#F2541B] px-3 py-1.5 text-[11px] font-bold text-white hover:bg-[#D84310]"
                        >
                          Approve
                        </button>
                      </div>
                    ))}

                    {hotLeads.map((lead) => {
                      const next = nextStageOf(lead.stage);
                      return (
                        <div
                          key={lead.id}
                          className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/[0.03] p-3"
                        >
                          <div className="min-w-0">
                            <p className="truncate text-xs font-bold text-white">
                              {lead.name}{" "}
                              <span className="font-mono text-[10px] text-[#FF9161]">
                                · {lead.score}
                              </span>
                            </p>
                            <p className="truncate text-[11px] text-white/55">
                              {lead.company} · {formatCompactLkr(lead.dealValueLkr)}
                            </p>
                          </div>
                          {next && (
                            <button
                              type="button"
                              onClick={() => {
                                moveLeadStage(lead.id, next);
                                toast.success(`Advanced ${lead.name} to ${next}`);
                              }}
                              className="shrink-0 cursor-pointer rounded-lg border border-white/15 px-2.5 py-1.5 text-[10.5px] font-bold text-white/85 hover:border-[#F2541B] hover:bg-[#F2541B] hover:text-white"
                            >
                              Advance →
                            </button>
                          )}
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* ─── TAB 2: SALES LEAD FUNNEL ─── */}
          {activeTab === "funnel" && (
            <LeadFunnelBoard
              leads={scopedLeads}
              campaigns={scopedCampaigns}
              workspaceFilter={workspace}
              globalSearch={globalSearch}
              onAddLead={addLead}
              onUpdateLead={updateLead}
              onMoveStage={moveLeadStage}
              onDeleteLead={deleteLead}
            />
          )}

          {/* ─── TAB 3: CAMPAIGNS & ADS ─── */}
          {activeTab === "campaigns" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-extrabold text-white">
                    Paid Media Campaigns ({scopedCampaigns.length})
                  </h2>
                  <p className="text-xs text-white/55">
                    Click any status pill to cycle Scaling / Active / Optimizing / Paused.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setCampaignModalOpen(true)}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#F2541B] px-4 text-xs font-bold text-white hover:bg-[#D84310]"
                >
                  <Plus className="size-3.5" />
                  <span>New Campaign</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#121216]">
                <table className="w-full min-w-[820px] text-left text-xs">
                  <thead className="border-b border-white/10 bg-white/[0.03] font-mono text-[10px] tracking-wider text-white/55 uppercase">
                    <tr>
                      <th className="px-4 py-3">Campaign</th>
                      <th className="px-4 py-3">Channel</th>
                      <th className="px-4 py-3">Status</th>
                      <th className="px-4 py-3">Budget Pacing</th>
                      <th className="px-4 py-3">CTR</th>
                      <th className="px-4 py-3">Leads</th>
                      <th className="px-4 py-3">CPL</th>
                      <th className="px-4 py-3 text-right">ROAS</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07]">
                    {scopedCampaigns.map((cmp) => {
                      const pct = Math.min(100, Math.round((cmp.spendLkr / Math.max(1, cmp.budgetLkr)) * 100));
                      const ctr = cmp.impressions > 0 ? ((cmp.clicks / cmp.impressions) * 100).toFixed(2) : "0.00";
                      const cpl = cmp.baseLeads > 0 ? Math.round(cmp.spendLkr / cmp.baseLeads) : 0;
                      const roas = cmp.spendLkr > 0 ? (cmp.baseRevenueLkr / cmp.spendLkr).toFixed(1) : "0.0";
                      return (
                        <tr key={cmp.id} className="hover:bg-white/[0.03]">
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-white">{cmp.name}</p>
                            <p className="text-[11px] text-white/50">{cmp.workspace}</p>
                          </td>
                          <td className="px-4 py-3.5 text-white/80">{cmp.channel}</td>
                          <td className="px-4 py-3.5">
                            <button
                              type="button"
                              onClick={() => {
                                toggleCampaignStatus(cmp.id);
                                toast.success(`Updated status for ${cmp.name}`);
                              }}
                              className={`cursor-pointer rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold ${statusBadge(cmp.status)}`}
                            >
                              {cmp.status}
                            </button>
                          </td>
                          <td className="px-4 py-3.5">
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                step={10000}
                                value={cmp.spendLkr}
                                onChange={(e) =>
                                  updateCampaignSpend(cmp.id, Number(e.target.value) || 0)
                                }
                                aria-label={`Spend for ${cmp.name}`}
                                className="h-7 w-24 rounded-lg border border-white/10 bg-[#18181D] px-2 font-mono text-[11px] text-white focus:border-[#F2541B] focus:outline-none"
                              />
                              <span className="text-[10.5px] text-white/45">/ {formatCompactLkr(cmp.budgetLkr)}</span>
                            </div>
                            <div className="mt-1.5 h-1.5 w-36 overflow-hidden rounded-full bg-white/10">
                              <div className="h-full rounded-full bg-[#F2541B]" style={{ width: `${pct}%` }} />
                            </div>
                          </td>
                          <td className="px-4 py-3.5 font-mono text-white/80">{ctr}%</td>
                          <td className="px-4 py-3.5 font-mono font-bold text-white">{cmp.baseLeads}</td>
                          <td className="px-4 py-3.5 font-mono text-white/75">{formatCompactLkr(cpl)}</td>
                          <td className="px-4 py-3.5 text-right font-mono font-extrabold text-[#FF9161]">
                            {roas}×
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* ─── TAB 4: PRODUCTION & APPROVALS ─── */}
          {activeTab === "production" && (
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  {PROD_FILTERS.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => setProdFilter(st)}
                      className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-bold transition-colors ${
                        prodFilter === st
                          ? "border-[#F2541B] bg-[#F2541B] text-white"
                          : "border-white/10 bg-[#121216] text-white/65 hover:text-white"
                      }`}
                    >
                      {st}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  onClick={() => setProductionModalOpen(true)}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#F2541B] px-4 text-xs font-bold text-white hover:bg-[#D84310]"
                >
                  <Plus className="size-3.5" />
                  <span>Add Deliverable</span>
                </button>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {filteredProductions.map((item) => (
                  <article
                    key={item.id}
                    className="flex flex-col rounded-2xl border border-white/10 bg-[#121216] p-5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-[10.5px] font-bold ${statusBadge(item.status)}`}
                      >
                        {item.status}
                      </span>
                      <span className="font-mono text-[10.5px] text-white/45">
                        Due {item.dueDate}
                      </span>
                    </div>
                    <h3 className="mt-3 text-[15px] font-extrabold text-white">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-xs text-white/55">
                      {item.workspace} · {item.format}
                    </p>
                    <p className="mt-2.5 text-xs leading-relaxed text-white/70">
                      {item.notes}
                    </p>
                    <p className="mt-3 text-[11px] text-white/45">
                      Assigned: <span className="text-white/75">{item.assignee}</span>
                    </p>

                    <div className="mt-auto flex flex-wrap gap-2 pt-4">
                      {item.status === "Needs Approval" ? (
                        <>
                          <button
                            type="button"
                            onClick={() => {
                              setProductionStatus(item.id, "Approved");
                              toast.success(`Approved "${item.title}"`);
                            }}
                            className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-emerald-600 py-2 text-xs font-bold text-white hover:bg-emerald-500"
                          >
                            <CheckCircle2 className="size-3.5" />
                            <span>Approve</span>
                          </button>
                          <button
                            type="button"
                            onClick={() => {
                              setProductionStatus(item.id, "In Edit");
                              toast.success(`Sent "${item.title}" back for revision`);
                            }}
                            className="flex-1 cursor-pointer rounded-xl border border-white/15 py-2 text-xs font-semibold text-white/80 hover:border-[#F2541B]"
                          >
                            Request Revision
                          </button>
                        </>
                      ) : item.status === "Approved" ? (
                        <button
                          type="button"
                          onClick={() => {
                            setProductionStatus(item.id, "Published");
                            toast.success(`Marked "${item.title}" published`);
                          }}
                          className="w-full cursor-pointer rounded-xl bg-[#F2541B] py-2 text-xs font-bold text-white hover:bg-[#D84310]"
                        >
                          Mark Published
                        </button>
                      ) : item.status !== "Published" ? (
                        <button
                          type="button"
                          onClick={() => {
                            setProductionStatus(item.id, "Needs Approval");
                            toast.success(`Sent "${item.title}" for approval`);
                          }}
                          className="w-full cursor-pointer rounded-xl border border-white/15 py-2 text-xs font-semibold text-white/85 hover:border-[#F2541B]"
                        >
                          Submit for Approval
                        </button>
                      ) : null}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}

          {/* ─── TAB 5: CREATOR ROI ─── */}
          {activeTab === "creators" && (
            <div className="space-y-6">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-4">
                  <div className="rounded-xl border border-white/10 bg-[#121216] px-4 py-2.5">
                    <p className="text-[10.5px] text-white/50">Creator Revenue</p>
                    <p className="font-mono text-base font-extrabold text-[#FF9161]">
                      {formatCompactLkr(metrics.creatorRevenueLkr)}
                    </p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-[#121216] px-4 py-2.5">
                    <p className="text-[10.5px] text-white/50">Blended Creator ROI</p>
                    <p className="font-mono text-base font-extrabold text-emerald-400">
                      {metrics.creatorRoi.toFixed(1)}×
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setCreatorModalOpen(true)}
                  className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-[#F2541B] px-4 text-xs font-bold text-white hover:bg-[#D84310]"
                >
                  <Plus className="size-3.5" />
                  <span>Add Creator Deal</span>
                </button>
              </div>

              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#121216]">
                <table className="w-full min-w-[780px] text-left text-xs">
                  <thead className="border-b border-white/10 bg-white/[0.03] font-mono text-[10px] tracking-wider text-white/55 uppercase">
                    <tr>
                      <th className="px-4 py-3">Creator</th>
                      <th className="px-4 py-3">Platform</th>
                      <th className="px-4 py-3">Views</th>
                      <th className="px-4 py-3">Promo Code</th>
                      <th className="px-4 py-3">Orders</th>
                      <th className="px-4 py-3">Fee</th>
                      <th className="px-4 py-3">Revenue</th>
                      <th className="px-4 py-3 text-right">ROI</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/[0.07]">
                    {scopedCreators.map((d) => {
                      const roi = d.feeLkr > 0 ? (d.attributedRevenueLkr / d.feeLkr).toFixed(1) : "0.0";
                      return (
                        <tr key={d.id} className="hover:bg-white/[0.03]">
                          <td className="px-4 py-3.5">
                            <p className="font-bold text-white">{d.creatorName}</p>
                            <p className="text-[11px] text-white/50">
                              {d.handle} · {d.workspace}
                            </p>
                          </td>
                          <td className="px-4 py-3.5 text-white/80">{d.platform}</td>
                          <td className="px-4 py-3.5 font-mono text-white">
                            {formatCompactNumber(d.views)}
                          </td>
                          <td className="px-4 py-3.5">
                            <span className="rounded bg-white/10 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
                              {d.promoCode}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 font-mono text-white">{d.attributedOrders}</td>
                          <td className="px-4 py-3.5 font-mono text-white/70">
                            {formatCompactLkr(d.feeLkr)}
                          </td>
                          <td className="px-4 py-3.5 font-mono font-bold text-[#FF9161]">
                            {formatCompactLkr(d.attributedRevenueLkr)}
                          </td>
                          <td className="px-4 py-3.5 text-right font-mono font-extrabold text-emerald-400">
                            {roi}×
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* ─── MODALS FOR NEW CAMPAIGN / DELIVERABLE / CREATOR ─── */}
      {campaignModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setCampaignModalOpen(false)}
        >
          <div
            className="relative w-full max-w-[440px] rounded-3xl border border-white/15 bg-[#141418] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCampaignModalOpen(false)}
              className="absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10"
            >
              <X className="size-4" />
            </button>
            <h3 className="text-lg font-extrabold">Launch New Campaign</h3>
            <form onSubmit={handleAddCampaign} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-white/75">Campaign Name *</label>
                <input
                  required
                  value={cName}
                  onChange={(e) => setCName(e.target.value)}
                  placeholder="e.g. Q1 Luxury Villa Lead Funnel"
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-white/75">Channel</label>
                  <select
                    value={cChannel}
                    onChange={(e) => setCChannel(e.target.value as MediaCampaign["channel"])}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  >
                    <option>Meta Ads</option>
                    <option>Google Ads</option>
                    <option>TikTok Ads</option>
                    <option>YouTube Ads</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Budget (LKR)</label>
                  <input
                    type="number"
                    min={10000}
                    step={10000}
                    value={cBudget}
                    onChange={(e) => setCBudget(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 font-mono text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="h-11 w-full cursor-pointer rounded-xl bg-[#F2541B] text-sm font-bold text-white hover:bg-[#D84310]"
              >
                Create Campaign
              </button>
            </form>
          </div>
        </div>
      )}

      {productionModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setProductionModalOpen(false)}
        >
          <div
            className="relative w-full max-w-[440px] rounded-3xl border border-white/15 bg-[#141418] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setProductionModalOpen(false)}
              className="absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10"
            >
              <X className="size-4" />
            </button>
            <h3 className="text-lg font-extrabold">Schedule Production Deliverable</h3>
            <form onSubmit={handleAddProduction} className="mt-4 space-y-3.5 text-xs">
              <div>
                <label className="block font-semibold text-white/75">Deliverable Title *</label>
                <input
                  required
                  value={pTitle}
                  onChange={(e) => setPTitle(e.target.value)}
                  placeholder="e.g. Showroom Drone Teaser"
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-white/75">Format</label>
                  <input
                    value={pFormat}
                    onChange={(e) => setPFormat(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Shoot / Due Date</label>
                  <input
                    type="date"
                    value={pShootDate}
                    onChange={(e) => setPShootDate(e.target.value)}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-white/75">Assigned Editor / Crew</label>
                <input
                  value={pAssignee}
                  onChange={(e) => setPAssignee(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-11 w-full cursor-pointer rounded-xl bg-[#F2541B] text-sm font-bold text-white hover:bg-[#D84310]"
              >
                Add Deliverable
              </button>
            </form>
          </div>
        </div>
      )}

      {creatorModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={() => setCreatorModalOpen(false)}
        >
          <div
            className="relative w-full max-w-[440px] rounded-3xl border border-white/15 bg-[#141418] p-6 text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCreatorModalOpen(false)}
              className="absolute top-4 right-4 inline-flex size-8 cursor-pointer items-center justify-center rounded-full bg-white/10"
            >
              <X className="size-4" />
            </button>
            <h3 className="text-lg font-extrabold">Add Creator Collaboration</h3>
            <form onSubmit={handleAddCreator} className="mt-4 space-y-3.5 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-white/75">Creator Name *</label>
                  <input
                    required
                    value={crName}
                    onChange={(e) => setCrName(e.target.value)}
                    placeholder="e.g. Shehani Silva"
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Handle *</label>
                  <input
                    required
                    value={crHandle}
                    onChange={(e) => setCrHandle(e.target.value)}
                    placeholder="@shehanilk"
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Platform</label>
                  <select
                    value={crPlatform}
                    onChange={(e) => setCrPlatform(e.target.value as CreatorDeal["platform"])}
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 text-sm text-white focus:border-[#F2541B] focus:outline-none"
                  >
                    <option>Instagram</option>
                    <option>TikTok</option>
                    <option>YouTube</option>
                  </select>
                </div>
                <div>
                  <label className="block font-semibold text-white/75">Promo Code</label>
                  <input
                    value={crCode}
                    onChange={(e) => setCrCode(e.target.value)}
                    placeholder="SHEHANI10"
                    className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 font-mono text-sm uppercase text-white focus:border-[#F2541B] focus:outline-none"
                  />
                </div>
              </div>
              <div>
                <label className="block font-semibold text-white/75">Creator Fee (LKR)</label>
                <input
                  type="number"
                  min={10000}
                  step={5000}
                  value={crFee}
                  onChange={(e) => setCrFee(e.target.value)}
                  className="mt-1 h-10 w-full rounded-xl border border-white/15 bg-[#1C1C22] px-3 font-mono text-sm text-white focus:border-[#F2541B] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="h-11 w-full cursor-pointer rounded-xl bg-[#F2541B] text-sm font-bold text-white hover:bg-[#D84310]"
              >
                Add Creator Deal
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
