"use client";

import React from "react";
import Image from "next/image";
import { CheckCircle2, ArrowRight, Layers } from "lucide-react";
import ContactForm from "@/components/ContactForm";

export default function HeroSection({ onOpenModal }) {
  const highlights = [
    "Boost Profit Margins",
    "Optimize Resources",
    "Drive Innovation",
    "Enhance Quality",
    "Streamline Processes",
  ];

  const heroMetrics = [
    { value: "5×", label: "Faster Bottom-Line Growth" },
    { value: "PQCDSM", label: "End-to-End KPI Alignment" },
    { value: "Lean · TPM", label: "TQM & Six Sigma Execution" },
  ];

  return (
    <section className="relative w-full overflow-hidden bg-[#001730] text-white border-b border-slate-800/80">
      {/* Background Photo & Directional Scrim */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/images/operational-excellence-solutions.png"
          alt="Automated manufacturing plant floor demonstrating operational excellence"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#00142b]/90 via-[#001730]/60 to-[#001730]/25" />
      </div>

      {/* Main Split Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8 py-8 sm:py-10 lg:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Value Proposition */}
          <div className="lg:col-span-7 lg:min-h-[430px] flex flex-col justify-between gap-[20px]">
            <div className="space-y-[12px]">
              <h1 className="text-3xl sm:text-4xl lg:text-[44px] xl:text-[50px] font-extrabold text-white tracking-tight leading-[1.12]">
                Operational Excellence{" "}
                <span className="text-[#ff6f3c]">Solutions</span>
              </h1>

              <p className="text-base sm:text-lg lg:text-[20px] font-medium text-slate-100 leading-snug max-w-xl m-0">
                Reduce Manufacturing Cost &amp; Increase Productivity
              </p>
            </div>

            {/* 5 Core Outcomes */}
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3 max-w-lg m-0 p-0 list-none">
              {highlights.map((item, idx) => (
                <li
                  key={idx}
                  className="flex items-center gap-2 text-sm sm:text-[15px] font-medium text-white/95"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#ff6f3c] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            {/* Sleek Compact Action CTAs */}
            <div className="flex flex-wrap items-center gap-[12px]">
              <button
                type="button"
                onClick={() => onOpenModal("Talk to an OpEx Expert")}
                className="h-[40px] inline-flex items-center justify-center gap-[8px] px-[18px] rounded-lg bg-gradient-to-r from-[#ff5722] to-[#ff6f00] hover:from-[#f4511e] hover:to-[#ff5722] active:scale-[0.98] !text-white font-semibold border border-transparent shadow-md shadow-orange-950/30 transition-all cursor-pointer [touch-action:manipulation]"
                style={{ fontSize: "13px", lineHeight: "18px" }}
              >
                <span>Talk to an Expert</span>
                <ArrowRight className="w-3.5 h-3.5 shrink-0" />
              </button>

              <a
                href="#implementation-process"
                className="h-[40px] inline-flex items-center justify-center gap-[8px] px-[18px] rounded-lg bg-white/15 hover:bg-white/25 !text-white !no-underline font-semibold text-[13px] border border-white/30 backdrop-blur-xs transition-all [touch-action:manipulation]"
              >
                <Layers className="w-3.5 h-3.5 text-orange-300 shrink-0" />
                <span>View 5-Phase Roadmap</span>
              </a>
            </div>

            {/* Bottom Key Value Strip */}
            <div className="pt-[18px] border-t border-white/15 grid grid-cols-3 gap-3 sm:gap-6 max-w-xl">
              {heroMetrics.map((m) => (
                <div key={m.value}>
                  <div className="text-base sm:text-lg font-extrabold text-[#ff6f3c] leading-tight">
                    {m.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-200 mt-0.5 leading-snug">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Lead Capture Form */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-[400px] rounded-2xl bg-white shadow-2xl border border-white/20 overflow-hidden">
              <ContactForm
                buttonText="Request Plant Assessment"
                compact={true}
                style={{ border: "none", boxShadow: "none" }}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
