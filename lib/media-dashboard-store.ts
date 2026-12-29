"use client";

import { useSyncExternalStore } from "react";

export type LeadStage =
  | "new"
  | "contacted"
  | "qualified"
  | "proposal"
  | "won"
  | "lost";

export type LeadSource =
  | "Meta Ads"
  | "Google Ads"
  | "TikTok Ads"
  | "Influencer Code"
  | "WhatsApp Direct"
  | "Website Quote";

export type ClientWorkspace =
  | "All Clients"
  | "Ceylon Coastal Villas"
  | "Apex EV Motors"
  | "Loom & Linen Apparel"
  | "Skyline Developers";

export interface MediaLead {
  id: string;
  name: string;
  company: string;
  workspace: Exclude<ClientWorkspace, "All Clients">;
  phone: string;
  email: string;
  industry: string;
  source: LeadSource;
  campaignId?: string;
  stage: LeadStage;
  dealValueLkr: number;
  score: number;
  assignedTo: string;
  nextAction: string;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaCampaign {
  id: string;
  name: string;
  workspace: Exclude<ClientWorkspace, "All Clients">;
  channel: "Meta Ads" | "Google Ads" | "TikTok Ads" | "YouTube Ads";
  industry: string;
  status: "Scaling" | "Active" | "Optimizing" | "Paused";
  budgetLkr: number;
  spendLkr: number;
  impressions: number;
  clicks: number;
  baseLeads: number;
  baseRevenueLkr: number;
}

export type ProductionStatus =
  | "Scheduled"
  | "In Edit"
  | "Needs Approval"
  | "Approved"
  | "Published";

export interface ProductionItem {
  id: string;
  title: string;
  workspace: Exclude<ClientWorkspace, "All Clients">;
  format: string;
  shootDate: string;
  dueDate: string;
  status: ProductionStatus;
  assignee: string;
  notes: string;
}

export interface CreatorDeal {
  id: string;
  creatorName: string;
  handle: string;
  workspace: Exclude<ClientWorkspace, "All Clients">;
  niche: string;
  platform: "Instagram" | "TikTok" | "YouTube";
  views: number;
  engagements: number;
  promoCode: string;
  attributedOrders: number;
  attributedRevenueLkr: number;
  feeLkr: number;
  status: "Briefed" | "Live" | "Completed";
}

export interface MediaDashboardState {
  leads: MediaLead[];
  campaigns: MediaCampaign[];
  productions: ProductionItem[];
  creatorDeals: CreatorDeal[];
}

export const CLIENT_WORKSPACES: ClientWorkspace[] = [
  "All Clients",
  "Ceylon Coastal Villas",
  "Apex EV Motors",
  "Loom & Linen Apparel",
  "Skyline Developers",
];

export const LEAD_SOURCES: LeadSource[] = [
  "Meta Ads",
  "Google Ads",
  "TikTok Ads",
  "Influencer Code",
  "WhatsApp Direct",
  "Website Quote",
];

export const INDUSTRY_OPTIONS = [
  "Automotive",
  "Fashion & Clothing",
  "Real Estate & Land",
  "Construction",
  "Hotels & Hospitality",
  "Interior & Exterior",
] as const;

export const FUNNEL_STAGES: Array<{
  id: LeadStage;
  label: string;
  shortLabel: string;
  color: string;
  badgeClass: string;
  dotClass: string;
}> = [
  {
    id: "new",
    label: "New Inquiry",
    shortLabel: "New",
    color: "#38BDF8",
    badgeClass: "bg-sky-500/15 text-sky-300 border-sky-500/30",
    dotClass: "bg-sky-400",
  },
  {
    id: "contacted",
    label: "Contacted",
    shortLabel: "Contacted",
    color: "#A78BFA",
    badgeClass: "bg-violet-500/15 text-violet-300 border-violet-500/30",
    dotClass: "bg-violet-400",
  },
  {
    id: "qualified",
    label: "Qualified",
    shortLabel: "Qualified",
    color: "#FBBF24",
    badgeClass: "bg-amber-500/15 text-amber-300 border-amber-500/30",
    dotClass: "bg-amber-400",
  },
  {
    id: "proposal",
    label: "Proposal Sent",
    shortLabel: "Proposal",
    color: "#F2541B",
    badgeClass: "bg-[#F2541B]/15 text-[#FF9161] border-[#F2541B]/35",
    dotClass: "bg-[#F2541B]",
  },
  {
    id: "won",
    label: "Closed Won",
    shortLabel: "Won",
    color: "#22C55E",
    badgeClass: "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
    dotClass: "bg-emerald-400",
  },
  {
    id: "lost",
    label: "Lost / Nurture",
    shortLabel: "Lost",
    color: "#71717A",
    badgeClass: "bg-zinc-500/15 text-zinc-300 border-zinc-500/30",
    dotClass: "bg-zinc-400",
  },
];

export const ACTIVE_FUNNEL_ORDER: LeadStage[] = [
  "new",
  "contacted",
  "qualified",
  "proposal",
  "won",
];

export function nextStageOf(stage: LeadStage): LeadStage | null {
  const idx = ACTIVE_FUNNEL_ORDER.indexOf(stage);
  if (idx === -1 || idx >= ACTIVE_FUNNEL_ORDER.length - 1) return null;
  return ACTIVE_FUNNEL_ORDER[idx + 1];
}

export function prevStageOf(stage: LeadStage): LeadStage | null {
  const idx = ACTIVE_FUNNEL_ORDER.indexOf(stage);
  if (idx <= 0) return null;
  return ACTIVE_FUNNEL_ORDER[idx - 1];
}

const STORAGE_KEY = "cx_media_dashboard_v1";

export const INITIAL_DASHBOARD_STATE: MediaDashboardState = {
  leads: [
    {
      id: "lead-101",
      name: "Dinesh Jayawardena",
      company: "Ceylon Drive Imports",
      workspace: "Apex EV Motors",
      phone: "+94771234561",
      email: "dinesh@ceylondrive.lk",
      industry: "Automotive",
      source: "Meta Ads",
      campaignId: "cmp-1",
      stage: "new",
      dealValueLkr: 280000,
      score: 88,
      assignedTo: "Kavindi P.",
      nextAction: "Send EV reel package brief",
      notes: "Asked about a 2-day showroom shoot plus 3-month Meta lead funnel.",
      createdAt: "2026-12-27T09:15:00Z",
      updatedAt: "2026-12-28T10:30:00Z",
    },
    {
      id: "lead-102",
      name: "Tharushi Fernando",
      company: "Velvet & Reed Colombo",
      workspace: "Loom & Linen Apparel",
      phone: "+94774561290",
      email: "tharushi@velvetreed.lk",
      industry: "Fashion & Clothing",
      source: "TikTok Ads",
      campaignId: "cmp-4",
      stage: "new",
      dealValueLkr: 145000,
      score: 72,
      assignedTo: "Nisal R.",
      nextAction: "Call to confirm drop date",
      notes: "Interested in seasonal lookbook photography and creator seeding.",
      createdAt: "2026-12-28T11:20:00Z",
      updatedAt: "2026-12-28T11:20:00Z",
    },
    {
      id: "lead-103",
      name: "Nuwan Wijesinghe",
      company: "Galle Heritage Residences",
      workspace: "Ceylon Coastal Villas",
      phone: "+94769874412",
      email: "nuwan@galleheritage.lk",
      industry: "Real Estate & Land",
      source: "Google Ads",
      campaignId: "cmp-2",
      stage: "new",
      dealValueLkr: 640000,
      score: 91,
      assignedTo: "Kavindi P.",
      nextAction: "Schedule drone site survey",
      notes: "Launching 12 beachfront villas targeting UK & Australian diaspora buyers.",
      createdAt: "2026-12-29T04:40:00Z",
      updatedAt: "2026-12-29T04:40:00Z",
    },
    {
      id: "lead-104",
      name: "Shehan De Silva",
      company: "Metro Build Lanka",
      workspace: "Skyline Developers",
      phone: "+94712349901",
      email: "shehan@metrobuild.lk",
      industry: "Construction",
      source: "WhatsApp Direct",
      stage: "contacted",
      dealValueLkr: 420000,
      score: 76,
      assignedTo: "Ravin M.",
      nextAction: "Share 12-month time-lapse sample",
      notes: "Commercial tower in Nawala starting excavation in January.",
      createdAt: "2026-12-23T08:10:00Z",
      updatedAt: "2026-12-26T14:00:00Z",
    },
    {
      id: "lead-105",
      name: "Amaya Perera",
      company: "Aurelia Interiors",
      workspace: "Skyline Developers",
      phone: "+94778890123",
      email: "amaya@aureliainteriors.lk",
      industry: "Interior & Exterior",
      source: "Influencer Code",
      campaignId: "cmp-5",
      stage: "contacted",
      dealValueLkr: 135000,
      score: 68,
      assignedTo: "Nisal R.",
      nextAction: "Confirm Silver vs Gold tier",
      notes: "Referred by @spacesbydilini reel campaign. Needs 3 luxury apartment shoots.",
      createdAt: "2026-12-22T15:30:00Z",
      updatedAt: "2026-12-26T09:45:00Z",
    },
    {
      id: "lead-106",
      name: "Malith Samarasinghe",
      company: "VoltEdge Auto Studio",
      workspace: "Apex EV Motors",
      phone: "+94773332219",
      email: "malith@voltedge.lk",
      industry: "Automotive",
      source: "Meta Ads",
      campaignId: "cmp-1",
      stage: "qualified",
      dealValueLkr: 360000,
      score: 86,
      assignedTo: "Kavindi P.",
      nextAction: "Present ad funnel forecast",
      notes: "Confirmed Q1 marketing budget. Wants 40+ ceramic coating bookings/month.",
      createdAt: "2026-12-18T10:00:00Z",
      updatedAt: "2026-12-25T16:15:00Z",
    },
    {
      id: "lead-107",
      name: "Ishara Gunasekara",
      company: "Weligama Bay Retreat",
      workspace: "Ceylon Coastal Villas",
      phone: "+94761112299",
      email: "ishara@weligamabay.lk",
      industry: "Hotels & Hospitality",
      source: "Google Ads",
      campaignId: "cmp-2",
      stage: "qualified",
      dealValueLkr: 520000,
      score: 90,
      assignedTo: "Ravin M.",
      nextAction: "Finalize creator stay calendar",
      notes: "Boutique 18-room resort reducing Booking.com commission via direct Meta ads.",
      createdAt: "2026-12-17T12:25:00Z",
      updatedAt: "2026-12-24T17:10:00Z",
    },
    {
      id: "lead-108",
      name: "Chamara Bandara",
      company: "Skyline Heights Condos",
      workspace: "Skyline Developers",
      phone: "+94714456677",
      email: "chamara@skylineheights.lk",
      industry: "Real Estate & Land",
      source: "Website Quote",
      campaignId: "cmp-6",
      stage: "proposal",
      dealValueLkr: 1250000,
      score: 95,
      assignedTo: "Kavindi P.",
      nextAction: "Follow up on Platinum retainer SLA",
      notes: "Proposal sent for 6-month Platinum partnership + FPV penthouse film.",
      createdAt: "2026-12-12T09:00:00Z",
      updatedAt: "2026-12-27T11:30:00Z",
    },
    {
      id: "lead-109",
      name: "Dilini Ratnayake",
      company: "Sora Resort Wear",
      workspace: "Loom & Linen Apparel",
      phone: "+94776543210",
      email: "dilini@sorawear.lk",
      industry: "Fashion & Clothing",
      source: "Meta Ads",
      campaignId: "cmp-3",
      stage: "proposal",
      dealValueLkr: 195000,
      score: 84,
      assignedTo: "Nisal R.",
      nextAction: "Review Gold contract redlines",
      notes: "Approved lookbook concept; waiting on final sign-off for ad spend cap.",
      createdAt: "2026-12-14T13:15:00Z",
      updatedAt: "2026-12-28T09:05:00Z",
    },
    {
      id: "lead-110",
      name: "Kasun Rajapaksa",
      company: "Apex EV Gallery Colombo",
      workspace: "Apex EV Motors",
      phone: "+94772208811",
      email: "kasun@apexev.lk",
      industry: "Automotive",
      source: "YouTube Ads" as LeadSource,
      campaignId: "cmp-6",
      stage: "won",
      dealValueLkr: 780000,
      score: 96,
      assignedTo: "Kavindi P.",
      nextAction: "Kickoff Q1 launch shoot",
      notes: "Signed 12-month Platinum production + test-drive lead funnel retainer.",
      createdAt: "2026-12-03T10:00:00Z",
      updatedAt: "2026-12-21T15:00:00Z",
    },
    {
      id: "lead-111",
      name: "Nadeesha Senanayake",
      company: "Mirissa Dune Villas",
      workspace: "Ceylon Coastal Villas",
      phone: "+94763321144",
      email: "nadeesha@mirissadune.lk",
      industry: "Hotels & Hospitality",
      source: "Google Ads",
      campaignId: "cmp-2",
      stage: "won",
      dealValueLkr: 495000,
      score: 93,
      assignedTo: "Ravin M.",
      nextAction: "Launch creator wave #2",
      notes: "Onboarded on Platinum tier; direct bookings up 52% in first 45 days.",
      createdAt: "2026-12-01T11:30:00Z",
      updatedAt: "2026-12-19T14:20:00Z",
    },
    {
      id: "lead-112",
      name: "Pradeep Jayasinghe",
      company: "Ceylon Oak Furniture",
      workspace: "Skyline Developers",
      phone: "+94719988776",
      email: "pradeep@ceylonoak.lk",
      industry: "Interior & Exterior",
      source: "WhatsApp Direct",
      stage: "lost",
      dealValueLkr: 95000,
      score: 48,
      assignedTo: "Nisal R.",
      nextAction: "Re-engage in February promo",
      notes: "Paused campaign until showroom renovation completes in Q1.",
      createdAt: "2026-12-05T16:40:00Z",
      updatedAt: "2026-12-18T10:00:00Z",
    },
  ],
  campaigns: [
    {
      id: "cmp-1",
      name: "Colombo Launch — EV Reels Funnel",
      workspace: "Apex EV Motors",
      channel: "Meta Ads",
      industry: "Automotive",
      status: "Scaling",
      budgetLkr: 420000,
      spendLkr: 348000,
      impressions: 920000,
      clicks: 28400,
      baseLeads: 184,
      baseRevenueLkr: 1620000,
    },
    {
      id: "cmp-2",
      name: "Direct Booking Search & Maps Capture",
      workspace: "Ceylon Coastal Villas",
      channel: "Google Ads",
      industry: "Hotels & Hospitality",
      status: "Active",
      budgetLkr: 310000,
      spendLkr: 245000,
      impressions: 410000,
      clicks: 19200,
      baseLeads: 218,
      baseRevenueLkr: 1380000,
    },
    {
      id: "cmp-3",
      name: "Resort Linen Capsule — DPA Retargeting",
      workspace: "Loom & Linen Apparel",
      channel: "Meta Ads",
      industry: "Fashion & Clothing",
      status: "Scaling",
      budgetLkr: 220000,
      spendLkr: 182000,
      impressions: 640000,
      clicks: 22600,
      baseLeads: 112,
      baseRevenueLkr: 840000,
    },
    {
      id: "cmp-4",
      name: "Creator Spark Whitelist — Lookbook",
      workspace: "Loom & Linen Apparel",
      channel: "TikTok Ads",
      industry: "Fashion & Clothing",
      status: "Optimizing",
      budgetLkr: 160000,
      spendLkr: 118000,
      impressions: 580000,
      clicks: 16400,
      baseLeads: 94,
      baseRevenueLkr: 465000,
    },
    {
      id: "cmp-5",
      name: "Southern Coast Creators — Awareness Wave",
      workspace: "Ceylon Coastal Villas",
      channel: "Meta Ads",
      industry: "Hotels & Hospitality",
      status: "Active",
      budgetLkr: 190000,
      spendLkr: 142000,
      impressions: 490000,
      clicks: 13900,
      baseLeads: 78,
      baseRevenueLkr: 590000,
    },
    {
      id: "cmp-6",
      name: "Penthouse FPV Showcase Pre-Roll",
      workspace: "Skyline Developers",
      channel: "YouTube Ads",
      industry: "Real Estate & Land",
      status: "Active",
      budgetLkr: 280000,
      spendLkr: 215000,
      impressions: 375000,
      clicks: 11200,
      baseLeads: 64,
      baseRevenueLkr: 980000,
    },
  ],
  productions: [
    {
      id: "prd-1",
      title: "Apex EV Hero Commercial Cut v2 (4K)",
      workspace: "Apex EV Motors",
      format: "16:9 Cinema Film · 60s",
      shootDate: "2026-12-22",
      dueDate: "2026-12-30",
      status: "Needs Approval",
      assignee: "Sahan K.",
      notes: "Color graded with warm studio LUT. Ready for final client review.",
    },
    {
      id: "prd-2",
      title: "Mirissa Sunset Pool Reel Pack (x4)",
      workspace: "Ceylon Coastal Villas",
      format: "9:16 Reels · 15–30s",
      shootDate: "2026-12-21",
      dueDate: "2026-12-29",
      status: "Needs Approval",
      assignee: "Hiruni W.",
      notes: "Sound mixed with licensed coastal ambient tracks and captions.",
    },
    {
      id: "prd-3",
      title: "Capsule Collection Studio Lookbook (32 Stills)",
      workspace: "Loom & Linen Apparel",
      format: "Editorial Stills · Retouched",
      shootDate: "2026-12-18",
      dueDate: "2026-12-27",
      status: "Approved",
      assignee: "Ravin M.",
      notes: "Uploaded to cloud delivery folder and queued for DPA catalog.",
    },
    {
      id: "prd-4",
      title: "Skyline Tower Drone Progress — Month 04",
      workspace: "Skyline Developers",
      format: "4K Aerial + Time-Lapse",
      shootDate: "2026-12-26",
      dueDate: "2027-01-03",
      status: "In Edit",
      assignee: "Sahan K.",
      notes: "Stabilizing twilight orbit shots and adding floor milestone callouts.",
    },
    {
      id: "prd-5",
      title: "Galle Villa FPV Interior Walkthrough",
      workspace: "Ceylon Coastal Villas",
      format: "FPV One-Take · 45s",
      shootDate: "2027-01-04",
      dueDate: "2027-01-09",
      status: "Scheduled",
      assignee: "Ravin M.",
      notes: "Crew call time 6:00 AM for sunrise lighting across infinity pool.",
    },
    {
      id: "prd-6",
      title: "Showroom Night Rolling Shots (TikTok Cut)",
      workspace: "Apex EV Motors",
      format: "9:16 Vertical · 22s",
      shootDate: "2026-12-15",
      dueDate: "2026-12-20",
      status: "Published",
      assignee: "Hiruni W.",
      notes: "Live on IG & TikTok — 312K organic views in first 7 days.",
    },
  ],
  creatorDeals: [
    {
      id: "cr-1",
      creatorName: "Ashani Silva",
      handle: "@ashanistyles",
      workspace: "Loom & Linen Apparel",
      niche: "Lifestyle & Fashion",
      platform: "Instagram",
      views: 284000,
      engagements: 17400,
      promoCode: "ASHANI10",
      attributedOrders: 82,
      attributedRevenueLkr: 765000,
      feeLkr: 95000,
      status: "Live",
    },
    {
      id: "cr-2",
      creatorName: "Kusal Mendis",
      handle: "@drivelk",
      workspace: "Apex EV Motors",
      niche: "Automotive & Tech",
      platform: "YouTube",
      views: 318000,
      engagements: 22100,
      promoCode: "DRIVELK",
      attributedOrders: 34,
      attributedRevenueLkr: 910000,
      feeLkr: 140000,
      status: "Live",
    },
    {
      id: "cr-3",
      creatorName: "Roshini Perera",
      handle: "@roshinitravels",
      workspace: "Ceylon Coastal Villas",
      niche: "Hospitality & Travel",
      platform: "Instagram",
      views: 412000,
      engagements: 26800,
      promoCode: "DUNEVILLA",
      attributedOrders: 49,
      attributedRevenueLkr: 1120000,
      feeLkr: 165000,
      status: "Completed",
    },
    {
      id: "cr-4",
      creatorName: "Dilini Wickrama",
      handle: "@spacesbydilini",
      workspace: "Skyline Developers",
      niche: "Home & Architecture",
      platform: "TikTok",
      views: 196000,
      engagements: 11900,
      promoCode: "SKYLINELK",
      attributedOrders: 18,
      attributedRevenueLkr: 480000,
      feeLkr: 85000,
      status: "Live",
    },
    {
      id: "cr-5",
      creatorName: "Navin Dias",
      handle: "@navinframes",
      workspace: "Apex EV Motors",
      niche: "Automotive & Tech",
      platform: "TikTok",
      views: 148000,
      engagements: 9400,
      promoCode: "NAVINEX",
      attributedOrders: 12,
      attributedRevenueLkr: 295000,
      feeLkr: 60000,
      status: "Briefed",
    },
  ],
};

// Normalize accidental source literal in seed data cleanly
INITIAL_DASHBOARD_STATE.leads = INITIAL_DASHBOARD_STATE.leads.map((l) =>
  (l.source as string) === "YouTube Ads" ? { ...l, source: "Google Ads" as LeadSource } : l
);

// ─── Reactive Module Store (useSyncExternalStore) ─────────────────────────────

type Listener = () => void;
const listeners = new Set<Listener>();
let cachedState: MediaDashboardState = INITIAL_DASHBOARD_STATE;
let hasHydratedFromStorage = false;
let storageListenerAttached = false;

function readFromStorage(): MediaDashboardState {
  if (typeof window === "undefined") return INITIAL_DASHBOARD_STATE;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_DASHBOARD_STATE;
    const parsed = JSON.parse(raw) as Partial<MediaDashboardState>;
    if (
      parsed &&
      Array.isArray(parsed.leads) &&
      Array.isArray(parsed.campaigns) &&
      Array.isArray(parsed.productions) &&
      Array.isArray(parsed.creatorDeals)
    ) {
      return parsed as MediaDashboardState;
    }
  } catch {
    // Fallback to initial seed state if storage is corrupt or blocked
  }
  return INITIAL_DASHBOARD_STATE;
}

