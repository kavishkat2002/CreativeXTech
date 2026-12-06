"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowUpRight,
  BarChart3,
  Cloud,
  Code2,
  Cpu,
  Play,
  Smartphone,
} from "lucide-react";

function RoboticArmIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {/* Platform base */}
      <path d="M4 20h10" />
      <path d="M6.5 20v-2.2a1.5 1.5 0 0 1 1.5-1.5h2a1.5 1.5 0 0 1 1.5 1.5V20" />
      {/* Lower arm to elbow joint */}
      <path d="M9 16.3 6.2 11.2" />
      <circle cx="6" cy="10.2" r="1.6" />
      {/* Upper arm to wrist */}
      <path d="M7.3 9.2 14.5 5.4" />
      <circle cx="15.7" cy="4.8" r="1.4" />
      {/* Wrist & articulated gripper */}
      <path d="M16.9 5.6 18.6 7.4" />
      <path d="M16.8 9.2 18.6 7.4 20.4 9.2" />
      <path d="M16.8 9.2v2.1" />
      <path d="M20.4 9.2v2.1" />
    </svg>
  );
}

interface EcosystemPill {
  id: string;
  line1: string;
  line2: string;
  href: string;
  icon: React.ElementType;
  stagePos: string;
  floatClass: string;
}

const ecosystemPills: EcosystemPill[] = [
  {
    id: "ai",
    line1: "AI Automation",
    line2: "& Agents",
    href: "/services/ai-automation-agents",
    icon: Cpu,
    stagePos: "top-[10%] left-[4%]",
    floatClass: "cx-float-a",
  },
  {
    id: "robotics",
    line1: "Robotics &",
    line2: "Smart Operations",
    href: "/services/iot-smart-operations",
    icon: RoboticArmIcon,
    stagePos: "top-[37%] left-[0%]",
    floatClass: "cx-float-b",
  },
  {
    id: "data",
    line1: "Data &",
    line2: "Analytics",
    href: "/services/data-predictive-analytics",
    icon: BarChart3,
    stagePos: "top-[62%] left-[1%]",
    floatClass: "cx-float-a",
  },
  {
    id: "cloud",
    line1: "Cloud",
    line2: "Solutions",
    href: "/services/cloud-solutions",
    icon: Cloud,
    stagePos: "top-[9%] right-[4%]",
    floatClass: "cx-float-b",
  },
  {
    id: "software",
    line1: "Software",
    line2: "Development",
    href: "/services/custom-software-development",
    icon: Code2,
    stagePos: "top-[34%] right-[0%]",
    floatClass: "cx-float-a",
  },
  {
    id: "apps",
    line1: "Web & Mobile",
    line2: "Applications",
    href: "/services/web-mobile-product-engineering",
    icon: Smartphone,
    stagePos: "top-[60%] right-[0%]",
    floatClass: "cx-float-b",
  },
];

const credibilityStats = [
  { target: 20, suffix: "+", label: "Projects Delivered" },
  { target: 50, suffix: "+", label: "Businesses Supported" },
  { target: 6, suffix: "+", label: "Markets Reached" },
];

