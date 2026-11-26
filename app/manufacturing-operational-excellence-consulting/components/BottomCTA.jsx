"use client";

import React from "react";
import { ArrowRight, Phone } from "lucide-react";

export default function BottomCTA({ onOpenModal }) {
  return (
    <section className="relative overflow-hidden pt-6 pb-6 sm:py-8 bg-[#001730] text-white border-t border-white/10 border-b border-slate-800/80">
      {/* Subtle Ambient Radial Glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[120px] bg-[#ff5722]/10 blur-[80px] pointer-events-none" />

      <div className="relative max-w-2xl mx-auto px-[16px] sm:px-6 text-center space-y-3 sm:space-y-3.5">
        {/* Compact Headline */}
        <h2
          className="font-extrabold tracking-tight leading-snug m-0"
          style={{ color: "#ffffff", fontSize: "26px", lineHeight: "34px" }}
        >
          Ready to Transform Your{" "}
          <span className="text-[#ff5722]">Manufacturing Operations?</span>
        </h2>

        {/* Compact Paragraph */}
        <p className="text-xs sm:text-[13px] text-slate-300 max-w-lg mx-auto leading-relaxed m-0">
          Partner with Tetrahedron&apos;s operational excellence consultants to
          cut waste, elevate OEE, and build a sustainable competitive edge.
        </p>

        {/* Equal-Sized Action Buttons */}
        <div className="pt-1.5 flex flex-col sm:flex-row items-center justify-center gap-[12px]">
          {/* Primary CTA */}
          <button
            type="button"
            onClick={() => onOpenModal?.("Schedule an OpEx Assessment")}
            className="w-full sm:w-[260px] h-[44px] inline-flex items-center justify-center gap-[8px] px-[16px] py-[10px] rounded-xl bg-gradient-to-r from-[#ff5722] to-[#ff6f00] hover:from-[#f4511e] hover:to-[#ff5722] active:scale-[0.98] !text-white font-bold whitespace-nowrap shadow-md transition-all cursor-pointer [touch-action:manipulation]"
            style={{ fontSize: "13.5px", lineHeight: "20px" }}
          >
            <span>Schedule a Plant Assessment</span>
            <ArrowRight className="w-4 h-4 text-white shrink-0" />
          </button>

          {/* Secondary CTA - Exactly Same Dimensions */}
          <a
            href="tel:+918984189814"
            className="w-full sm:w-[260px] h-[44px] inline-flex items-center justify-center gap-[8px] px-[16px] py-[10px] rounded-xl bg-white !text-[#001730] !no-underline hover:bg-orange-50 active:scale-[0.98] font-bold whitespace-nowrap shadow-md transition-all duration-200 cursor-pointer [touch-action:manipulation]"
            style={{ fontSize: "13.5px", lineHeight: "20px" }}
          >
            <Phone className="w-4 h-4 text-[#ff5722] shrink-0" />
            <span>Call +91-8984189814</span>
          </a>
        </div>
      </div>
    </section>
  );
}
