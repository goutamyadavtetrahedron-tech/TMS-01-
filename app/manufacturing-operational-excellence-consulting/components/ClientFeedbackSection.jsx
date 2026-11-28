"use client";

import React, { useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay } from "swiper/modules";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

import "swiper/css";

const verifiedQuotes = [
  {
    name: "Mr. Bharat Soni",
    role: "CEO",
    company: "Meenakshi Polymers Pvt. Ltd.",
    badge: "Productivity & Lean",
    quote:
      "I, Bharat Soni, commend the Tetrahedron team for their successful management consulting project on 'Productivity Improvement through Manufacturing Excellence' at Meenakshi Polymers Pvt. Ltd. - Binola Plant. A great example of collaborative success and learning.",
  },
  {
    name: "Mr. B.S. Sharma",
    role: "Executive Director",
    company: "Electrotherm (India) Ltd.",
    badge: "Safety & ISO 45001",
    quote:
      "I, B.S. Sharma from Electrotherm (India) Ltd., commend Tetrahedron for the successful completion of the KAVACH (ISO 45001:2018) Project at our Steel Division in Gujarat. This joint collaboration has enhanced our safety culture, reducing non-conformities. Thanks to Team Tetrahedron for their dedication.",
  },
  {
    name: "Mr. Ritesh Ghiya",
    role: "CEO",
    company: "New Allenberry Works",
    badge: "Energy & Cost Reduction",
    quote:
      "The Tetrahedron team analyzed our utility bills, inspected the equipment and machinery used for production, and strategized energy plans to limit energy waste and costs. We appreciate the Tetrahedron team for their dedication.",
  },
  {
    name: "Mr. C. Saravanan",
    role: "Production Head",
    company: "Juken Uniproducts Pvt. Ltd.",
    badge: "DOJO & Skilling",
    quote:
      "I, C. Saravanan from Juken Uniproducts Pvt. Ltd., commend the Tetrahedron team for successfully implementing the JUDOJO (DOJO Centre) at our Noida plant. This collaborative effort in designing and setting up the center was exemplary. Thanks to Tetrahedron for their hard work. Eagerly anticipating future collaborations with Tetrahedron.",
  },
];

// Duplicate list for infinite smooth looping in Swiper when slidesPerView = 3
const sliderData = [...verifiedQuotes, ...verifiedQuotes];

