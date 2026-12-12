"use client";

import React from "react";
import {
  Activity,
  BarChart3,
  Bot,
  Car,
  Droplets,
  Home,
  Inbox,
  Layers,
  MessageSquare,
  Rocket,
  Send,
  Settings,
  Thermometer,
  Users,
  Zap,
} from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectPreviewMockup({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  const frameClass = featured
    ? "w-full rounded-2xl border-[6px] border-[#EAE8E4] bg-white shadow-[0_14px_34px_-16px_rgba(20,20,19,0.14)] overflow-hidden"
    : "w-full aspect-[16/10] rounded-xl border-[5px] border-[#EAE8E4] bg-white shadow-[0_10px_24px_-14px_rgba(20,20,19,0.12)] overflow-hidden";

  if (project.media_url) {
    return (
      <div className={frameClass} aria-hidden="true">
        {/\.(mp4|webm)/i.test(project.media_url) ? (
          <video
            src={project.media_url}
            autoPlay
            muted
            loop
            playsInline
            className="h-full w-full object-cover object-top"
          />
        ) : (
          <img
            src={project.media_url}
            alt={project.title}
            width={640}
            height={400}
            loading="lazy"
            className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
          />
        )}
      </div>
    );
  }

  const slug = (project.slug || "").toLowerCase().trim();

  // 01: Alexa AI Business Agent (Featured Dashboard Mockup)
  if (slug === "alexa-business-agent") {
    return (
      <div className={frameClass} aria-hidden="true">
        <div className="grid grid-cols-12 bg-[#FAF9F7] text-[#141413] min-h-[245px] sm:min-h-[268px]">
          {/* Left Workspace Sidebar */}
          <div className="col-span-3 border-r border-[#E7E5E4] bg-white p-2.5 sm:p-3 flex flex-col">
            <div className="flex items-center gap-1.5 px-1.5 pb-3 border-b border-[#F4F3F1]">
              <span className="inline-flex size-4 items-center justify-center rounded bg-[#EA580C] text-[9px] font-extrabold text-white">
                X
              </span>
              <span className="text-[11px] font-bold tracking-tight text-[#141413]">
                Alexa
              </span>
            </div>

            <div className="mt-2.5 space-y-1 text-[9.5px] sm:text-[10px]">
              <div className="flex items-center gap-1.5 rounded-md bg-[#EA580C] px-2 py-1.5 font-semibold text-white">
                <Home className="size-3 shrink-0" />
                <span className="truncate">Overview</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[#57534E]">
                <MessageSquare className="size-3 shrink-0" />
                <span className="truncate">Conversations</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[#57534E]">
                <Users className="size-3 shrink-0" />
                <span className="truncate">Leads</span>
              </div>
              <div className="flex items-center gap-1.5 rounded-md px-2 py-1 text-[#57534E]">
                <Zap className="size-3 shrink-0" />
                <span className="truncate">Automation</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 rounded-md px-2 py-1 text-[#57534E]">
                <BarChart3 className="size-3 shrink-0" />
                <span className="truncate">Analytics</span>
              </div>
              <div className="hidden sm:flex items-center gap-1.5 rounded-md px-2 py-1 text-[#57534E]">
                <Settings className="size-3 shrink-0" />
                <span className="truncate">Settings</span>
              </div>
            </div>
          </div>

          {/* Center Metrics + Trend Chart */}
          <div className="col-span-5 p-3 sm:p-3.5 flex flex-col justify-between bg-[#FAF9F7]">
            <div>
              <p className="text-[11px] sm:text-xs font-bold text-[#141413]">
                Good morning!
              </p>
              <p className="text-[8.5px] sm:text-[9px] text-[#78716C] mt-0.5">
                Your AI Business Agent is active.
              </p>

              <div className="mt-2.5 grid grid-cols-3 gap-1.5">
                <div className="rounded-lg border border-[#E7E5E4] bg-white p-1.5">
                  <p className="text-[7.5px] font-medium text-[#78716C]">Leads</p>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="text-[11px] sm:text-xs font-bold text-[#141413]">
                      124
                    </span>
                    <span className="rounded bg-[#DCFCE7] px-1 text-[7px] font-semibold text-[#15803D]">
                      +18%
                    </span>
                  </div>
                </div>
                <div className="rounded-lg border border-[#E7E5E4] bg-white p-1.5">
                  <p className="text-[7.5px] font-medium text-[#78716C] truncate">
                    Conversations
                  </p>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="text-[11px] sm:text-xs font-bold text-[#141413]">
                      486
                    </span>
                    <span className="rounded bg-[#DCFCE7] px-1 text-[7px] font-semibold text-[#15803D]">
                      +32%
                    </span>
                  </div>
                </div>
                <div className="rounded-lg border border-[#E7E5E4] bg-white p-1.5">
                  <p className="text-[7.5px] font-medium text-[#78716C] truncate">
                    Conversions
                  </p>
                  <div className="mt-0.5 flex items-baseline gap-1">
                    <span className="text-[11px] sm:text-xs font-bold text-[#141413]">
                      28
                    </span>
                    <span className="rounded bg-[#DCFCE7] px-1 text-[7px] font-semibold text-[#15803D]">
                      +12%
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Flat SVG Area Chart */}
            <div className="mt-2.5 rounded-lg border border-[#E7E5E4] bg-white p-2">
              <svg
                viewBox="0 0 220 72"
                className="w-full h-14 overflow-visible"
                preserveAspectRatio="none"
              >
                <line x1="0" y1="18" x2="220" y2="18" stroke="#F4F3F1" strokeWidth="1" />
                <line x1="0" y1="38" x2="220" y2="38" stroke="#F4F3F1" strokeWidth="1" />
                <line x1="0" y1="58" x2="220" y2="58" stroke="#F4F3F1" strokeWidth="1" />
                <path
                  d="M0 58 L32 50 L64 53 L98 40 L130 43 L166 24 L194 27 L220 12 L220 68 L0 68 Z"
                  fill="#FFF4EE"
                />
                <path
                  d="M0 58 L32 50 L64 53 L98 40 L130 43 L166 24 L194 27 L220 12"
                  fill="none"
                  stroke="#EA580C"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle cx="166" cy="24" r="2.5" fill="#EA580C" />
                <circle cx="220" cy="12" r="2.5" fill="#EA580C" />
              </svg>
            </div>
          </div>

          {/* Right Agent Assistant Card */}
          <div className="col-span-4 border-l border-[#E7E5E4] bg-white p-3 flex flex-col justify-between">
            <div className="flex flex-col items-center text-center pt-3">
              <div className="flex size-10 items-center justify-center rounded-full border-4 border-[#FFF4EE] bg-[#EA580C] text-white">
                <Bot className="size-4" />
              </div>
              <p className="mt-2.5 text-[11px] font-bold text-[#141413]">
                Alexa AI
              </p>
              <p className="mt-1 text-[8.5px] leading-relaxed text-[#78716C] px-1">
                Ask, automate, or get business insights instantly.
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between rounded-lg border border-[#E7E5E4] bg-[#FAF9F7] px-2.5 py-1.5">
              <span className="text-[8.5px] text-[#78716C] truncate">
                Type a message...
              </span>
              <span className="flex size-5 shrink-0 items-center justify-center rounded bg-[#EA580C] text-white">
                <Send className="size-2.5" />
              </span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 02: Export Operations Control Tower
  if (slug === "export-control-tower") {
    return (
      <div className={frameClass} aria-hidden="true">
        <div className="grid h-full grid-cols-12 bg-white text-[#141413]">
          <div className="col-span-3 bg-[#1C1C1B] p-2.5 flex flex-col justify-between text-white">
            <div className="flex items-center gap-1">
              <span className="size-2 rounded-full bg-[#EA580C]" />
              <span className="text-[8px] font-semibold text-white/85 truncate">
                Control Tower
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded bg-[#EA580C]" />
              <div className="h-1.5 w-4/5 rounded bg-white/15" />
              <div className="h-1.5 w-3/4 rounded bg-white/15" />
              <div className="h-1.5 w-2/3 rounded bg-white/15" />
            </div>
            <span className="text-[7px] font-mono text-white/45">LIVE SYNC</span>
          </div>

          <div className="col-span-9 p-2.5 flex flex-col justify-between bg-[#FAF9F7]">
            <div className="flex items-center justify-between">
              <span className="text-[9.5px] font-bold text-[#141413]">
                Export Operations
              </span>
              <span className="rounded bg-[#FFF4EE] px-1.5 py-0.5 text-[7px] font-bold text-[#EA580C]">
                14 Routes Active
              </span>
            </div>

            <div className="grid grid-cols-12 gap-2 items-center my-1">
              <div className="col-span-7 rounded-lg border border-[#E7E5E4] bg-white p-1.5">
                <svg viewBox="0 0 140 62" className="w-full h-11">
                  <rect x="8" y="10" width="32" height="16" rx="4" fill="#EAE8E4" />
                  <rect x="52" y="8" width="44" height="22" rx="4" fill="#EAE8E4" />
                  <rect x="96" y="28" width="34" height="20" rx="4" fill="#EAE8E4" />
                  <rect x="26" y="34" width="24" height="18" rx="4" fill="#EAE8E4" />
                  <path
                    d="M24 20 Q62 6 82 22 T112 36"
                    fill="none"
                    stroke="#EA580C"
                    strokeWidth="1.4"
                    strokeDasharray="2 2"
                  />
                  <circle cx="24" cy="20" r="2.6" fill="#EA580C" />
                  <circle cx="76" cy="20" r="2.6" fill="#EA580C" />
                  <circle cx="112" cy="36" r="2.6" fill="#EA580C" />
                </svg>
              </div>
              <div className="col-span-5 h-14 overflow-hidden rounded-lg border border-[#E7E5E4] bg-white">
                <img
                  src="/images/export-logistics-port.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="grid grid-cols-7 gap-1 items-end h-7 rounded-lg border border-[#E7E5E4] bg-white px-2 py-1">
              {[38, 65, 48, 82, 58, 92, 74].map((h, i) => (
                <div
                  key={i}
                  className="w-full rounded-t-[2px]"
                  style={{
                    height: `${h}%`,
                    backgroundColor: i === 5 ? "#EA580C" : "#FDBA74",
                  }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 03: Smart Facility Operations Hub
  if (slug === "smart-facility-hub") {
    return (
      <div className={frameClass} aria-hidden="true">
        <div className="grid h-full grid-cols-12 bg-white text-[#141413]">
          <div className="col-span-3 bg-[#1C1C1B] p-2.5 flex flex-col justify-between text-white">
            <span className="text-[7.5px] font-bold tracking-wider text-white/75 uppercase">
              Facility OS
            </span>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded bg-[#15803D]" />
              <div className="h-1.5 w-4/5 rounded bg-white/15" />
              <div className="h-1.5 w-3/4 rounded bg-white/15" />
            </div>
            <span className="text-[7px] font-mono text-white/45">IOT HUB</span>
          </div>

          <div className="col-span-9 p-2.5 flex flex-col justify-between bg-[#FAF9F7]">
            <div className="grid grid-cols-12 gap-2 items-center">
              <div className="col-span-8 h-20 overflow-hidden rounded-lg border border-[#E7E5E4] bg-white">
                <img
                  src="/images/smart-facility-hospitality.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="col-span-4 flex flex-col items-center justify-center rounded-lg border border-[#E7E5E4] bg-white py-2 px-1">
                <svg viewBox="0 0 44 44" className="size-10">
                  <circle
                    cx="22"
                    cy="22"
                    r="17"
                    fill="none"
                    stroke="#E7E5E4"
                    strokeWidth="4"
                  />
                  <circle
                    cx="22"
                    cy="22"
                    r="17"
                    fill="none"
                    stroke="#15803D"
                    strokeWidth="4"
                    strokeDasharray="102 107"
                    strokeLinecap="round"
                    transform="rotate(-90 22 22)"
                  />
                  <text
                    x="22"
                    y="25"
                    textAnchor="middle"
                    className="fill-[#141413] text-[9.5px] font-bold"
                  >
                    98%
                  </text>
                </svg>
                <span className="mt-0.5 text-[6.5px] font-semibold text-[#78716C]">
                  Uptime
                </span>
              </div>
            </div>

            <div className="grid grid-cols-4 gap-1.5 mt-1.5">
              <div className="flex items-center justify-center gap-1 rounded-md border border-[#E7E5E4] bg-white py-1 text-[7.5px] font-semibold text-[#44403C]">
                <Thermometer className="size-2.5 text-[#EA580C]" />
                <span>22°C</span>
              </div>
              <div className="flex items-center justify-center gap-1 rounded-md border border-[#E7E5E4] bg-white py-1 text-[7.5px] font-semibold text-[#44403C]">
                <Activity className="size-2.5 text-[#15803D]" />
                <span>HVAC</span>
              </div>
              <div className="flex items-center justify-center gap-1 rounded-md border border-[#E7E5E4] bg-white py-1 text-[7.5px] font-semibold text-[#44403C]">
                <Zap className="size-2.5 text-[#EA580C]" />
                <span>kWh</span>
              </div>
              <div className="flex items-center justify-center gap-1 rounded-md border border-[#E7E5E4] bg-white py-1 text-[7.5px] font-semibold text-[#44403C]">
                <Droplets className="size-2.5 text-[#57534E]" />
                <span>H2O</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 04: Retail Demand & Fulfilment Intelligence
  if (slug === "retail-intelligence") {
    return (
      <div className={frameClass} aria-hidden="true">
        <div className="grid h-full grid-cols-12 bg-white text-[#141413]">
          <div className="col-span-3 bg-[#1C1C1B] p-2.5 flex flex-col justify-between text-white">
            <span className="text-[7.5px] font-bold text-white/80 uppercase">
              Retail IQ
            </span>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded bg-[#EA580C]" />
              <div className="h-1.5 w-3/4 rounded bg-white/15" />
              <div className="h-1.5 w-2/3 rounded bg-white/15" />
            </div>
            <span className="text-[7px] font-mono text-white/45">STOCK OK</span>
          </div>

          <div className="col-span-9 p-2.5 flex flex-col justify-between bg-[#FAF9F7]">
            <div className="grid grid-cols-12 gap-2 items-center h-full">
              <div className="col-span-4 h-20 overflow-hidden rounded-lg border border-[#E7E5E4] bg-white">
                <img
                  src="/images/retail-distribution-warehouse.jpg"
                  alt=""
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="col-span-4 rounded-lg border border-[#E7E5E4] bg-white p-2 h-20 flex flex-col justify-between">
                <span className="text-[7px] font-semibold text-[#78716C]">
                  DEMAND
                </span>
                <div className="grid grid-cols-5 gap-1 items-end h-11">
                  {[42, 70, 56, 94, 78].map((h, i) => (
                    <div
                      key={i}
                      className="rounded-t-[2px]"
                      style={{
                        height: `${h}%`,
                        backgroundColor: i >= 3 ? "#EA580C" : "#FDBA74",
                      }}
                    />
                  ))}
                </div>
              </div>

              <div className="col-span-4 rounded-lg border border-[#E7E5E4] bg-white p-2 h-20 flex flex-col items-center justify-center">
                <svg viewBox="0 0 42 42" className="size-11">
                  <circle
                    cx="21"
                    cy="21"
                    r="14"
                    fill="none"
                    stroke="#E7E5E4"
                    strokeWidth="6"
                  />
                  <circle
                    cx="21"
                    cy="21"
                    r="14"
                    fill="none"
                    stroke="#EA580C"
                    strokeWidth="6"
                    strokeDasharray="64 88"
                    transform="rotate(-90 21 21)"
                  />
                </svg>
                <span className="mt-1 text-[7px] font-semibold text-[#57534E]">
                  Fulfilment
                </span>
              </div>
            </div>

            <div className="mt-1.5 flex items-center justify-between rounded-md border border-[#E7E5E4] bg-white px-2.5 py-1 text-[7.5px] font-semibold text-[#44403C]">
              <span>SKU Replenishment Queue</span>
              <span className="text-[#EA580C]">Balanced</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 05: AI-Native SaaS Launch Platform
  if (slug === "ai-saas-platform") {
    return (
      <div className={frameClass} aria-hidden="true">
        <div className="grid h-full grid-cols-12 bg-white text-[#141413]">
          <div className="col-span-3 bg-[#1C1C1B] p-2.5 flex flex-col justify-between text-white">
            <span className="text-[7.5px] font-bold text-white/80 uppercase">
              SaaS Core
            </span>
            <div className="space-y-1.5">
              <div className="h-1.5 w-full rounded bg-[#EA580C]" />
              <div className="h-1.5 w-4/5 rounded bg-white/15" />
              <div className="h-1.5 w-3/5 rounded bg-white/15" />
            </div>
            <span className="text-[7px] font-mono text-white/45">v2.4 PROD</span>
          </div>

          <div className="col-span-9 p-3 flex flex-col justify-between bg-[#FAF9F7]">
            <div className="flex items-start justify-between gap-2">
              <div>
                <p className="text-[10.5px] font-bold text-[#141413]">
                  SaaS Platform
                </p>
                <p className="text-[7.5px] text-[#78716C] mt-0.5">
                  Tenant Auth · Billing · Model Eval
                </p>
              </div>
              <div className="flex size-8 shrink-0 items-center justify-center rounded-lg border border-[#FED7AA] bg-[#FFF4EE] text-[#EA580C]">
                <Rocket className="size-4" />
              </div>
            </div>

            <div className="space-y-1.5 rounded-lg border border-[#E7E5E4] bg-white p-2.5">
              <div>
                <div className="flex justify-between text-[7px] font-semibold text-[#57534E] mb-0.5">
                  <span>API Gateway &amp; Guardrails</span>
                  <span className="text-[#EA580C]">100%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#F4F3F1] overflow-hidden">
                  <div className="h-full w-full rounded-full bg-[#EA580C]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between text-[7px] font-semibold text-[#57534E] mb-0.5">
                  <span>Telemetry &amp; Billing Hooks</span>
                  <span>84%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-[#F4F3F1] overflow-hidden">
                  <div className="h-full w-4/5 rounded-full bg-[#141413]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 06: Black Badge Luxury Car Sales Experience
  if (slug === "luxury-car-sales-experience" || slug === "black-badge-luxury-car-sales") {
    return (
      <div className={frameClass} aria-hidden="true">
        <div className="relative flex h-full flex-col justify-between bg-[#141413] p-3.5 text-white overflow-hidden">
          <div className="flex items-center justify-between text-[8px] font-mono tracking-widest text-white/60 uppercase">
            <span>Black Badge</span>
            <span>Models · Showroom</span>
          </div>

          <div className="my-auto grid grid-cols-12 items-center gap-2">
            <div className="col-span-6">
              <p className="text-[11px] font-bold leading-tight text-white">
                Luxury
                <br />
                Car Collection
              </p>
              <span className="mt-2 inline-flex items-center rounded bg-[#EA580C] px-2 py-0.5 text-[7.5px] font-semibold text-white">
                Configure Model
              </span>
            </div>
            <div className="col-span-6 flex items-center justify-center rounded-lg border border-white/10 bg-[#1F1F1E] p-3">
              <Car className="size-9 text-white/85" strokeWidth={1.5} />
            </div>
          </div>

          <div className="flex items-center justify-between border-t border-white/10 pt-1.5 text-[7px] text-white/50">
            <span>Bespoke Specifications</span>
            <span>Private Enquiry</span>
          </div>
        </div>
      </div>
    );
  }

  // Default Clean Workspace Wireframe Fallback
  return (
    <div className={frameClass} aria-hidden="true">
      <div className="flex h-full flex-col justify-between bg-[#FAF9F7] p-3 text-[#141413]">
        <div className="flex items-center justify-between">
          <span className="font-mono text-[9px] font-bold text-[#EA580C]">
            {project.number} / SYSTEM
          </span>
          <Inbox className="size-3.5 text-[#78716C]" />
        </div>
        <div className="rounded-lg border border-[#E7E5E4] bg-white p-2.5">
          <p className="text-[10px] font-bold text-[#141413] truncate">
            {project.system || project.title}
          </p>
          <div className="mt-2 space-y-1.5">
            <div className="h-1.5 w-5/6 rounded bg-[#F4F3F1]" />
            <div className="h-1.5 w-2/3 rounded bg-[#F4F3F1]" />
          </div>
        </div>
        <div className="flex items-center gap-1.5 text-[7.5px] font-medium text-[#78716C]">
          <Layers className="size-3 text-[#EA580C]" />
          <span className="truncate">{project.stage}</span>
        </div>
      </div>
    </div>
  );
}