function ensureHydrated() {
  if (typeof window === "undefined") return;
  if (!hasHydratedFromStorage) {
    cachedState = readFromStorage();
    hasHydratedFromStorage = true;
  }
  if (!storageListenerAttached) {
    storageListenerAttached = true;
    window.addEventListener("storage", (event) => {
      if (event.key === STORAGE_KEY) {
        cachedState = readFromStorage();
        emit();
      }
    });
  }
}

function emit() {
  listeners.forEach((listener) => listener());
}

function setState(updater: (prev: MediaDashboardState) => MediaDashboardState) {
  ensureHydrated();
  cachedState = updater(cachedState);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cachedState));
    } catch {
      // Ignore quota or privacy mode errors
    }
  }
  emit();
}

function subscribe(listener: Listener) {
  ensureHydrated();
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): MediaDashboardState {
  ensureHydrated();
  return cachedState;
}

function getServerSnapshot(): MediaDashboardState {
  return INITIAL_DASHBOARD_STATE;
}

// Standalone mutation for closed-loop quote capture from landing page
export function addMediaLead(
  input: Omit<MediaLead, "id" | "createdAt" | "updatedAt">
): MediaLead {
  const now = new Date().toISOString();
  const lead: MediaLead = {
    ...input,
    id: `lead-${Date.now()}`,
    createdAt: now,
    updatedAt: now,
  };
  setState((prev) => ({
    ...prev,
    leads: [lead, ...prev.leads],
  }));
  return lead;
}

