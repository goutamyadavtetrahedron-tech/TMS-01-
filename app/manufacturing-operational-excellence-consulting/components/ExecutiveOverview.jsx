"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import {
  TrendingUp,
  Clock,
  ShieldCheck,
  HardHat,
  IndianRupee,
  Users,
  ArrowUpRight,
} from "lucide-react";
import { opexImprovementAreas } from "../data";

const areaIcons = [
  TrendingUp,
  Clock,
  ShieldCheck,
  HardHat,
  IndianRupee,
  Users,
];

export default function ExecutiveOverview() {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8 space-y-6 sm:space-y-8">
        {/* Top Narrative Intro */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
            <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
              Operational Excellence{" "}
              <span className="text-[#ff5722]">Consulting</span>
            </h2>
            <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
          </div>

          <div className="bg-white rounded-2xl p-[20px] sm:p-6 lg:p-8 border border-slate-200/90 shadow-xs border-l-4 border-l-[#ff5722]">
            <div className="flex flex-col gap-[18px] text-slate-700 text-sm sm:text-base lg:text-[16px] leading-relaxed">
              <p className="m-0">
                Operational Excellence Consulting provides a holistic approach to
                help your organization achieve its desired goals. Tetrahedron
                deploys various tools and techniques that align the
                organization&apos;s culture, enable employees, and sustain all
                implemented initiatives. Manufacturing Operational Excellence
                programs are deployed across industry frameworks such as{" "}
                <strong className="text-[#001730] font-semibold">
                  Operational Excellence, World Class Manufacturing (WCM),{" "}
                  <Link
                    href="/tpm-consultants/"
                    className="text-[#0052cc] underline decoration-blue-300 hover:text-[#ff5722]"
                  >
                    Total Productive Maintenance (TPM)
                  </Link>
                  ,{" "}
                  <Link
                    href="/tqm-consultants/"
                    className="text-[#0052cc] underline decoration-blue-300 hover:text-[#ff5722]"
                  >
                    Total Quality Management (TQM)
                  </Link>
                </strong>
                , and{" "}
                <Link
                  href="/lean-manufacturing-consultants/"
                  className="text-[#0052cc] font-semibold underline decoration-blue-300 hover:text-[#ff5722]"
                >
                  Lean Manufacturing
                </Link>
                .
              </p>
              <p className="m-0">
                The main motive of operational excellence consulting is to reduce
                costs through structured improvements, driving measurable growth
                and competitive edge. By improving operational speed, agility,
                and responsiveness, Tetrahedron enables you to{" "}
                <strong className="text-[#001730] font-semibold">
                  grow your profitability (Bottom Line) five times faster than
                  your revenue (Top Line)
                </strong>{" "}
                with a sustainable, consultant-guided transformation approach.
              </p>
            </div>
          </div>
        </div>

        {/* 6 Key Improvement Areas Grid */}
        <div>
          <div className="mb-[14px]">
            <h3 className="text-xl sm:text-2xl font-extrabold text-[#001730] tracking-tight m-0">
              Core Operational Improvement Focus Areas
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[10px] sm:gap-[14px]">
            {opexImprovementAreas.map((area, idx) => {
              const Icon = areaIcons[idx % areaIcons.length];
              return (
                <Link
                  key={area.title}
                  href={area.href}
                  className="group bg-white rounded-xl p-[12px] sm:p-[14px] border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-[#001730]/35 hover:-translate-y-0.5 transition-all duration-200 flex flex-col justify-between h-full !no-underline"
                >
                  <div>
                    <div className="flex items-center justify-between gap-[8px] mb-[10px]">
                      <div className="flex items-center gap-[9px] min-w-0">
                        <div className="w-8 h-8 rounded-lg bg-[#001730] text-white flex items-center justify-center shrink-0 group-hover:bg-[#ff5722] transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h4
                          className="font-bold text-[#001730] group-hover:text-[#ff5722] transition-colors leading-snug m-0 truncate"
                          style={{ fontSize: "14px", lineHeight: "20px" }}
                        >
                          {area.title}
                        </h4>
                      </div>
                      <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-[#ff5722] shrink-0 transition-colors" />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {area.keywords?.map((kw) => (
                        <span
                          key={kw}
                          className="inline-flex items-center gap-1.5 px-[8px] py-[2px] rounded-md bg-slate-50 text-slate-700 text-[11px] font-medium border border-slate-200/80 group-hover:bg-slate-100/90 group-hover:text-[#001730] group-hover:border-slate-300 transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-[#ff5722] shrink-0" />
                          {kw}
                        </span>
                      ))}
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Skill Matrix Visual + Transformation Copy */}
        <div className="bg-white rounded-3xl p-[20px] sm:p-8 lg:p-10 border border-slate-200/90 shadow-xs">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
            {/* Left: Clean Skill Matrix Image */}
            <div className="lg:col-span-6">
              <div className="relative aspect-[16/9] w-full rounded-2xl overflow-hidden border border-slate-200 bg-slate-50 shadow-sm">
                <Image
                  src="/images/opex/workforce-skill-matrix.jpg"
                  alt="Shop-Floor Workforce Skill Matrix Competency Dashboard"
                  fill
                  sizes="(max-width: 1024px) 100vw, 560px"
                  className="object-cover object-top"
                />
              </div>
            </div>

            {/* Right: Transformation Narrative */}
            <div className="lg:col-span-6">
              <div className="flex flex-col gap-[20px] text-slate-600 text-sm sm:text-base lg:text-[16px] leading-relaxed">
                <p className="m-0">
                  To stay ahead of competitors and drive desired business
                  outcomes, companies must imagine their operations and
                  processes holistically in response to evolving marketplace
                  competition and digital technology disruption.
                </p>
                <p className="m-0">
                  Our Operational Excellence Services help organizations
                  overcome challenges by developing and deploying top-tier
                  shop-floor skills, clear daily management boards, and
                  measurable accountability. As a lean manufacturing
                  consultant, we play a pivotal role in successful business
                  transformations.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
