"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { ArrowUpRight, Box, Layers, Sparkles, Wifi } from "lucide-react";

import { staticProjects, getProjects, type Project } from "@/lib/projects";
import { ProjectPreviewMockup } from "@/components/project-preview-mockup";

const FILTERS = [
  { value: "All", label: "All", icon: null },
  { value: "AI agents", label: "AI Agents", icon: Sparkles },
  { value: "Operations", label: "Operations", icon: Layers },
  { value: "IoT", label: "IoT", icon: Wifi },
  { value: "Product", label: "Product", icon: Box },
] as const;

type FilterValue = (typeof FILTERS)[number]["value"];

function formatFilterLabel(filter?: string): string {
  const norm = (filter || "").trim();
  if (!norm) return "SYSTEM";
  if (norm.toLowerCase() === "iot") return "IOT";
  return norm.toUpperCase();
}

export interface ProjectGalleryProps {
  externalProjects?: Project[];
  maxItemsWhenAll?: number;
  showViewAllCta?: boolean;
}

export function ProjectGallery({
  externalProjects,
  maxItemsWhenAll,
  showViewAllCta = false,
}: ProjectGalleryProps = {}) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("All");
  const [fetchedProjects, setFetchedProjects] = useState<Project[]>(
    staticProjects as Project[]
  );

  useEffect(() => {
    if (externalProjects) return;
    getProjects().then((data) => {
      if (data.length > 0) setFetchedProjects(data);
    });
  }, [externalProjects]);

  const projects =
    externalProjects && externalProjects.length > 0
      ? externalProjects
      : fetchedProjects;

  const filteredProjects =
    activeFilter === "All"
      ? projects
      : projects.filter((project) => project.filter === activeFilter);

  const visibleProjects =
    activeFilter === "All" && maxItemsWhenAll
      ? filteredProjects.slice(0, maxItemsWhenAll)
      : filteredProjects;

  const featuredProject =
    activeFilter === "All" && visibleProjects.length > 0 ? visibleProjects[0] : null;
  const gridProjects = featuredProject ? visibleProjects.slice(1) : visibleProjects;

  return (
    <section aria-labelledby="projects-gallery-title">
      <h2 id="projects-gallery-title" className="sr-only">
        Explore CreativeX Projects
      </h2>

      {/* Filter Pills Bar */}
      <div
        className="flex flex-wrap items-center gap-2.5 pb-6 sm:pb-8"
        role="group"
        aria-label="Filter projects by discipline"
      >
        {FILTERS.map((filter) => {
          const Icon = filter.icon;
          const isActive = activeFilter === filter.value;
          return (
            <button
              key={filter.value}
              type="button"
              aria-pressed={isActive}
              onClick={() => setActiveFilter(filter.value)}
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                isActive
                  ? "border-[#EA580C] bg-[#EA580C] text-white"
                  : "border-[#E7E5E4] bg-white text-[#44403C] hover:border-[#D6D3D1] hover:bg-[#F4F3F1]"
              }`}
            >
              {Icon && (
                <Icon
                  className={`size-3.5 ${isActive ? "text-white" : "text-[#78716C]"}`}
                  aria-hidden="true"
                />
              )}
              <span>{filter.label}</span>
            </button>
          );
        })}
      </div>

      {/* Featured Card (#01 when All filter active) */}
      {featuredProject && (() => {
        const isCaseStudyAvailable =
          featuredProject.hasCaseStudy === true &&
          Boolean(
            featuredProject.caseStudyHref &&
              featuredProject.caseStudyHref !== "/contact" &&
              featuredProject.caseStudyHref !== "/#contact"
          );
        const targetHref = isCaseStudyAvailable
          ? featuredProject.caseStudyHref!
          : "/contact";
        const actionLabel = isCaseStudyAvailable
          ? "View case study"
          : featuredProject.cta || "Discuss project";

        return (
          <Link
            href={targetHref}
            aria-label={`View project: ${featuredProject.title}`}
            className="group relative mb-6 block overflow-hidden rounded-3xl border border-[#E7E5E4] bg-white p-6 sm:p-8 lg:p-10 transition-all duration-200 hover:border-[#D6D3D1] hover:shadow-[0_16px_38px_-18px_rgba(20,20,19,0.14)]"
          >
            {/* Subtle matte geometric diagonal accent */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 hidden w-[56%] bg-[#FFF4EE]/75 lg:block"
              style={{ clipPath: "polygon(18% 0, 100% 0, 100% 100%, 0% 100%)" }}
            />

            <div className="relative z-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <p className="flex items-center gap-2 font-mono text-xs">
                  <span className="font-bold text-[#EA580C]">
                    {featuredProject.number}
                  </span>
                  <span className="text-[#D6D3D1]">/</span>
                  <span className="font-semibold tracking-[0.14em] text-[#78716C] uppercase">
                    {formatFilterLabel(featuredProject.filter)}
                  </span>
                </p>

                <h3 className="mt-3 text-2xl font-extrabold tracking-[-0.025em] leading-[1.1] text-[#141413] transition-colors group-hover:text-[#EA580C] sm:text-3xl lg:text-[2.1rem]">
                  {featuredProject.title}
                </h3>

                <p className="mt-3.5 line-clamp-3 text-sm leading-relaxed text-[#57534E] sm:text-[15px]">
                  {featuredProject.summary}
                </p>

                <div className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C]">
                  <span>{actionLabel}</span>
                  <ArrowUpRight
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <ProjectPreviewMockup project={featuredProject} featured />
              </div>
            </div>
          </Link>
        );
      })()}

      {/* 3-Column Editorial Project Grid */}
      <div
        className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 sm:gap-6"
        aria-live="polite"
      >
        {gridProjects.map((project) => {
          const isCaseStudyAvailable =
            project.hasCaseStudy === true &&
            Boolean(
              project.caseStudyHref &&
                project.caseStudyHref !== "/contact" &&
                project.caseStudyHref !== "/#contact"
            );
          const targetHref = isCaseStudyAvailable
            ? project.caseStudyHref!
            : "/contact";
          const actionLabel = isCaseStudyAvailable
            ? "View case study"
            : "Discuss project";

          return (
            <Link
              key={project.slug}
              href={targetHref}
              aria-label={`View project: ${project.title}`}
              className="group flex flex-col rounded-2xl border border-[#E7E5E4] bg-white p-5 sm:p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D6D3D1] hover:shadow-[0_12px_28px_-14px_rgba(20,20,19,0.12)]"
            >
              <p className="mb-3.5 flex items-center gap-2 font-mono text-xs">
                <span className="font-bold text-[#EA580C]">{project.number}</span>
                <span className="text-[#D6D3D1]">/</span>
                <span className="font-semibold tracking-[0.14em] text-[#78716C] uppercase">
                  {formatFilterLabel(project.filter)}
                </span>
              </p>

              <ProjectPreviewMockup project={project} />

              <h3 className="mt-4 text-[17px] font-bold leading-snug tracking-[-0.015em] text-[#141413] transition-colors group-hover:text-[#EA580C]">
                {project.title}
              </h3>

              <p className="mt-1.5 line-clamp-2 text-[13px] leading-relaxed text-[#57534E]">
                {project.summary}
              </p>

              <div className="mt-auto inline-flex items-center gap-1.5 pt-4 text-[13px] font-semibold text-[#EA580C]">
                <span>{actionLabel}</span>
                <ArrowUpRight
                  className="size-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </div>
            </Link>
          );
        })}
      </div>

      {showViewAllCta &&
        activeFilter === "All" &&
        Boolean(maxItemsWhenAll) &&
        projects.length > (maxItemsWhenAll ?? 0) && (
          <div className="mt-8 flex justify-center">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-6 py-3 text-sm font-semibold text-[#141413] transition-colors hover:border-[#EA580C] hover:text-[#EA580C]"
            >
              <span>Explore all {projects.length} projects</span>
              <ArrowUpRight className="size-4 text-[#EA580C]" aria-hidden="true" />
            </Link>
          </div>
        )}
    </section>
  );
}
