"use client";

import React from "react";
import Image from "next/image";

export default function IndustriesServedSection() {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
            Serving These{" "}
            <span className="text-[#ff5722]">Manufacturing Industries</span>
          </h2>
          <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
        </div>

        {/* Show image directly without any enclosing whitebox component */}
        <div className="w-full max-w-5xl lg:max-w-6xl mx-auto">
          <Image
            src="/images/opex/manufacturing-industries-served-sectors.webp"
            alt="Manufacturing Industries Served by Tetrahedron Operational Excellence Consulting: Automotive, Heavy Engineering, Chemical, Steel Wire, Electronics, Paper, Electric Vehicle, TMT Bars, Consumer Durables, Casting & Forging, Surgical Disposables, Agricultural Equipment, Elevators, UPVC Door & Window, and Heavy Fabrication"
            width={1638}
            height={794}
            sizes="(max-width: 1024px) 100vw, 1152px"
            className="w-full h-auto object-contain block mx-auto"
          />
        </div>
      </div>
    </section>
  );
}
