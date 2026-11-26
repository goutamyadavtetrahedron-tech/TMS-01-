"use client";

import React from "react";
import { CheckCircle2, ArrowRight } from "lucide-react";
import { opexComparisonRows } from "../data";

export default function ComparisonSection({ onOpenModal }) {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
            Operational Excellence{" "}
            <span className="text-[#ff5722]">vs.</span> Process Improvement
          </h2>
          <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
          {/* Left: Comparison Table (md+) & Card List (<md) */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Desktop & Tablet Table */}
            <div className="hidden md:block rounded-2xl overflow-hidden border border-slate-200 shadow-sm bg-white h-full">
              <table className="w-full h-full text-left border-collapse">
                <thead>
                  <tr>
                    <th className="bg-[#001730] text-white font-bold text-xs lg:text-sm p-[16px] w-[24%] border-b border-slate-800">
                      Dimension
                    </th>
                    <th className="bg-[#00265b] text-white font-bold text-xs lg:text-sm p-[16px] w-[38%] border-b border-slate-800 border-l border-white/10">
                      Operational Excellence
                    </th>
                    <th className="bg-slate-100 text-[#001730] font-bold text-xs lg:text-sm p-[16px] w-[38%] border-b border-slate-200 border-l border-slate-200">
                      Process Improvement
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200/80 text-xs lg:text-sm">
                  {opexComparisonRows.map((row, idx) => (
                    <tr
                      key={row.dimension}
                      className={idx % 2 === 1 ? "bg-slate-50/60" : "bg-white"}
                    >
                      <td className="p-3.5 lg:p-[16px] font-bold text-[#001730] align-top">
                        {row.dimension}
                      </td>
                      <td className="p-3.5 lg:p-[16px] text-slate-900 font-medium bg-blue-50/25 border-l border-slate-200/70 align-top">
                        <div className="flex items-start gap-[8px]">
                          <CheckCircle2 className="w-4 h-4 text-[#ff5722] shrink-0 mt-0.5" />
                          <span>{row.opex}</span>
                        </div>
                      </td>
                      <td className="p-3.5 lg:p-[16px] text-slate-600 border-l border-slate-200/70 align-top">
                        {row.process}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Stacked Comparison Cards (Zero Table Cramming) */}
            <div className="md:hidden space-y-3">
              {opexComparisonRows.map((row) => (
                <div
                  key={row.dimension}
                  className="rounded-xl border border-slate-200 bg-white p-[16px] shadow-2xs space-y-2.5"
                >
                  <div className="text-xs font-extrabold uppercase tracking-wider text-[#ff5722]">
                    {row.dimension}
                  </div>
                  <div className="p-2.5 rounded-lg bg-blue-50/60 border border-blue-100">
                    <div className="text-[11px] font-bold text-[#001730] uppercase tracking-wide mb-0.5">
                      Operational Excellence
                    </div>
                    <div className="text-sm font-semibold text-slate-900">
                      {row.opex}
                    </div>
                  </div>
                  <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200/80">
                    <div className="text-[11px] font-bold text-slate-500 uppercase tracking-wide mb-0.5">
                      Process Improvement
                    </div>
                    <div className="text-sm text-slate-700">{row.process}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Editorial Guidance Panel (Equal Height with Table) */}
          <div className="lg:col-span-5 flex flex-col">
            <div className="bg-slate-50 rounded-2xl p-[20px] sm:p-7 border border-slate-200/90 shadow-xs flex flex-col justify-between gap-[20px] h-full">
              <div className="flex flex-col gap-[16px]">
                <h3
                  className="font-extrabold tracking-tight leading-snug m-0"
                  style={{ color: "#001730", fontSize: "20px", lineHeight: "26px" }}
                >
                  Kaizen Events vs. Plant-Wide Transformation
                </h3>

                <p className="text-sm text-slate-600 leading-relaxed m-0">
                  Most of the time, organizations confuse these two terms and
                  remain under the false impression of driving Operational
                  Excellence while only implementing localized Process
                  Improvement Kaizens.
                </p>

                <p className="text-sm font-semibold text-[#001730] leading-relaxed m-0">
                  So what should the organization go for: A Kaizen / Improvement
                  Program or an Operational Excellence Program?
                </p>

                {/* Highlighted Answer Callout */}
                <div className="relative rounded-xl bg-white p-[16px] border border-slate-200 shadow-2xs overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-[#ff5722]" />
                  <p className="text-sm font-semibold text-[#001730] leading-relaxed m-0 pl-[6px]">
                    The answer is simple &rarr; Both of these are required with
                    the right context and requirement.
                  </p>
                </div>

                {/* Structured Quick Takeaways */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-[10px]">
                  <div className="rounded-xl bg-white p-[12px] border border-slate-200/90">
                    <div className="text-xs font-extrabold text-[#ff5722] uppercase tracking-wide mb-[4px]">
                      Kaizen Events
                    </div>
                    <p className="text-xs text-slate-600 leading-snug m-0">
                      Targeted, fast wins for localized bottlenecks &amp; defects.
                    </p>
                  </div>
                  <div className="rounded-xl bg-white p-[12px] border border-slate-200/90">
                    <div className="text-xs font-extrabold text-[#001730] uppercase tracking-wide mb-[4px]">
                      OpEx Program
                    </div>
                    <p className="text-xs text-slate-600 leading-snug m-0">
                      Plant-wide culture &amp; sustained PQCDSM growth.
                    </p>
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenModal("Evaluate Your OpEx Readiness")}
                className="w-full h-[44px] inline-flex items-center justify-center gap-[8px] px-[20px] py-[10px] rounded-xl bg-[#001730] hover:bg-[#ff5722] active:scale-[0.98] !text-white font-bold shadow-sm transition-colors cursor-pointer [touch-action:manipulation]"
                style={{ fontSize: "13.5px", lineHeight: "20px" }}
              >
                <span>Assess Your Plant Maturity</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
