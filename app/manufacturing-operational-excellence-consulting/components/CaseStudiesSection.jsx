"use client";

import React from "react";
import Link from "next/link";
import {
  AlertCircle,
  Wrench,
  CheckCircle2,
  ArrowRight,
  FileText,
} from "lucide-react";
import { opexCaseStudies } from "../data";

export default function CaseStudiesSection({ onOpenModal }) {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-4xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-xl sm:text-2xl md:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0 whitespace-normal md:whitespace-nowrap">
            Case Study: Real-World{" "}
            <span className="text-[#ff5722]">Operational Excellence</span>{" "}
            Examples
          </h2>
          <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
        </div>

        {/* 2 Case Study Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8 items-stretch">
          {opexCaseStudies.map((study) => (
            <article
              key={study.title}
              className="bg-slate-50/70 rounded-2xl p-6 sm:p-8 border border-slate-200/90 shadow-xs hover:shadow-md transition-all flex flex-col justify-between h-full relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-[#001730] via-[#ff5722] to-[#0052cc]" />

              <div className="space-y-5">
                {/* Header (aligned min-height, protected font size) */}
                <div className="min-h-[4.75rem] flex flex-col justify-start">
                  <h3
                    className="font-extrabold tracking-tight leading-snug m-0"
                    style={{ color: "#001730", fontSize: "18px", lineHeight: "24px" }}
                  >
                    {study.title}
                  </h3>
                  <p
                    className="font-semibold text-slate-500 mt-[4px] mb-0"
                    style={{ fontSize: "13px" }}
                  >
                    ({study.client})
                  </p>
                </div>

                {/* Challenges */}
                <div className="bg-white rounded-xl p-[16px] sm:p-[20px] border border-slate-200/80">
                  <div className="flex items-center gap-[8px] mb-[10px]">
                    <AlertCircle className="w-4 h-4 text-rose-700 shrink-0" />
                    <span
                      className="font-extrabold uppercase tracking-wider text-rose-700 m-0"
                      style={{ fontSize: "12px" }}
                    >
                      Challenges
                    </span>
                  </div>
                  <ul className="space-y-1.5 m-0 p-0 list-none">
                    {study.challenges.map((c, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-[8px] text-slate-700 leading-relaxed"
                        style={{ fontSize: "13px" }}
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0 mt-[8px]" />
                        <span>{c}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Approach */}
                <div className="bg-white rounded-xl p-[16px] sm:p-[20px] border border-slate-200/80">
                  <div className="flex items-center gap-[8px] mb-[8px]">
                    <Wrench className="w-4 h-4 text-[#0052cc] shrink-0" />
                    <span
                      className="font-extrabold uppercase tracking-wider text-[#0052cc] m-0"
                      style={{ fontSize: "12px" }}
                    >
                      Tetrahedron Approach
                    </span>
                  </div>
                  <p
                    className="text-slate-700 leading-relaxed m-0"
                    style={{ fontSize: "13px" }}
                  >
                    {study.approach}
                  </p>
                </div>

                {/* Results */}
                <div className="bg-emerald-50/70 rounded-xl p-[16px] sm:p-[20px] border border-emerald-200/80">
                  <div className="flex items-center gap-[8px] mb-[10px]">
                    <CheckCircle2 className="w-4 h-4 text-emerald-800 shrink-0" />
                    <span
                      className="font-extrabold uppercase tracking-wider text-emerald-800 m-0"
                      style={{ fontSize: "12px" }}
                    >
                      Measurable Results
                    </span>
                  </div>
                  <ul className="space-y-1.5 m-0 p-0 list-none">
                    {study.results.map((r, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-[8px] font-semibold text-emerald-950 leading-relaxed"
                        style={{ fontSize: "13px" }}
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Dual Action Footer - Identical Single-Line Button Sizing */}
        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-[12px]">
          <button
            type="button"
            onClick={() => onOpenModal("Read More Case Studies")}
            className="w-full sm:w-[250px] min-h-[44px] inline-flex items-center justify-center gap-[8px] px-[20px] py-[10px] rounded-xl bg-gradient-to-r from-[#ff5722] to-[#ff6f00] hover:from-[#f4511e] hover:to-[#ff5722] active:scale-[0.98] !text-white font-bold whitespace-nowrap shadow-md transition-all cursor-pointer [touch-action:manipulation]"
            style={{ fontSize: "13.5px" }}
          >
            <FileText className="w-4 h-4 shrink-0" />
            <span>Request More Case Studies</span>
          </button>

          <Link
            href="/case-studies/"
            className="w-full sm:w-[250px] min-h-[44px] inline-flex items-center justify-center gap-[8px] px-[20px] py-[10px] rounded-xl bg-[#001730] hover:bg-[#00265b] active:scale-[0.98] !text-white !no-underline font-bold whitespace-nowrap shadow-md transition-all [touch-action:manipulation]"
            style={{ fontSize: "13.5px" }}
          >
            <span>Explore All Case Studies</span>
            <ArrowRight className="w-4 h-4 text-[#ff5722] shrink-0" />
          </Link>
        </div>
      </div>
    </section>
  );
}
