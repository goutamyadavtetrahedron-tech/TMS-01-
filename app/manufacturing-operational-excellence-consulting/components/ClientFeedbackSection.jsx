"use client";

import React from "react";
import { Quote, Star } from "lucide-react";

const verifiedQuotes = [
  {
    name: "Mr. Raduno Agrawal",
    role: "Director",
    company: "Gopal Aromatics Pvt. Ltd.",
    quote:
      "On behalf of GAPL, we sincerely appreciate Tetrahedron Manufacturing Services for their excellent support and expertise throughout our project.",
  },
  {
    name: "Mr. Mohit Nayar",
    role: "Owner & Managing Director",
    company: "Modern Pipe Industries",
    quote:
      "M/S Tetrahedron Team was appointed as the Layout and Project Management Consultant. Their professionalism and technical insight helped us achieve strong project outcomes.",
  },
  {
    name: "Mr. Amit Goel",
    role: "Managing Director",
    company: "Edgetech Air Systems Pvt. Ltd.",
    quote:
      "I appreciate Tetrahedron's team dedication and structured consulting support that improved our plant efficiency.",
  },
];

export default function ClientFeedbackSection() {
  return (
    <section className="py-8 sm:py-10 lg:py-12 bg-slate-50/70 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
            Client&apos;s Heartfelt{" "}
            <span className="text-[#ff5722]">Feedback</span>
          </h2>
          <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed m-0">
            Tetrahedron has rapidly established a new standard in manufacturing
            consulting by consistently earning client trust through our
            dedication to excellence, delivering high-quality projects on time
            with superior results.
          </p>
        </div>

        {/* Verified Client Voices Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-[20px] lg:gap-[24px] items-stretch">
          {verifiedQuotes.map((item) => (
            <article
              key={item.name}
              className="group bg-white rounded-2xl p-[20px] sm:p-[24px] border border-slate-200/90 shadow-2xs hover:shadow-md hover:border-slate-300 transition-all duration-200 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center justify-between gap-[8px] mb-[16px]">
                  <div className="w-9 h-9 rounded-xl bg-orange-50 text-[#ff5722] border border-orange-100 flex items-center justify-center shrink-0">
                    <Quote className="w-4 h-4" />
                  </div>
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {[...Array(5)].map((_, sIdx) => (
                      <Star key={sIdx} className="w-3.5 h-3.5 fill-amber-400" />
                    ))}
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic m-0 mb-[20px]">
                  &ldquo;{item.quote}&rdquo;
                </p>
              </div>

              <div className="pt-[14px] border-t border-slate-100 flex items-center gap-[12px]">
                <div className="w-9 h-9 rounded-full bg-[#001730] text-white flex items-center justify-center font-bold text-xs shrink-0 group-hover:bg-[#ff5722] transition-colors">
                  {item.name.replace("Mr. ", "").split(" ").map((n) => n[0]).join("")}
                </div>
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[#001730] truncate">
                    {item.name}
                  </div>
                  <div className="text-xs text-slate-500 truncate">
                    {item.role} · <span className="font-semibold text-slate-700">{item.company}</span>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
