"use client";

import ModernLayout from "@/components/layout/ModernLayout";
import { useState } from "react";
import ContactFormModal from "@/components/ContactFormModal";
import { getTrackingContext, savePreFilledEmail, trackEvent } from "@/lib/tracking";
import { Quote, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    name: "James Anderson",
    role: "Software Engineer",
    image: "/assets/images/testimonial/testimonial-two-client-1-1.jpg",
    quote:
      "Working with this company has been a game-changer for my business. Their expertise and innovative approach have helped us achieve remarkable results.",
  },
  {
    name: "James Vince",
    role: "Software Engineer",
    image: "/assets/images/testimonial/testimonial-two-client-1-2.jpg",
    quote:
      "Working with this company has been a game-changer for my business. Their expertise and innovative approach have helped us achieve remarkable results.",
  },
  {
    name: "Alisa Brown",
    role: "Software Engineer",
    image: "/assets/images/testimonial/testimonial-two-client-1-3.jpg",
    quote:
      "Working with this company has been a game-changer for my business. Their expertise and innovative approach have helped us achieve remarkable results.",
  },
  {
    name: "Mike Hardson",
    role: "Software Engineer",
    image: "/assets/images/testimonial/testimonial-two-client-1-4.jpg",
    quote:
      "Working with this company has been a game-changer for my business. Their expertise and innovative approach have helped us achieve remarkable results.",
  },
  {
    name: "Mike Hussie",
    role: "Software Engineer",
    image: "/assets/images/testimonial/testimonial-two-client-1-5.jpg",
    quote:
      "Working with this company has been a game-changer for my business. Their expertise and innovative approach have helped us achieve remarkable results.",
  },
  {
    name: "Marco Jaonson",
    role: "Software Engineer",
    image: "/assets/images/testimonial/testimonial-two-client-1-6.jpg",
    quote:
      "Working with this company has been a game-changer for my business. Their expertise and innovative approach have helped us achieve remarkable results.",
  },
];

export default function TestimonialsPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalButtonText, setModalButtonText] = useState("");

  const openModal = (buttonText) => {
    setModalButtonText(buttonText);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalButtonText("");
  };

  return (
    <ModernLayout breadcrumbTitle="Testimonial">
      {/* Testimonials Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            {TESTIMONIALS.map((item) => (
              <div
                key={item.name}
                className="relative bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow"
              >
                <div className="absolute top-6 right-6 w-10 h-10 rounded-full bg-[#FF5E14]/10 text-[#FF5E14] flex items-center justify-center">
                  <Quote className="w-5 h-5" />
                </div>

                <div className="flex items-center gap-4 mb-5">
                  <img
                    src={item.image}
                    alt={`${item.name} - Client Testimonial`}
                    className="w-16 h-16 rounded-full object-cover border-2 border-[#FF5E14]/20 shrink-0"
                  />
                  <div>
                    <h3 className="text-lg font-bold text-[#001659] m-0">
                      {item.name}
                    </h3>
                    <p className="text-sm text-slate-500 font-medium m-0">
                      {item.role}
                    </p>
                  </div>
                </div>

                <p className="text-sm sm:text-base text-slate-600 leading-relaxed m-0">
                  {item.quote}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#001659] via-[#051f6d] to-[#0a2c5e] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight m-0">
                Crafting Digital Experiences That Inspire
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const emailVal = e.target.email?.value?.trim();
                  if (emailVal) {
                    savePreFilledEmail(emailVal);
                    trackEvent("form_submit", { label: "Testimonials Subscribe" });
                    fetch("/api/newsletter", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      keepalive: true,
                      body: JSON.stringify({
                        email: emailVal,
                        formSource: "Testimonials CTA Subscribe",
                        pageUrl: typeof window !== "undefined" ? window.location.href : "",
                        pagePath: typeof window !== "undefined" ? window.location.pathname : "",
                        pageTitle: typeof window !== "undefined" ? document.title : "",
                        referrer: typeof window !== "undefined" ? document.referrer : "",
                        tracking: getTrackingContext(),
                      }),
                    }).catch(() => {});
                  }
                  openModal("Subscribe Us");
                }}
                className="flex flex-col sm:flex-row gap-3 max-w-xl"
              >
                <input
                  type="email"
                  name="email"
                  placeholder="Your E-mail"
                  className="flex-1 px-4 py-3.5 rounded-xl bg-white/95 text-slate-900 placeholder:text-slate-500 text-sm sm:text-base focus:outline-none focus:ring-2 focus:ring-[#FF5E14]"
                />
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#FF5E14] hover:bg-[#e04d0a] text-white font-bold text-sm sm:text-base transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Subscribe Us</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            </div>
            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <img
                src="/assets/images/resources/cta-one-img.png"
                alt="Inspiring Digital Experience"
                className="w-full max-w-sm rounded-2xl shadow-2xl border border-white/15 object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <ContactFormModal
        open={isModalOpen}
        onClose={closeModal}
        buttonText={modalButtonText}
      />
    </ModernLayout>
  );
}
