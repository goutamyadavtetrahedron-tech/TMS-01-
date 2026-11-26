"use client";

import React from "react";
import { CheckCircle2, ArrowRight, Phone } from "lucide-react";
import { opexBenefits } from "../data";

export default function BenefitsAndClientsSection({ onOpenModal }) {
  return (
    <>
      {/* Benefits & High-Contrast Conversion Card */}
      <section className="py-8 sm:py-10 lg:py-12 bg-slate-50/70 border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
              Benefits of{" "}
              <span className="text-[#ff5722]">Operational Excellence</span>{" "}
              Consulting
            </h2>
            <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
          </div>

          <div className="rounded-2xl bg-[#001730] text-white p-[20px] sm:p-[28px] lg:p-[32px] shadow-lg border border-slate-800 relative overflow-hidden">
            <div className="absolute -right-12 -top-12 w-64 h-64 rounded-full bg-[#ff5722]/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-[20px] lg:gap-[32px] items-center">
              {/* Left: Clean White Checklist Panel */}
              <div className="lg:col-span-7 bg-white text-slate-900 rounded-xl p-[16px] sm:p-[20px] shadow-xs">
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-[12px] m-0 p-0 list-none">
                  {opexBenefits.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-[8px] text-xs sm:text-[13.5px] font-semibold text-[#001730] leading-snug"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#ff5722] shrink-0 mt-0.5" />
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Right: High-Contrast Compact Conversion CTA */}
              <div className="lg:col-span-5 text-center lg:text-left space-y-3">
                <h3
                  className="font-extrabold leading-snug m-0"
                  style={{ color: "#ffffff", fontSize: "20px", lineHeight: "26px" }}
                >
                  Drive Operational Excellence in Your Plant
                </h3>
                <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed m-0">
                  Connect with our consulting engineers for a tailored
                  productivity, cost-reduction, and OEE roadmap.
                </p>

                {/* Symmetrically Sized Action Buttons */}
                <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-[12px] pt-[4px]">
                  <button
                    type="button"
                    onClick={() => onOpenModal("Talk to Our Expert")}
                    className="w-full sm:w-[215px] h-[44px] inline-flex items-center justify-center gap-[8px] px-[16px] py-[10px] rounded-xl bg-gradient-to-r from-[#ff5722] to-[#ff6f00] hover:from-[#f4511e] hover:to-[#ff5722] active:scale-[0.98] !text-white font-bold whitespace-nowrap shadow-md transition-all cursor-pointer [touch-action:manipulation]"
                    style={{ fontSize: "13.5px", lineHeight: "20px" }}
                  >
                    <span>Talk to Our Expert</span>
                    <ArrowRight className="w-4 h-4 shrink-0" />
                  </button>

                  <a
                    href="tel:+918984189814"
                    className="w-full sm:w-[215px] h-[44px] inline-flex items-center justify-center gap-[8px] px-[16px] py-[10px] rounded-xl bg-white !text-[#001730] !no-underline hover:bg-orange-50 active:scale-[0.98] font-bold whitespace-nowrap shadow-md transition-all [touch-action:manipulation]"
                    style={{ fontSize: "13.5px", lineHeight: "20px" }}
                  >
                    <Phone className="w-4 h-4 text-[#ff5722] shrink-0" />
                    <span>+91-8984189814</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Clients Section */}
      <section className="py-8 sm:py-10 lg:py-12 bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
              Our <span className="text-[#ff5722]">Clients</span>
            </h2>
            <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
            <p className="text-xs sm:text-sm text-slate-600 m-0">
              Trusted by leading Indian and global manufacturers across
              automotive, metals, pharmaceuticals, engineering, and FMCG.
            </p>
          </div>

          <div className="w-full max-w-6xl xl:max-w-7xl mx-auto">
            <img
              src="/assets/images/client.jpg"
              alt="Tetrahedron Clients including Romsons, JBM, Hero Motors, L&T, Continental Carbon, Fenesta, APL Apollo, Carrier, and more"
              className="w-full h-auto object-contain mx-auto block"
            />
          </div>
        </div>
      </section>
    </>
  );
}
