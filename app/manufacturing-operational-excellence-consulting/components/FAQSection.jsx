"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";
import { opexFaqs } from "../data";

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggleFaq = (idx) => {
    setOpenIndex((prev) => (prev === idx ? null : idx));
  };

  return (
    <section
      id="opex-faqs"
      className="py-8 sm:py-10 lg:py-12 bg-slate-50/70 border-b border-slate-200"
    >
      <div className="max-w-7xl mx-auto px-[16px] sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-8">
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
            Operational Excellence <span className="text-[#ff5722]">FAQs</span>
          </h2>
          <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-[10px] mb-[10px] rounded-full" />
        </div>

        {/* Accessible Accordion List */}
        <div className="max-w-4xl mx-auto divide-y divide-slate-200 border-y border-slate-200 bg-white rounded-2xl px-[16px] sm:px-8 shadow-2xs">
          {opexFaqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => toggleFaq(idx)}
                  className="w-full min-h-[56px] text-left py-[16px] sm:py-[20px] flex items-center justify-between gap-[16px] cursor-pointer group [touch-action:manipulation]"
                >
                  <span className="text-sm sm:text-base lg:text-lg font-bold text-[#001730] group-hover:text-[#ff5722] transition-colors leading-snug">
                    {faq.question}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                      isOpen
                        ? "bg-orange-100 text-[#ff5722] rotate-180"
                        : "bg-slate-100 text-slate-500 group-hover:bg-slate-200"
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </span>
                </button>
                {isOpen && (
                  <div className="pb-[20px] pr-[16px] sm:pr-10 text-xs sm:text-sm lg:text-base text-slate-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