export function useIsClient(): boolean {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export function useMediaDashboard() {
  const state = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return {
    state,
    addLead: addMediaLead,
    updateLead: (id: string, patch: Partial<Omit<MediaLead, "id" | "createdAt">>) => {
      const now = new Date().toISOString();
      setState((prev) => ({
        ...prev,
        leads: prev.leads.map((lead) =>
          lead.id === id ? { ...lead, ...patch, updatedAt: now } : lead
        ),
      }));
    },
    moveLeadStage: (id: string, stage: LeadStage) => {
      const now = new Date().toISOString();
      setState((prev) => ({
        ...prev,
        leads: prev.leads.map((lead) =>
          lead.id === id ? { ...lead, stage, updatedAt: now } : lead
        ),
      }));
    },
    deleteLead: (id: string) => {
      setState((prev) => ({
        ...prev,
        leads: prev.leads.filter((lead) => lead.id !== id),
      }));
    },
    addCampaign: (input: Omit<MediaCampaign, "id">) => {
      const cmp: MediaCampaign = { ...input, id: `cmp-${Date.now()}` };
      setState((prev) => ({
        ...prev,
        campaigns: [cmp, ...prev.campaigns],
      }));
      return cmp;
    },
    toggleCampaignStatus: (id: string) => {
      const order: MediaCampaign["status"][] = [
        "Scaling",
        "Active",
        "Optimizing",
        "Paused",
      ];
      setState((prev) => ({
        ...prev,
        campaigns: prev.campaigns.map((c) => {
          if (c.id !== id) return c;
          const next = order[(order.indexOf(c.status) + 1) % order.length];
          return { ...c, status: next };
        }),
      }));
    },
    updateCampaignSpend: (id: string, spendLkr: number) => {
      setState((prev) => ({
        ...prev,
        campaigns: prev.campaigns.map((c) =>
          c.id === id ? { ...c, spendLkr: Math.max(0, spendLkr) } : c
        ),
      }));
    },
    addProduction: (input: Omit<ProductionItem, "id">) => {
      const item: ProductionItem = { ...input, id: `prd-${Date.now()}` };
      setState((prev) => ({
        ...prev,
        productions: [item, ...prev.productions],
      }));
      return item;
    },
    setProductionStatus: (id: string, status: ProductionStatus) => {
      setState((prev) => ({
        ...prev,
        productions: prev.productions.map((p) =>
          p.id === id ? { ...p, status } : p
        ),
      }));
    },
    addCreatorDeal: (input: Omit<CreatorDeal, "id">) => {
      const deal: CreatorDeal = { ...input, id: `cr-${Date.now()}` };
      setState((prev) => ({
        ...prev,
        creatorDeals: [deal, ...prev.creatorDeals],
      }));
      return deal;
    },
    resetDemoData: () => {
      cachedState = INITIAL_DASHBOARD_STATE;
      if (typeof window !== "undefined") {
        try {
          window.localStorage.setItem(
            STORAGE_KEY,
            JSON.stringify(INITIAL_DASHBOARD_STATE)
          );
        } catch {
          // Ignore storage errors
        }
      }
      emit();
    },
  };
}

// ─── Selectors & Metrics ──────────────────────────────────────────────────────

export function computeFunnelMetrics(
  leads: MediaLead[],
  campaigns: MediaCampaign[],
  creatorDeals: CreatorDeal[]
) {
  const stageCounts: Record<LeadStage, number> = {
    new: 0,
    contacted: 0,
    qualified: 0,
    proposal: 0,
    won: 0,
    lost: 0,
  };
  const stageValues: Record<LeadStage, number> = {
    new: 0,
    contacted: 0,
    qualified: 0,
    proposal: 0,
    won: 0,
    lost: 0,
  };

  for (const lead of leads) {
    stageCounts[lead.stage] += 1;
    stageValues[lead.stage] += lead.dealValueLkr;
  }

  // Cumulative reach through each active funnel stage
  const reached: Record<LeadStage, number> = {
    new:
      stageCounts.new +
      stageCounts.contacted +
      stageCounts.qualified +
      stageCounts.proposal +
      stageCounts.won,
    contacted:
      stageCounts.contacted +
      stageCounts.qualified +
      stageCounts.proposal +
      stageCounts.won,
    qualified: stageCounts.qualified + stageCounts.proposal + stageCounts.won,
    proposal: stageCounts.proposal + stageCounts.won,
    won: stageCounts.won,
    lost: stageCounts.lost,
  };

  const pct = (num: number, den: number) =>
    den > 0 ? Math.round((num / den) * 100) : 0;

  const stageConversionRates: Record<LeadStage, number> = {
    new: 100,
    contacted: pct(reached.contacted, reached.new),
    qualified: pct(reached.qualified, reached.contacted),
    proposal: pct(reached.proposal, reached.qualified),
    won: pct(reached.won, reached.proposal),
    lost: pct(stageCounts.lost, leads.length),
  };

  const totalPipelineLkr =
    stageValues.new +
    stageValues.contacted +
    stageValues.qualified +
    stageValues.proposal;

  const openLeadCount =
    stageCounts.new +
    stageCounts.contacted +
    stageCounts.qualified +
    stageCounts.proposal;

  const totalAdSpendLkr = campaigns.reduce((acc, c) => acc + c.spendLkr, 0);
  const campaignRevenueLkr = campaigns.reduce((acc, c) => acc + c.baseRevenueLkr, 0);
  const creatorRevenueLkr = creatorDeals.reduce(
    (acc, d) => acc + d.attributedRevenueLkr,
    0
  );
  const creatorFeesLkr = creatorDeals.reduce((acc, d) => acc + d.feeLkr, 0);
  const totalReach =
    campaigns.reduce((acc, c) => acc + c.impressions, 0) +
    creatorDeals.reduce((acc, d) => acc + d.views, 0);
  const totalCampaignLeads = campaigns.reduce((acc, c) => acc + c.baseLeads, 0);
  const wonRevenueLkr = stageValues.won + campaignRevenueLkr;
  const blendedRoas =
    totalAdSpendLkr > 0 ? campaignRevenueLkr / totalAdSpendLkr : 0;
  const avgCplLkr =
    totalCampaignLeads > 0 ? Math.round(totalAdSpendLkr / totalCampaignLeads) : 0;
  const winRate = pct(stageCounts.won, stageCounts.won + stageCounts.lost + stageCounts.proposal);
  const creatorRoi = creatorFeesLkr > 0 ? creatorRevenueLkr / creatorFeesLkr : 0;

  // Attribution by source channel
  const channelMap = new Map<
    string,
    { channel: string; leads: number; spend: number; revenue: number }
  >();

  for (const c of campaigns) {
    const existing = channelMap.get(c.channel) ?? {
      channel: c.channel,
      leads: 0,
      spend: 0,
      revenue: 0,
    };
    existing.leads += c.baseLeads;
    existing.spend += c.spendLkr;
    existing.revenue += c.baseRevenueLkr;
    channelMap.set(c.channel, existing);
  }

  for (const l of leads) {
    const key = l.source === "Influencer Code" ? "Creators" : l.source;
    const existing = channelMap.get(key) ?? {
      channel: key,
      leads: 0,
      spend: 0,
      revenue: 0,
    };
    existing.leads += 1;
    if (l.stage === "won") existing.revenue += l.dealValueLkr;
    channelMap.set(key, existing);
  }

  const channelBreakdown = Array.from(channelMap.values()).map((row) => ({
    ...row,
    revenueM: Number((row.revenue / 1_000_000).toFixed(2)),
    spendM: Number((row.spend / 1_000_000).toFixed(2)),
    roas: row.spend > 0 ? Number((row.revenue / row.spend).toFixed(1)) : 0,
  }));

  const buildTrendSeries = (range: "7d" | "30d" | "90d") => {
    const scale = Math.max(0.4, (wonRevenueLkr + totalPipelineLkr) / 9_000_000);
    if (range === "7d") {
      return [
        { period: "Mon", revenue: Math.round(410000 * scale), leads: 14 },
        { period: "Tue", revenue: Math.round(520000 * scale), leads: 19 },
        { period: "Wed", revenue: Math.round(480000 * scale), leads: 17 },
        { period: "Thu", revenue: Math.round(690000 * scale), leads: 24 },
        { period: "Fri", revenue: Math.round(740000 * scale), leads: 27 },
        { period: "Sat", revenue: Math.round(810000 * scale), leads: 31 },
        { period: "Sun", revenue: Math.round(890000 * scale), leads: 34 },
      ];
    }
    if (range === "90d") {
      return [
        { period: "Oct W1", revenue: Math.round(1450000 * scale), leads: 48 },
        { period: "Oct W3", revenue: Math.round(1920000 * scale), leads: 64 },
        { period: "Nov W1", revenue: Math.round(2380000 * scale), leads: 79 },
        { period: "Nov W3", revenue: Math.round(2840000 * scale), leads: 92 },
        { period: "Dec W1", revenue: Math.round(3290000 * scale), leads: 112 },
        { period: "Dec W4", revenue: Math.round(3960000 * scale), leads: 138 },
      ];
    }
    return [
      { period: "Wk 1", revenue: Math.round(980000 * scale), leads: 36 },
      { period: "Wk 2", revenue: Math.round(1340000 * scale), leads: 52 },
      { period: "Wk 3", revenue: Math.round(1760000 * scale), leads: 68 },
      { period: "Wk 4", revenue: Math.round(2180000 * scale), leads: 84 },
    ];
  };

  return {
    stageCounts,
    stageValues,
    reached,
    stageConversionRates,
    totalPipelineLkr,
    openLeadCount,
    wonRevenueLkr,
    totalAdSpendLkr,
    campaignRevenueLkr,
    creatorRevenueLkr,
    creatorFeesLkr,
    creatorRoi,
    totalReach,
    totalCampaignLeads,
    qualifiedLeadCount: reached.qualified,
    blendedRoas,
    avgCplLkr,
    winRate,
    channelBreakdown,
    buildTrendSeries,
  };
}

export function exportLeadsCsv(leads: MediaLead[]) {
  const escapeCell = (val: unknown) => {
    const str = String(val ?? "");
    if (/[",\n]/.test(str)) {
      return `"${str.replace(/"/g, '""')}"`;
    }
    return str;
  };

  const headers = [
    "ID",
    "Name",
    "Company",
    "Workspace",
    "Phone",
    "Email",
    "Industry",
    "Source",
    "Stage",
    "Deal Value (LKR)",
    "Lead Score",
    "Assigned To",
    "Next Action",
    "Notes",
    "Updated At",
  ];

  const rows = leads.map((l) =>
    [
      l.id,
      l.name,
      l.company,
      l.workspace,
      l.phone,
      l.email,
      l.industry,
      l.source,
      l.stage,
      l.dealValueLkr,
      l.score,
      l.assignedTo,
      l.nextAction,
      l.notes,
      l.updatedAt,
    ]
      .map(escapeCell)
      .join(",")
  );

  const csv = [headers.join(","), ...rows].join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.setAttribute(
    "download",
    `creativex-media-leads-${new Date().toISOString().slice(0, 10)}.csv`
  );
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatCompactLkr(amount: number): string {
  if (amount >= 1_000_000) {
    return `LKR ${(amount / 1_000_000).toFixed(2)}M`;
  }
  if (amount >= 1_000) {
    return `LKR ${Math.round(amount / 1_000)}K`;
  }
  return `LKR ${amount.toLocaleString("en-US")}`;
}

export function formatCompactNumber(num: number): string {
  if (num >= 1_000_000) return `${(num / 1_000_000).toFixed(2)}M`;
  if (num >= 1_000) return `${Math.round(num / 1_000)}K`;
  return String(num);
}