export function HomeHeroEcosystem() {
  const [statCounts, setStatCounts] = useState<number[]>(() =>
    credibilityStats.map(() => 0)
  );
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasAnimatedStats = useRef(false);

  useEffect(() => {
    const container = sectionRef.current;
    if (!container) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReducedMotion) {
      const id = window.requestAnimationFrame(() => {
        setStatCounts(credibilityStats.map((s) => s.target));
      });
      return () => window.cancelAnimationFrame(id);
    }

    let rafId = 0;

    const startCountAnimation = () => {
      if (hasAnimatedStats.current) return;
      hasAnimatedStats.current = true;

      const durationMs = 1200;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);

        setStatCounts(
          credibilityStats.map((s) =>
            progress >= 1 ? s.target : Math.round(eased * s.target)
          )
        );

        if (progress < 1) {
          rafId = window.requestAnimationFrame(step);
        }
      };

      rafId = window.requestAnimationFrame(step);
    };

    if (typeof IntersectionObserver === "undefined") {
      rafId = window.requestAnimationFrame(startCountAnimation);
      return () => window.cancelAnimationFrame(rafId);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          startCountAnimation();
          observer.disconnect();
        }
      },
      { threshold: 0.15 }
    );

    observer.observe(container);

    return () => {
      observer.disconnect();
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="CreativeX Technology intelligent systems overview"
      className="relative overflow-hidden border-b border-[#151515]/12 bg-[#EDE9DF] text-[#151515] lg:min-h-[calc(100svh-79px)] lg:max-h-[900px] lg:flex lg:items-center"
    >
      {/* Subtle architectural engineering grid texture */}
      <div
        className="pointer-events-none absolute inset-0 z-0"
        aria-hidden="true"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(21,21,21,0.028) 1px, transparent 1px), linear-gradient(to bottom, rgba(21,21,21,0.028) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
          maskImage: "radial-gradient(ellipse at 28% 48%, black 22%, transparent 78%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at 28% 48%, black 22%, transparent 78%)",
        }}
      />

      {/* Soft ambient highlight behind left editorial column */}
      <div
        className="pointer-events-none absolute -left-24 top-1/2 -translate-y-1/2 z-0 w-[460px] h-[460px] rounded-full opacity-55 blur-3xl"
        aria-hidden="true"
        style={{
          background:
            "radial-gradient(circle, rgba(255,255,255,0.65) 0%, rgba(255,255,255,0.18) 45%, transparent 72%)",
        }}
      />

      <div className="site-width relative z-10 pt-5 pb-10 sm:py-10 lg:py-8 xl:py-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-6 xl:gap-8 items-center">
          {/* ── LEFT COLUMN: Headline, Supporting Copy, CTAs & Desktop Credibility Strip ── */}
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5 sm:gap-3 mb-3 sm:mb-4 lg:mb-5">
              <span className="w-6 sm:w-9 h-[2px] bg-[#FF4B23] shrink-0" aria-hidden="true" />
              <p className="text-[10px] sm:text-[11px] font-mono font-semibold uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#151515]/75">
                THINK CREATIVE. BUILD SMART.
              </p>
            </div>

            <h1 className="text-[clamp(1.75rem,7.8vw,2.55rem)] sm:text-[2.85rem] lg:text-[clamp(2.25rem,3.35vw,3.55rem)] font-extrabold tracking-[-0.038em] leading-[1.05] sm:leading-[1.03] text-[#151515] mb-3 sm:mb-5 xl:mb-6">
              We turn complex
              <br />
              operations into
              <br />
              <span className="text-[#FF4B23]">intelligent systems</span>
              <br />
              that{" "}
              <span className="relative inline-block text-[#FF4B23]">
                move.
                <svg
                  viewBox="0 0 180 14"
                  className="absolute -bottom-1.5 sm:-bottom-2 left-0 w-full h-3 overflow-visible"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 8 C52 2, 124 2, 178 9"
                    stroke="#FF4B23"
                    strokeWidth="4.5"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </h1>

            <p className="text-[14px] sm:text-[16.5px] xl:text-[17.5px] text-[#151515]/72 leading-[1.5] sm:leading-relaxed max-w-[360px] sm:max-w-[430px] mb-4 sm:mb-6 xl:mb-8">
              AI, data, cloud, and product engineering grounded in real business operations.
            </p>

            <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 sm:gap-4 xl:gap-5 mb-1 sm:mb-2 lg:mb-8 xl:mb-9">
              <a
                href="#contact"
                style={{ color: "#FFFFFF" }}
                className="inline-flex items-center justify-center gap-2 sm:gap-2.5 min-h-[44px] sm:min-h-[48px] bg-[#FF4B23] hover:bg-[#e53e19] !text-white px-5 sm:px-7 py-2.5 sm:py-3.5 rounded-full text-[13.5px] sm:text-sm font-semibold whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(255,75,35,0.55)] transition-all hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#151515]"
              >
                <span>Discuss Your Project</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </a>

              <a
                href="#services"
                style={{ color: "#151515" }}
                className="group inline-flex items-center gap-2.5 sm:gap-3 min-h-[44px] sm:min-h-[46px] text-[13px] sm:text-sm font-semibold whitespace-nowrap !text-[#151515] hover:!text-[#FF4B23] py-1.5 sm:py-2 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#FF4B23] rounded-full pr-1 sm:pr-2"
              >
                <span className="w-8 h-8 sm:w-9 sm:h-9 rounded-full border border-[#FF4B23]/45 bg-white flex items-center justify-center text-[#FF4B23] group-hover:bg-[#FF4B23] group-hover:text-white group-hover:border-[#FF4B23] transition-colors shadow-xs shrink-0">
                  <Play className="w-3.5 h-3.5 fill-current ml-0.5" aria-hidden="true" />
                </span>
                <span>Explore Our Capabilities</span>
              </a>
            </div>

            {/* Desktop Credibility Stats Strip */}
            <div
              className="hidden lg:grid grid-cols-3 gap-4 pt-6 border-t border-[#151515]/12 max-w-md"
              role="region"
              aria-label="CreativeX Technology impact metrics"
            >
              {credibilityStats.map((stat, idx) => (
                <div key={stat.label}>
                  <span className="sr-only">
                    {stat.target}
                    {stat.suffix} {stat.label}
                  </span>
                  <strong
                    aria-hidden="true"
                    className="block text-xl sm:text-2xl xl:text-[1.7rem] font-extrabold tracking-tight tabular-nums text-[#151515]"
                  >
                    {statCounts[idx]}
                    {stat.suffix}
                  </strong>
                  <span
                    aria-hidden="true"
                    className="block text-[10.5px] sm:text-[11px] font-medium text-[#151515]/65 leading-snug mt-0.5"
                  >
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* ── RIGHT COLUMN: Unified Responsive Stage (Diorama + Capability Pills) ── */}
          <div className="lg:col-span-7">
            {/* Tablet & Desktop (md+): Shared aspect-[1200/940] stage */}
            <div className="hidden md:block">
              <div className="relative w-full max-w-[680px] lg:max-w-[760px] xl:max-w-[840px] mx-auto aspect-[1200/940] select-none">
                <Image
                  src="/images/hero-3d/robotics-diorama.png"
                  alt="CreativeX Technology intelligent robotics, AI automation, cloud, and smart operations ecosystem"
                  width={1200}
                  height={940}
                  priority
                  unoptimized
                  className="w-full h-full object-contain select-none pointer-events-none"
                />

                {ecosystemPills.map((pill, index) => {
                  const Icon = pill.icon;
                  return (
                    <div
                      key={pill.id}
                      style={{ animationDelay: `${index * 0.42}s` }}
                      className={`${pill.floatClass} absolute z-20 ${pill.stagePos}`}
                    >
                      <Link
                        href={pill.href}
                        style={{ color: "#151515" }}
                        className="cx-hero-pill group rounded-[18px] xl:rounded-[22px] bg-white border border-white/95 px-3 py-2 lg:px-3.5 lg:py-2.5 xl:px-5 xl:py-3 flex items-center gap-2 lg:gap-2.5 xl:gap-3 hover:border-[#FF4B23]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4B23]"
                      >
                        <Icon
                          className="w-4 h-4 lg:w-[18px] lg:h-[18px] xl:w-[22px] xl:h-[22px] text-[#FF4B23] shrink-0 transition-transform duration-200 group-hover:scale-110"
                          aria-hidden="true"
                        />
                        <span className="text-[11px] lg:text-[11.5px] xl:text-[13px] font-bold leading-[1.2] tracking-[-0.015em] !text-[#151515] whitespace-nowrap">
                          {pill.line1}
                          <br />
                          {pill.line2}
                        </span>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Mobile (< md): Cleanly framed diorama + compact 2-column capability chips */}
            <div className="md:hidden space-y-3">
              <div className="w-full max-w-[460px] mx-auto aspect-[1200/800] overflow-hidden">
                <Image
                  src="/images/hero-3d/robotics-diorama.png"
                  alt="CreativeX Technology intelligent robotics, AI automation, cloud, and smart operations ecosystem"
                  width={1200}
                  height={940}
                  priority
                  unoptimized
                  className="w-full h-full object-cover object-[50%_54%] select-none"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 sm:gap-2.5">
                {ecosystemPills.map((pill) => {
                  const Icon = pill.icon;
                  return (
                    <Link
                      key={pill.id}
                      href={pill.href}
                      style={{ color: "#151515" }}
                      className="cx-hero-pill group min-h-[52px] min-w-0 rounded-[14px] bg-white/95 border border-[#151515]/[0.06] px-3 py-2.5 flex items-center gap-2.5 hover:border-[#FF4B23]/45 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FF4B23]"
                    >
                      <Icon
                        className="w-[18px] h-[18px] sm:w-5 sm:h-5 text-[#FF4B23] shrink-0 transition-transform duration-200 group-hover:scale-110"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 flex-1 text-[11.5px] sm:text-[12.5px] font-semibold leading-[1.22] tracking-[-0.01em] !text-[#151515]">
                        {pill.line1}
                        <br />
                        {pill.line2}
                      </span>
                    </Link>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Mobile & Tablet (< lg) Editorial Credibility Stats Strip */}
          <div
            className="col-span-1 lg:hidden mt-2 pt-4 sm:pt-5 border-t border-[#151515]/12 grid grid-cols-3 gap-2.5 sm:gap-4 text-left"
            role="region"
            aria-label="CreativeX Technology impact metrics"
          >
            {credibilityStats.map((stat, idx) => (
              <div key={stat.label}>
                <span className="sr-only">
                  {stat.target}
                  {stat.suffix} {stat.label}
                </span>
                <strong
                  aria-hidden="true"
                  className="block text-lg sm:text-2xl font-extrabold tracking-tight tabular-nums text-[#151515]"
                >
                  {statCounts[idx]}
                  {stat.suffix}
                </strong>
                <span
                  aria-hidden="true"
                  className="block text-[10.5px] sm:text-[11.5px] font-medium text-[#151515]/65 leading-snug mt-0.5"
                >
                  {stat.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
