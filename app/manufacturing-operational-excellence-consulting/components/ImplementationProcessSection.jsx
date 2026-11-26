"use client";

import React from "react";
import {
  Search,
  Compass,
  Wrench,
  Users,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ChevronRight,
} from "lucide-react";
import { opexRoadmapPhases } from "../data";

const phaseIcons = {
  Search,
  Compass,
  Wrench,
  Users,
  ShieldCheck,
};

export default function ImplementationProcessSection({ onOpenModal }) {
  return (
    <section
      id="implementation-process"
      className="py-8 sm:py-10 lg:py-12 bg-slate-50/70 border-b border-slate-200 scroll-mt-20"
    >
      <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8">
        {/* Compact Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
            Operational Excellence{" "}
            <span className="text-[#ff5722]">Implementation Process</span>
          </h2>
          <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
            5-phase transformation journey from plant diagnostics and Lean/TPM
            pilot execution to self-sustaining execution.
          </p>
        </div>

        {/* Desktop Stage Grouping Track (Hidden on mobile/tablet) */}
        <div className="hidden lg:grid grid-cols-5 gap-[16px] mb-[12px] px-[4px]">
          <div className="col-span-3 flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-[#0052cc]">
              <span>Stage 1 · Diagnostics, Alignment &amp; Pilot</span>
              <span className="text-slate-400 font-semibold">Phases 01–03</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#001730] to-[#0052cc]" />
          </div>

          <div className="col-span-2 flex flex-col gap-1.5">
            <div className="flex items-center justify-between text-[11px] font-extrabold uppercase tracking-wider text-[#ff5722]">
              <span>Stage 2 · Capability &amp; Sustenance</span>
              <span className="text-slate-400 font-semibold">Phases 04–05</span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-gradient-to-r from-[#ff5722] to-[#ff8a50]" />
          </div>
        </div>

        {/* 5-Phase Connected Infographic Flow */}
        <div className="relative">
          {/* Horizontal Connector Line behind step circles on desktop */}
          <div className="hidden lg:block absolute top-[38px] left-[10%] right-[10%] h-0.5 bg-slate-200 z-0" />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3.5 sm:gap-[16px] items-stretch relative z-10">
            {opexRoadmapPhases.map((item, idx) => {
              const Icon = phaseIcons[item.iconName] || Search;
              const isStageTwo = idx >= 3;

              return (
                <article
                  key={item.phase}
                  className="group bg-white rounded-2xl p-[16px] sm:p-[18px] border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between h-full relative"
                >
                  <div>
                    {/* Infographic Node Header: Step Badge + Icon + Connector Arrow */}
                    <div className="flex items-center justify-between gap-[8px] mb-[14px]">
                      <div className="flex items-center gap-2.5">
                        <div
                          className={`w-9 h-9 rounded-xl flex items-center justify-center font-mono font-extrabold text-xs text-white shadow-xs shrink-0 transition-colors ${
                            isStageTwo
                              ? "bg-[#ff5722] group-hover:bg-[#e64a19]"
                              : "bg-[#001730] group-hover:bg-[#0052cc]"
                          }`}
                        >
                          {item.phase}
                        </div>
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 border ${
                            isStageTwo
                              ? "bg-orange-50 text-[#ff5722] border-orange-200/80"
                              : "bg-blue-50 text-[#0052cc] border-blue-200/80"
                          }`}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                      </div>

                      {idx < opexRoadmapPhases.length - 1 && (
                        <ChevronRight className="hidden lg:block w-4 h-4 text-slate-300 group-hover:text-[#ff5722] transition-colors shrink-0" />
                      )}
                    </div>

                    {/* Mobile Stage Label */}
                    <div
                      className={`lg:hidden text-[10px] font-extrabold uppercase tracking-wider mb-[4px] ${
                        isStageTwo ? "text-[#ff5722]" : "text-[#0052cc]"
                      }`}
                    >
                      {item.stage}
                    </div>

                    {/* Concise Phase Title */}
                    <h3
                      className="m-0 font-extrabold tracking-tight mb-[12px]"
                      style={{ color: "#001730", fontSize: "15px", lineHeight: "21px" }}
                    >
                      {item.shortTitle}
                    </h3>

                    {/* Short Keyword Highlights */}
                    <ul className="space-y-1.5 m-0 mb-[16px] p-0 list-none">
                      {item.keywords.map((kw) => (
                        <li
                          key={kw}
                          className="flex items-start gap-[8px] text-slate-600 leading-snug"
                          style={{ fontSize: "12.5px" }}
                        >
                          <span
                            className={`w-1.5 h-1.5 rounded-full shrink-0 mt-1.5 ${
                              isStageTwo ? "bg-[#ff5722]" : "bg-[#0052cc]"
                            }`}
                          />
                          <span>{kw}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Compact Deliverable Output Bar */}
                  <div className="pt-2.5 border-t border-slate-100">
                    <div className="rounded-lg bg-slate-50 border border-slate-200/80 px-2.5 py-[8px] flex items-start gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <div className="min-w-0 leading-tight">
                        <span
                          className="block font-bold uppercase tracking-wider text-slate-400"
                          style={{ fontSize: "9.5px" }}
                        >
                          Output
                        </span>
                        <span
                          className="font-bold text-[#001730] block mt-0.5"
                          style={{ fontSize: "11.5px", lineHeight: "15px" }}
                        >
                          {item.shortDeliverable}
                        </span>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        {/* Compact Bottom Audit Callout */}
        <div className="mt-6 sm:mt-8 rounded-2xl bg-white border border-slate-200/90 shadow-2xs p-[16px] sm:px-[24px] sm:py-[16px] flex flex-col sm:flex-row items-center justify-between gap-[16px]">
          <div className="text-center sm:text-left">
            <h3
              className="font-bold m-0"
              style={{ color: "#001730", fontSize: "15px", lineHeight: "22px" }}
            >
              Start With a Phase-01 Plant Diagnostic Audit
            </h3>
            <p
              className="text-slate-600 mt-0.5 mb-0"
              style={{ fontSize: "13px" }}
            >
              Identify top OEE, WIP, and cost levers before committing to a full
              plant rollout.
            </p>
          </div>

          <button
            type="button"
            onClick={() => onOpenModal("Schedule Phase-01 Plant Audit")}
            className="w-full sm:w-auto shrink-0 h-[42px] inline-flex items-center justify-center gap-[8px] px-[20px] py-[10px] rounded-xl bg-[#001730] hover:bg-[#ff5722] active:scale-[0.98] !text-white font-bold shadow-xs transition-colors cursor-pointer whitespace-nowrap [touch-action:manipulation]"
            style={{ fontSize: "13.5px", lineHeight: "20px" }}
          >
            <span>Book Plant Audit</span>
            <ArrowRight className="w-4 h-4 shrink-0" />
          </button>
        </div>
      </div>
    </section>
  );
}
