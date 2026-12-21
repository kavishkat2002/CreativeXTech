"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import useEmblaCarousel from "embla-carousel-react";
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Headphones,
  Play,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { HERO_SLIDES } from "@/lib/store/catalog";

export function HeroCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: true,
    align: "center",
    duration: 24,
  });
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    emblaApi.on("reInit", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
      emblaApi.off("reInit", onSelect);
    };
  }, [emblaApi, onSelect]);

  useEffect(() => {
    if (!emblaApi || isPaused) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const timer = window.setInterval(() => {
      emblaApi.scrollNext();
    }, 7000);
    return () => window.clearInterval(timer);
  }, [emblaApi, isPaused]);

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);
  const scrollTo = useCallback(
    (index: number) => emblaApi?.scrollTo(index),
    [emblaApi]
  );

  const total = HERO_SLIDES.length;
  const prevIndex = (selectedIndex - 1 + total) % total;
  const nextIndex = (selectedIndex + 1) % total;
  const prevSlide = HERO_SLIDES[prevIndex];
  const nextSlide = HERO_SLIDES[nextIndex];

  return (
    <section
      className="mx-auto max-w-[1440px] px-3 pt-4 sm:px-4"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      aria-label="Featured Store Highlights"
    >
      <div className="grid grid-cols-1 items-stretch gap-3.5 lg:grid-cols-[120px_1fr_120px] xl:grid-cols-[155px_1fr_155px]">
        {/* Left Peek Card */}
        <button
          type="button"
          onClick={scrollPrev}
          aria-label={`Previous highlight: ${prevSlide.peekTitle}`}
          className="group relative hidden overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#1C1D20] text-left transition-transform hover:scale-[0.99] lg:flex lg:flex-col lg:justify-end"
        >
          <img
            src={prevSlide.image}
            alt={prevSlide.peekTitle}
            className="absolute inset-0 h-full w-full object-cover opacity-55 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#141413]/90 via-[#141413]/45 to-transparent" />
          <div className="relative z-10 p-3.5 text-white">
            <p className="text-sm leading-tight font-bold">
              {prevSlide.peekTitle}
            </p>
            <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-white/80">
              {prevSlide.peekSubtitle}
            </p>
            <span className="mt-3 inline-flex size-8 items-center justify-center rounded-full border border-white/45 text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#141413]">
              <ArrowRight className="size-3.5" />
            </span>
          </div>
        </button>

        {/* Center Active Carousel */}
        <div className="relative overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#F5EFEA]">
          <div ref={emblaRef} className="overflow-hidden">
            <div className="flex">
              {HERO_SLIDES.map((slide) => (
                <div
                  key={slide.id}
                  className="min-w-0 flex-[0_0_100%] bg-[#F5EFEA]"
                >
                  <div className="grid min-h-[340px] grid-cols-1 items-center gap-5 px-4 pt-6 pb-12 sm:min-h-[370px] sm:gap-6 sm:px-10 sm:py-8 md:min-h-[410px] md:grid-cols-12 md:px-12 lg:py-9">
                    {/* Left Copy Stack */}
                    <div className="z-10 md:col-span-6 lg:col-span-6">
                      <p className="flex items-center gap-2 text-[10px] font-bold tracking-[0.14em] text-[#57534E] uppercase sm:text-[11px]">
                        <span className="inline-block h-[2px] w-4 bg-[#EA580C]" />
                        {slide.kicker}
                      </p>
                      <h1 className="mt-2.5 text-[26px] leading-[1.1] font-bold tracking-tight text-[#141413] sm:mt-3 sm:text-4xl xl:text-[2.65rem]">
                        {slide.titleStart}{" "}
                        <span className="text-[#EA580C]">
                          {slide.titleAccent}
                        </span>
                      </h1>
                      <p className="mt-2.5 max-w-md text-[13px] leading-relaxed text-[#57534E] sm:mt-3 sm:text-[15px]">
                        {slide.subtitle}
                      </p>

                      {/* CTAs */}
                      <div className="mt-5 flex flex-col gap-2.5 sm:mt-6 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                        <Link
                          href={slide.primaryCtaHref}
                          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full bg-[#EA580C] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#C2410C] sm:w-auto"
                        >
                          {slide.primaryCtaLabel}
                          <ArrowRight className="size-4" />
                        </Link>
                        <Link
                          href={slide.secondaryCtaHref}
                          className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-full border border-[#D6D3D1] bg-white px-5 text-sm font-semibold text-[#141413] transition-colors hover:border-[#141413] sm:w-auto"
                        >
                          <span className="inline-flex size-5 items-center justify-center rounded-full bg-[#FFF2EB] text-[#EA580C]">
                            <Play className="size-2.5 fill-current" />
                          </span>
                          {slide.secondaryCtaLabel}
                        </Link>
                      </div>

                      {/* Trust Pillars */}
                      <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 border-t border-[#E7E5E4]/80 pt-4 text-[11px] font-semibold text-[#44403C] sm:mt-7 sm:gap-x-6 sm:gap-y-2.5 sm:pt-5 sm:text-xs">
                        <span className="inline-flex items-center gap-2">
                          <Truck className="size-4 text-[#EA580C]" />
                          Islandwide Delivery
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <ShieldCheck className="size-4 text-[#EA580C]" />
                          Official Warranty
                        </span>
                        <span className="inline-flex items-center gap-2">
                          <Headphones className="size-4 text-[#EA580C]" />
                          Expert Support
                        </span>
                      </div>
                    </div>

                    {/* Right Studio Visual */}
                    <div className="relative flex items-center justify-center md:col-span-6 lg:col-span-6">
                      <img
                        src={slide.image}
                        alt={`${slide.titleStart} ${slide.titleAccent}`}
                        className="max-h-[260px] w-full rounded-xl object-cover sm:max-h-[320px] md:max-h-[340px]"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Left / Right Controls (hidden on mobile where swipe is native) */}
          <button
            type="button"
            onClick={scrollPrev}
            aria-label="Previous slide"
            className="absolute top-1/2 left-3 z-20 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E7E5E4] bg-white text-[#141413] shadow-xs transition-colors hover:border-[#EA580C] hover:text-[#EA580C] sm:flex"
          >
            <ChevronLeft className="size-4" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            aria-label="Next slide"
            className="absolute top-1/2 right-3 z-20 hidden size-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#E7E5E4] bg-white text-[#141413] shadow-xs transition-colors hover:border-[#EA580C] hover:text-[#EA580C] sm:flex"
          >
            <ChevronRight className="size-4" />
          </button>

          {/* Dot Pagination */}
          <div className="absolute right-0 bottom-3.5 left-0 z-20 flex items-center justify-center gap-2">
            {HERO_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => scrollTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                aria-current={idx === selectedIndex ? "true" : undefined}
                className={`h-2 rounded-full transition-all ${
                  idx === selectedIndex
                    ? "w-5 bg-[#EA580C]"
                    : "w-2 bg-[#D6D3D1] hover:bg-[#A8A29E]"
                }`}
              />
            ))}
          </div>
        </div>

        {/* Right Peek Card */}
        <button
          type="button"
          onClick={scrollNext}
          aria-label={`Next highlight: ${nextSlide.peekTitle}`}
          className="group relative hidden overflow-hidden rounded-2xl border border-[#E7E5E4] bg-[#9A3412] text-left transition-transform hover:scale-[0.99] lg:flex lg:flex-col lg:justify-end"
        >
          <img
            src={nextSlide.image}
            alt={nextSlide.peekTitle}
            className="absolute inset-0 h-full w-full object-cover opacity-65 transition-transform duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#7C2D12]/95 via-[#9A3412]/55 to-transparent" />
          <div className="relative z-10 p-3.5 text-white">
            <p className="text-sm leading-tight font-bold">
              {nextSlide.peekTitle}
            </p>
            <p className="mt-1 line-clamp-3 text-[11px] leading-snug text-white/85">
              {nextSlide.peekSubtitle}
            </p>
            <span className="mt-3 inline-flex size-8 items-center justify-center rounded-full border border-white/45 text-white transition-colors group-hover:border-white group-hover:bg-white group-hover:text-[#9A3412]">
              <ArrowRight className="size-3.5" />
            </span>
          </div>
        </button>
      </div>
    </section>
  );
}
