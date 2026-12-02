"use client";

import React from "react";
import Image from "next/image";
import {
  Video,
  Download,
  Monitor,
  Glasses,
  BarChart3,
  Layers,
  Factory,
  TrendingUp,
  Target,
  BadgeCheck,
  HardHat,
} from "lucide-react";

export default function HeroSection({ onOpenVideoModal, onOpenBrochureModal }) {
  const capabilityFeatures = [
    { label: "Digital Training", Icon: Monitor },
    { label: "VR / AR Learning", Icon: Glasses },
    { label: "Data-Driven Assessment", Icon: BarChart3 },
    { label: "Multi-Skill Development", Icon: Layers },
    { label: "Shopfloor Simulation", Icon: Factory },
    { label: "Faster Learning Curve", highlight: "30–50%", Icon: TrendingUp },
    { label: "ROI Focused", Icon: Target },
  ];

  const outcomeHighlights = [
    { label: "Improved Quality", Icon: BadgeCheck },
    { label: "Zero Harm Workplace", Icon: HardHat },
    { label: "Higher Productivity", Icon: TrendingUp },
  ];

  return (
    <section className="relative bg-[#001730] text-white pt-8 pb-6 lg:pt-10 lg:pb-7 border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
          {/* Left Column: Heading & Value Proposition (5 Cols) */}
          <div className="lg:col-span-5 xl:col-span-5 space-y-4">
            <h1 className="text-3xl sm:text-4xl lg:text-[40px] xl:text-[44px] font-bold tracking-tight leading-[1.15] text-white">
              DOJO Training <br className="hidden sm:inline" />
              <span className="text-[#ff5722]">Center Setup</span>
            </h1>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">
              Hands-on simulation training to eliminate assembly defects and build zero-error manufacturing quality from Day 1.
            </p>

            {/* Focused Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="https://cal.com/tetrahedron/dojo"
                onClick={(e) => {
                  e.preventDefault();
                  e.stopPropagation();
                  onOpenVideoModal?.();
                }}
                id="hero-book-meeting-btn"
                className="group inline-flex items-center gap-2.5 px-6 sm:px-7 py-3 rounded-full bg-gradient-to-r from-[#ff5722] to-[#ff6f00] hover:from-[#f4511e] hover:to-[#ff5722] text-white font-semibold text-sm shadow-lg shadow-orange-950/40 hover:shadow-orange-900/60 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 cursor-pointer border border-orange-400/30"
              >
                <Video className="w-4 h-4 text-white shrink-0 group-hover:scale-110 transition-transform" />
                <span>Book a Virtual Meeting</span>
              </a>

              <button
                type="button"
                id="hero-download-brochure-btn"
                onClick={onOpenBrochureModal}
                className="group inline-flex items-center gap-2 px-6 sm:px-7 py-3 rounded-full bg-white text-[#001730] hover:bg-orange-50 active:scale-[0.98] font-semibold text-sm shadow-lg hover:shadow-xl hover:-translate-y-0.5 transition-all duration-200 cursor-pointer border border-white/90"
              >
                <Download className="w-4 h-4 text-[#ff5722] shrink-0 group-hover:scale-110 transition-transform" />
                <span>Download Brochure</span>
              </button>
            </div>
          </div>

          {/* Right Column: Wide Cinematic Shopfloor Visual (7 Cols) */}
          <div className="lg:col-span-7 xl:col-span-7">
            <div className="relative aspect-[16/9] max-h-[340px] w-full rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-slate-900/40">
              <Image
                src="/images/dojo/hero-gurukul-dojo.jpeg"
                alt="Tetrahedron Gurukul Dojo Training Center Shopfloor Facility"
                fill
                sizes="(max-width: 1024px) 100vw, 750px"
                className="object-cover object-center"
                priority
              />
            </div>
          </div>
        </div>

        {/* DOJO Capability & Outcome Strips */}
        <div className="mt-6 pt-5 border-t border-white/10 space-y-3.5">
          {/* 7-Item Capability Strip */}
          <div className="rounded-xl bg-white/[0.04] border border-white/10 overflow-hidden">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 divide-y sm:divide-y-0 sm:divide-x divide-white/10">
              {capabilityFeatures.map(({ label, highlight, Icon }, idx) => (
                <div
                  key={idx}
                  className="flex flex-col items-center justify-center text-center px-2.5 py-2.5 gap-1.5 hover:bg-white/[0.04] transition-colors"
                >
                  <div className="w-7 h-7 rounded-lg bg-[#ff5722]/15 border border-[#ff5722]/25 flex items-center justify-center text-[#ff7a45] shrink-0">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-[11px] sm:text-xs font-medium text-slate-200 leading-tight">
                    {label}
                  </div>
                  {highlight && (
                    <div className="text-xs font-extrabold text-[#ff7a45] font-mono leading-none">
                      {highlight}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* 3-Item Outcome Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-0 sm:divide-x divide-white/15 pt-1">
            {outcomeHighlights.map(({ label, Icon }, idx) => (
              <div
                key={idx}
                className="flex items-center justify-center gap-2.5 px-4 py-1"
              >
                <Icon className="w-5 h-5 text-[#ff7a45] shrink-0" />
                <span className="text-sm sm:text-[15px] font-bold text-white tracking-tight">
                  {label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
