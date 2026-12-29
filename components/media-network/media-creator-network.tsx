"use client";

import React, { useMemo, useState } from "react";
import {
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Clock,
  MapPin,
  Sparkles,
  TrendingUp,
} from "lucide-react";

import { CREATOR_CATEGORIES } from "@/lib/media-network";

const CREATOR_FILTERS = [
  "All Niches",
  "Lifestyle & Fashion",
  "Automotive & Tech",
  "Hospitality & Travel",
  "Home & Architecture",
] as const;

type FilterOption = (typeof CREATOR_FILTERS)[number];

interface MediaCreatorNetworkProps {
  onRequestQuote: (preset: string, suggestedBudget?: string) => void;
}

export function MediaCreatorNetwork({
  onRequestQuote,
}: MediaCreatorNetworkProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("All Niches");

  const totalRosterCount = useMemo(
    () => CREATOR_CATEGORIES.reduce((sum, c) => sum + c.rosterSize, 0),
    []
  );

  const visibleCreators = useMemo(
    () =>
      activeFilter === "All Niches"
        ? CREATOR_CATEGORIES
        : CREATOR_CATEGORIES.filter((c) => c.niche === activeFilter),
    [activeFilter]
  );

  const countForFilter = (filter: FilterOption) => {
    if (filter === "All Niches") return totalRosterCount;
    return (
      CREATOR_CATEGORIES.find((c) => c.niche === filter)?.rosterSize ?? 0
    );
  };

  return (
    <section
      id="creators"
      className="scroll-mt-24 border-y border-[#E8E5DF] bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-[1280px] px-4 sm:px-6 lg:px-8">
        {/* ─── EDITORIAL HEADER + 3-STAT TRUST BAR ─── */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-3">
              <p className="flex items-center gap-2.5 font-mono text-[11px] font-bold tracking-[0.18em] text-[#524F49] uppercase">
                <span className="h-[2px] w-7 bg-[#F2541B]" aria-hidden="true" />
                Verified Creator Network
              </p>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#F2541B]/35 bg-[#FFF3ED] px-3 py-1 font-mono text-[10px] font-extrabold tracking-[0.12em] text-[#D84310] uppercase">
                <span className="relative flex size-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#F2541B] opacity-65" />
                  <span className="relative inline-flex size-2 rounded-full bg-[#F2541B]" />
                </span>
                Coming Soon
              </span>
            </div>

            <h2 className="mt-2.5 text-[2rem] leading-[1.06] font-extrabold tracking-[-0.03em] text-[#121211] sm:text-[2.45rem]">
              Collaborate With{" "}
              <span className="text-[#F2541B]">Vetted Voices</span>
            </h2>
            <p className="mt-2.5 max-w-[580px] text-[14.5px] leading-relaxed text-[#524F49]">
              Our curated Sri Lankan creator roster and shortlist studio is
              launching soon — preview upcoming categories below or join early
              access to get matched first.
            </p>
          </div>

          {/* 3-Stat Trust Container */}
          <div className="grid grid-cols-3 divide-x divide-[#E8E5DF] rounded-2xl border border-[#E8E5DF] bg-[#FAF9F7] shadow-[0_10px_28px_-20px_rgba(18,16,14,0.16)]">
            <div className="px-4 py-3.5 sm:px-6">
              <p className="text-[1.15rem] leading-none font-extrabold tracking-tight text-[#121211] sm:text-[1.35rem]">
                {totalRosterCount}+
              </p>
              <p className="mt-1 text-[10.5px] font-semibold text-[#7B766E] sm:text-[11px]">
                Onboarding
              </p>
            </div>
            <div className="px-4 py-3.5 sm:px-6">
              <p className="text-[1.15rem] leading-none font-extrabold tracking-tight text-[#121211] sm:text-[1.35rem]">
                18.4M+
              </p>
              <p className="mt-1 text-[10.5px] font-semibold text-[#7B766E] sm:text-[11px]">
                Target Reach
              </p>
            </div>
            <div className="px-4 py-3.5 sm:px-6">
              <p className="text-[1.15rem] leading-none font-extrabold tracking-tight text-[#F2541B] sm:text-[1.35rem]">
                6.1%
              </p>
              <p className="mt-1 text-[10.5px] font-semibold text-[#7B766E] sm:text-[11px]">
                Est. Avg. Eng.
              </p>
            </div>
          </div>
        </div>

        {/* ─── FILTER BAR (Interactive Category Preview) ─── */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <div className="cx-media-no-scrollbar flex gap-2 overflow-x-auto pb-1">
            {CREATOR_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  onClick={() => setActiveFilter(filter)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-bold transition-all ${
                    isActive
                      ? "border-[#121211] bg-[#121211] text-white shadow-[0_8px_18px_-12px_rgba(18,16,14,0.55)]"
                      : "border-[#E8E5DF] bg-[#FAF9F7] text-[#524F49] hover:border-[#F2541B]/50 hover:text-[#121211]"
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`rounded-full px-1.5 py-0.5 font-mono text-[10px] font-bold leading-none ${
                      isActive
                        ? "bg-white/15 text-white"
                        : "bg-white text-[#7B766E]"
                    }`}
                  >
                    {countForFilter(filter)}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="hidden items-center gap-1.5 text-xs font-medium text-[#7B766E] xl:inline-flex">
            <Clock className="size-3.5 text-[#F2541B]" aria-hidden="true" />
            <span>Previewing upcoming creator categories</span>
          </p>
        </div>

        {/* ─── PREVIEW CARDS + COMING SOON GLASS OVERLAY ─── */}
        <div className="relative mt-7 overflow-hidden rounded-3xl">
          <div
            aria-hidden="true"
            className="pointer-events-none grid scale-[1.03] grid-cols-1 gap-5 opacity-70 blur-[18px] saturate-75 select-none sm:grid-cols-2 lg:grid-cols-4"
          >
            {visibleCreators.map((cat) => (
              <article
                key={cat.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-[#E8E5DF] bg-white shadow-[0_14px_34px_-22px_rgba(18,16,14,0.18)]"
              >
                <div className="relative h-[300px] overflow-hidden bg-[#121110]">
                  <img
                    src={cat.image}
                    alt={`${cat.niche} preview`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/92 via-black/35 to-black/15" />

                  <div className="absolute inset-x-3.5 top-3.5 flex items-start justify-between gap-2">
                    <span className="inline-flex flex-col rounded-xl border border-white/20 bg-black/50 px-2.5 py-1 text-left backdrop-blur-md">
                      <span className="text-[10.5px] leading-tight font-bold text-white">
                        {cat.niche}
                      </span>
                      <span className="font-mono text-[9.5px] text-white/75">
                        {cat.rosterSize} upcoming
                      </span>
                    </span>

                    <span className="inline-flex items-center gap-1 rounded-full border border-white/25 bg-black/50 px-2.5 py-1 text-[10px] font-bold text-[#FFB28A] backdrop-blur-md">
                      Soon
                    </span>
                  </div>

                  <div className="absolute inset-x-4 bottom-4 text-white">
                    <div className="flex items-center gap-1.5">
                      <p className="text-[17px] leading-tight font-extrabold tracking-tight text-white">
                        {cat.featuredCreator}
                      </p>
                      <BadgeCheck className="size-4 shrink-0 fill-[#F2541B] text-white" />
                    </div>
                    <p className="mt-0.5 flex items-center gap-2 text-[11px] text-white/80">
                      <span className="font-mono font-semibold text-[#FFB28A]">
                        {cat.handle}
                      </span>
                      <span className="opacity-45">•</span>
                      <span className="inline-flex items-center gap-1 truncate">
                        <MapPin className="size-3 shrink-0" />
                        {cat.location}
                      </span>
                    </p>
                    <p className="mt-2 line-clamp-1 text-[12px] font-medium text-white/90">
                      {cat.name}
                    </p>
                    <div className="mt-2.5 flex items-center justify-between gap-2 border-t border-white/15 pt-2.5">
                      <div className="flex items-center gap-2.5 text-[11px]">
                        <span className="font-extrabold text-white">
                          {cat.featuredReach}
                        </span>
                        <span className="inline-flex items-center gap-0.5 font-bold text-[#FF9161]">
                          <TrendingUp className="size-3" />
                          {cat.avgEngagement}
                        </span>
                      </div>
                      <div className="flex items-center gap-1">
                        {cat.platforms.map((p) => (
                          <span
                            key={p}
                            className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[9.5px] font-bold text-white"
                          >
                            {p}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-[12.5px] leading-relaxed text-[#524F49]">
                    {cat.bestFor}
                  </p>
                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {cat.deliverables.map((d) => (
                      <span
                        key={d}
                        className="rounded-lg border border-[#ECEAE4] bg-[#FAF9F7] px-2.5 py-1 text-[10.5px] font-semibold text-[#524F49]"
                      >
                        {d}
                      </span>
                    ))}
                  </div>
                  <div className="mt-auto pt-5">
                    <div className="flex items-center justify-between gap-3 border-t border-[#F0EDE8] pt-4">
                      <div>
                        <p className="text-[9.5px] font-semibold tracking-wider text-[#7B766E] uppercase">
                          Est. Starting Rate
                        </p>
                        <p className="text-[13px] font-extrabold text-[#121211]">
                          {cat.startingRateLkr}
                        </p>
                      </div>
                      <span className="inline-flex items-center gap-1 rounded-full bg-[#F2EFE9] px-3.5 py-2 text-[11.5px] font-bold text-[#7B766E]">
                        Coming Soon
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>

          {/* Frosted Scrim + Centered Obsidian Coming Soon Card */}
          <div className="absolute inset-0 z-10 flex items-center justify-center rounded-3xl border border-[#E8E5DF]/70 bg-[#F8F7F4]/55 p-4 backdrop-blur-xl">
            <div className="w-full max-w-[540px] rounded-3xl border border-white/15 bg-[#121110]/95 p-6 text-center text-white shadow-[0_32px_70px_-24px_rgba(12,11,10,0.72)] backdrop-blur-md sm:p-8">
              <span className="inline-flex items-center gap-2 rounded-full border border-[#F2541B]/45 bg-[#F2541B]/15 px-3.5 py-1 font-mono text-[10.5px] font-bold tracking-[0.16em] text-[#FF9161] uppercase">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Coming Soon · Early Access
              </span>

              <h3 className="mt-4 text-2xl leading-tight font-extrabold tracking-[-0.025em] text-white sm:text-[1.75rem]">
                Creator Directory Launching Soon
              </h3>

              <p className="mx-auto mt-2.5 max-w-[430px] text-[13.5px] leading-relaxed text-white/75">
                We&apos;re onboarding and auditing 130+ Sri Lankan creators
                across fashion, automotive, hospitality, and design.
              </p>

              <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote(
                      "Creator Network — Brand Early Access",
                      "Creator Campaign Only"
                    )
                  }
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-6 text-xs font-bold whitespace-nowrap text-white shadow-[0_12px_24px_-10px_rgba(242,84,27,0.75)] transition-all hover:-translate-y-0.5 hover:bg-[#D84310] sm:w-auto"
                >
                  <span>Join Brand Early Access</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>

                <button
                  type="button"
                  onClick={() =>
                    onRequestQuote(
                      "Creator Network — Creator Application",
                      "Creator Campaign Only"
                    )
                  }
                  className="inline-flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-white/25 bg-white/[0.06] px-6 text-xs font-bold whitespace-nowrap text-white transition-colors hover:border-[#F2541B] hover:bg-white/10 sm:w-auto"
                >
                  <span>Apply as a Creator</span>
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ─── BOTTOM OBSIDIAN GUARANTEE BAR ─── */}
        <div className="mt-8 overflow-hidden rounded-2xl border border-[#2A2826] bg-[#121110] p-5 text-white shadow-[0_22px_48px_-22px_rgba(18,16,14,0.45)] sm:px-7 sm:py-5">
          <div className="flex flex-col items-start justify-between gap-5 lg:flex-row lg:items-center">
            <div className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-3 sm:gap-6">
              {[
                {
                  n: "01",
                  title: "Audience Audit",
                  copy: "Real Sri Lankan reach & engagement verification",
                },
                {
                  n: "02",
                  title: "Contracts & Usage Rights",
                  copy: "Cleared whitelisting & paid-ad licensing",
                },
                {
                  n: "03",
                  title: "Tracked Promo ROI",
                  copy: "Live attribution inside Client Dashboard",
                },
              ].map((step) => (
                <div key={step.n} className="flex items-start gap-3">
                  <span className="inline-flex size-7 shrink-0 items-center justify-center rounded-lg bg-[#F2541B]/20 font-mono text-[11px] font-bold text-[#FF9161]">
                    {step.n}
                  </span>
                  <div>
                    <p className="text-[13px] font-bold text-white">
                      {step.title}
                    </p>
                    <p className="mt-0.5 text-[11.5px] text-white/60">
                      {step.copy}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestQuote(
                  "Creator Network — Launch Notification",
                  "Creator Campaign Only"
                )
              }
              className="inline-flex h-11 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#F2541B] px-6 text-xs font-bold text-white transition-colors hover:bg-[#D84310]"
            >
              <Bell className="size-4" aria-hidden="true" />
              <span>Notify Me at Launch</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
