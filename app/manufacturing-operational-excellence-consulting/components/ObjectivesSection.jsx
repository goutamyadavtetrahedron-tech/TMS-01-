"use client";

import React from "react";
import Image from "next/image";
import { opexObjectives } from "../data";

export default function ObjectivesSection() {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
            Objective of Operational Excellence in{" "}
            <span className="text-[#ff5722]">Manufacturing</span>
          </h2>
          <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
        </div>

        {/* 3 Simple Image + Title + Keywords Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {opexObjectives.map((item) => (
            <div key={item.title} className="group flex flex-col">
              {/* Clean 16:9 Landscape Image Container */}
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm bg-slate-100 group-hover:shadow-md transition-all duration-300">
                <Image
                  src={item.image}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              {/* Title Bar with Guaranteed White Text */}
              <div className="mt-[14px] sm:mt-[16px] text-center">
                <div className="py-[10px] sm:py-[12px] px-[16px] rounded-xl bg-[#001730] shadow-xs group-hover:bg-[#ff5722] transition-colors duration-200 flex items-center justify-center">
                  <h3
                    className="m-0 font-extrabold tracking-tight"
                    style={{ color: "#ffffff", fontSize: "16px", lineHeight: "22px" }}
                  >
                    {item.title}
                  </h3>
                </div>
              </div>

              {/* Keywords Pills */}
              <div className="mt-[12px] flex flex-wrap items-center justify-center gap-1.5">
                {item.keywords?.map((kw) => (
                  <span
                    key={kw}
                    className="inline-flex items-center gap-1.5 px-[10px] py-[4px] rounded-md bg-slate-50 text-slate-700 text-xs font-semibold border border-slate-200/90 shadow-2xs group-hover:bg-slate-100/90 group-hover:border-slate-300 transition-colors"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#ff5722] shrink-0" />
                    {kw}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
