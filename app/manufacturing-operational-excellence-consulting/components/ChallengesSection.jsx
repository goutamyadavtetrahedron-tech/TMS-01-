"use client";

import React from "react";
import {
  TrendingUp,
  Truck,
  Users,
  SlidersHorizontal,
  Cpu,
  ArrowRight,
} from "lucide-react";
import { opexChallenges } from "../data";

const iconMap = {
  TrendingUp,
  Truck,
  Users,
  SlidersHorizontal,
  Cpu,
};

const accentStyles = {
  orange: {
    iconBg: "bg-orange-50 text-[#ff5722] border-orange-200/80 group-hover:bg-[#ff5722] group-hover:text-white",
  },
  blue: {
    iconBg: "bg-blue-50 text-[#0052cc] border-blue-200/80 group-hover:bg-[#0052cc] group-hover:text-white",
  },
  emerald: {
    iconBg: "bg-emerald-50 text-emerald-700 border-emerald-200/80 group-hover:bg-emerald-600 group-hover:text-white",
  },
  amber: {
    iconBg: "bg-amber-50 text-amber-700 border-amber-200/80 group-hover:bg-amber-600 group-hover:text-white",
  },
  indigo: {
    iconBg: "bg-indigo-50 text-indigo-700 border-indigo-200/80 group-hover:bg-indigo-600 group-hover:text-white",
  },
};

export default function ChallengesSection({ onOpenModal }) {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
            Key Challenges in Implementing an
            <br className="hidden sm:inline" />{" "}
            <span className="text-[#ff5722]">Operational Excellence Strategy</span>
          </h2>
          <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
            Manufacturing companies have been facing significant challenges for
            their survival while implementing an operational excellence strategy
            in these areas:
          </p>
        </div>

        {/* Compact 5-Row Challenge List */}
        <div className="max-w-5xl mx-auto space-y-2.5">
          {opexChallenges.map((challenge) => {
            const Icon = iconMap[challenge.iconName] || TrendingUp;
            const theme = accentStyles[challenge.accent] || accentStyles.orange;

            return (
              <div
                key={challenge.id}
                className="group bg-white rounded-xl px-[16px] py-[12px] sm:px-[20px] sm:py-[14px] border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col sm:flex-row sm:items-center gap-[10px] sm:gap-[16px]"
              >
                {/* Left: Number + Icon + Title (Guaranteed Single-Line Fit) */}
                <div className="flex items-center gap-[12px] sm:w-[390px] shrink-0">
                  <span
                    className="font-extrabold text-slate-400 tabular-nums w-[20px] shrink-0"
                    style={{ fontSize: "13px" }}
                  >
                    {challenge.id}
                  </span>
                  <div
                    className={`w-9 h-9 rounded-lg border flex items-center justify-center shrink-0 transition-colors duration-200 ${theme.iconBg}`}
                  >
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3
                    className="m-0 font-bold tracking-tight truncate whitespace-nowrap"
                    style={{ color: "#001730", fontSize: "15px", lineHeight: "20px" }}
                  >
                    {challenge.title}
                  </h3>
                </div>

                {/* Right: Description */}
                <p
                  className="m-0 text-slate-600 sm:border-l sm:border-slate-200 sm:pl-[16px] flex-1 leading-snug"
                  style={{ fontSize: "13px", lineHeight: "19px" }}
                >
                  {challenge.description}
                </p>
              </div>
            );
          })}

          {/* 6th Card Moved Below as Full-Width Horizontal Strategy Banner */}
          <div className="!mt-[14px] bg-gradient-to-r from-[#001730] via-[#002244] to-[#001428] text-white rounded-xl px-[16px] py-[14px] sm:px-[24px] sm:py-[16px] border border-slate-700/80 shadow-md flex flex-col md:flex-row md:items-center justify-between gap-[14px] relative overflow-hidden">
            <div className="absolute -right-8 -top-8 w-32 h-32 rounded-full bg-[#ff5722]/15 blur-2xl pointer-events-none" />
            <p
              className="relative z-10 text-slate-200 font-normal m-0 max-w-2xl leading-snug"
              style={{ fontSize: "13px", lineHeight: "19px" }}
            >
              Though these challenges are external factors, the way to remain
              sustainable is by a{" "}
              <strong className="text-white font-semibold">
                structured manufacturing operations strategy consulting approach
              </strong>
              .
            </p>

            <button
              type="button"
              onClick={() =>
                onOpenModal("Discuss Your Operational Strategy")
              }
              className="relative z-10 shrink-0 min-h-[38px] inline-flex items-center justify-center gap-[8px] px-[20px] py-[8px] rounded-lg bg-gradient-to-r from-[#ff5722] to-[#ff6f00] hover:from-[#f4511e] hover:to-[#ff5722] active:scale-[0.98] text-white font-bold shadow-sm transition-all cursor-pointer [touch-action:manipulation]"
              style={{ fontSize: "13px" }}
            >
              <span>Build Your OpEx Strategy</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