export default function ClientFeedbackSection() {
  const swiperRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.slideNext();
    }
  };

  const currentQuoteIndex = activeIndex % verifiedQuotes.length;

  return (
    <section className="py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-slate-50/70 via-white to-slate-50/50 border-b border-slate-200 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-orange-50 border border-orange-100/80 text-[#ff5722] text-xs font-semibold tracking-wide uppercase mb-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#ff5722] animate-pulse" />
            Verified Leadership Endorsements
          </div>
          <h2 className="text-2xl sm:text-3xl lg:text-[34px] font-extrabold text-[#001730] tracking-tight leading-tight m-0">
            Client&apos;s Heartfelt{" "}
            <span className="text-[#ff5722]">Feedback</span>
          </h2>
          <div className="w-16 h-1 bg-[#ff5722] mx-auto mt-2.5 mb-3 rounded-full" />
          <p className="text-xs sm:text-sm text-slate-600 leading-relaxed max-w-2xl mx-auto m-0">
            Tetrahedron has established a high standard in manufacturing
            consulting by earning client trust through our dedication to operational
            excellence, on-time delivery, and measurable ROI.
          </p>
        </div>

        {/* Carousel Container with Side-by-Side Floating Nav Arrows */}
        <div className="relative px-0 sm:px-3 lg:px-5">
          {/* Left Arrow Button (Floats on left side) */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous testimonial"
            className="hidden sm:flex absolute -left-3 sm:-left-4 lg:-left-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white text-slate-700 hover:text-white hover:bg-[#ff5722] border border-slate-200/90 shadow-md hover:shadow-lg hover:border-[#ff5722] items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#ff5722]/30 active:scale-95"
          >
            <ChevronLeft className="w-5 h-5 stroke-[2.25]" />
          </button>

          {/* Right Arrow Button (Floats on right side) */}
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next testimonial"
            className="hidden sm:flex absolute -right-3 sm:-right-4 lg:-right-6 top-1/2 -translate-y-1/2 z-20 w-11 h-11 rounded-full bg-white text-slate-700 hover:text-white hover:bg-[#ff5722] border border-slate-200/90 shadow-md hover:shadow-lg hover:border-[#ff5722] items-center justify-center transition-all duration-200 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#ff5722]/30 active:scale-95"
          >
            <ChevronRight className="w-5 h-5 stroke-[2.25]" />
          </button>

          {/* Swiper Slider */}
          <Swiper
            modules={[Autoplay]}
            onBeforeInit={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSwiper={(swiper) => {
              swiperRef.current = swiper;
            }}
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex);
            }}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: {
                slidesPerView: 2,
                spaceBetween: 20,
              },
              1024: {
                slidesPerView: 3,
                spaceBetween: 24,
              },
            }}
            loop={true}
            speed={600}
            autoplay={{
              delay: 4500,
              disableOnInteraction: false,
              pauseOnMouseEnter: true,
            }}
            className="py-2"
          >
            {sliderData.map((item, idx) => {
              const initials = item.name
                .replace("Mr. ", "")
                .split(" ")
                .filter(Boolean)
                .map((n) => n[0])
                .join("");

              return (
                <SwiperSlide key={`${item.name}-${idx}`} className="h-auto flex">
                  <article className="w-full group bg-white rounded-2xl p-6 sm:p-7 border border-slate-200/90 shadow-xs hover:shadow-xl hover:border-orange-200/80 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
                    {/* Subtle Top Accent Bar on Hover */}
                    <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-400 to-[#ff5722] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                    <div>
                      {/* Card Header: Quote Icon, Pillar Badge, Rating */}
                      <div className="flex items-center justify-between gap-3 mb-5">
                        <div className="flex items-center gap-2.5">
                          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-50 to-orange-100/70 text-[#ff5722] border border-orange-200/60 flex items-center justify-center shrink-0 shadow-2xs group-hover:scale-105 transition-transform">
                            <Quote className="w-4 h-4 fill-orange-200/40" />
                          </div>
                          {item.badge && (
                            <span className="text-[11px] font-semibold tracking-wide text-slate-500 bg-slate-100 px-2.5 py-0.5 rounded-md border border-slate-200/60">
                              {item.badge}
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-0.5 text-amber-400 bg-amber-50/60 px-2 py-1 rounded-md border border-amber-200/50">
                          {[...Array(5)].map((_, sIdx) => (
                            <Star
                              key={sIdx}
                              className="w-3.5 h-3.5 fill-amber-400 text-amber-400"
                            />
                          ))}
                        </div>
                      </div>

                      {/* Quote Text */}
                      <p className="text-xs sm:text-[13px] text-slate-700 leading-relaxed italic m-0 mb-6 line-clamp-6 group-hover:text-slate-900 transition-colors">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>

                    {/* Author & Company Profile */}
                    <div className="pt-4 border-t border-slate-100 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#001730] text-white flex items-center justify-center font-bold text-xs shrink-0 shadow-xs group-hover:bg-[#ff5722] group-hover:shadow-orange-200 transition-all duration-300">
                        {initials}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-[#001730] truncate group-hover:text-[#ff5722] transition-colors">
                          {item.name}
                        </div>
                        <div className="text-xs text-slate-500 truncate">
                          {item.role} ·{" "}
                          <span className="font-semibold text-slate-700">
                            {item.company}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                </SwiperSlide>
              );
            })}
          </Swiper>

          {/* Mobile Side-by-Side Arrow Controls (Only visible on small screens below sm) */}
          <div className="flex sm:hidden items-center justify-center gap-3 mt-6">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous testimonial"
              className="w-10 h-10 rounded-full bg-white text-slate-700 border border-slate-200 shadow-xs flex items-center justify-center active:scale-95"
            >
              <ChevronLeft className="w-4 h-4 stroke-[2.25]" />
            </button>
            <span className="text-xs font-semibold text-slate-600 px-3">
              {currentQuoteIndex + 1} of {verifiedQuotes.length}
            </span>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next testimonial"
              className="w-10 h-10 rounded-full bg-white text-slate-700 border border-slate-200 shadow-xs flex items-center justify-center active:scale-95"
            >
              <ChevronRight className="w-4 h-4 stroke-[2.25]" />
            </button>
          </div>
        </div>

        {/* Clean, Modern Bottom Indicator (Replaced ugly dots with sleek pill indicators) */}
        <div className="hidden sm:flex items-center justify-center gap-2 mt-8">
          {verifiedQuotes.map((q, qIdx) => {
            const isActive = qIdx === currentQuoteIndex;
            return (
              <button
                key={q.name}
                type="button"
                onClick={() => {
                  if (swiperRef.current) {
                    swiperRef.current.slideToLoop(qIdx);
                  }
                }}
                aria-label={`Go to slide ${qIdx + 1} - ${q.name}`}
                className={`transition-all duration-300 rounded-full cursor-pointer h-2 ${
                  isActive
                    ? "w-8 bg-[#ff5722] shadow-xs shadow-orange-300"
                    : "w-2 bg-slate-300 hover:bg-slate-400"
                }`}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
