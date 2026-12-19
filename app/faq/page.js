"use client";

import ModernLayout from "@/components/layout/ModernLayout";
import { useState } from "react";
import ContactFormModal from "@/components/ContactFormModal";
import { getTrackingContext, savePreFilledEmail, trackEvent } from "@/lib/tracking";
import { ChevronDown, ArrowRight } from "lucide-react";

const LEFT_FAQS = [
  {
    key: 1,
    question: "What consulting services does Tetrahedron provide?",
    answer:
      "Tetrahedron provides end-to-end manufacturing consulting services including Total Productive Maintenance (TPM), Lean Manufacturing, Six Sigma, Plant Layout Optimization, World Class Manufacturing (WCM), and Industry 4.0 automation.",
  },
  {
    key: 2,
    question: "What is DOJO 2.0 and how does it help manufacturers?",
    answer:
      "DOJO 2.0 is an experiential training academy featuring AR/VR industrial simulations, 5-sense sensory training rigs, and digital skill matrices that cut shop-floor operator onboarding time by up to 80% while establishing zero-defect habits.",
  },
  {
    key: 3,
    question: "What automated material handling solutions do you offer?",
    answer:
      "Tetrahedron manufactures heavy-duty Automated Guided Vehicles (AGVs), Autonomous Mobile Robots (AMRs), and Rail Guided Vehicles (RGVs) capable of payloads up to 50 tons for turnkey smart factory logistics.",
  },
];

const RIGHT_FAQS = [
  {
    key: 4,
    question: "Which industry sectors does Tetrahedron work with?",
    answer:
      "We actively partner with enterprise manufacturers across Automotive, Heavy Engineering, Steel & Metallurgy, Pharmaceuticals, FMCG, Electronics, and Defense sectors across India.",
  },
  {
    key: 5,
    question: "What measurable ROI can manufacturing plants expect?",
    answer:
      "Through structured lean diagnostics, waste elimination, energy cost reduction, and zero-defect orientation, our client plants consistently realize 10% to 20% operational cost reductions and significant productivity gains.",
  },
  {
    key: 6,
    question: "How do we begin a consulting engagement with Tetrahedron?",
    answer:
      "You can begin with an initial diagnostic plant audit by our expert consultants, followed by a customized roadmap and hands-on shop-floor execution. Contact us directly via our website form or call +91-7503949144.",
  },
];

export default function FaqPage() {
  const [activeKey, setActiveKey] = useState(1);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalButtonText, setModalButtonText] = useState("");

  const handleToggle = (key) => {
    setActiveKey((prev) => (prev === key ? null : key));
  };

  const openModal = (buttonText) => {
    setModalButtonText(buttonText);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalButtonText("");
  };

  const renderFaqColumn = (items) => (
    <div className="space-y-4">
      {items.map((item) => {
        const isOpen = activeKey === item.key;
        return (
          <div
            key={item.key}
            className={`rounded-xl border transition-all duration-200 overflow-hidden ${
              isOpen
                ? "border-[#001659]/30 bg-white shadow-md"
                : "border-slate-200 bg-slate-50/70 hover:border-slate-300"
            }`}
          >
            <button
              type="button"
              onClick={() => handleToggle(item.key)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between gap-4 px-5 py-4 sm:px-6 sm:py-5 text-left cursor-pointer"
            >
              <span className="text-base sm:text-lg font-bold text-[#001659] leading-snug">
                {item.question}
              </span>
              <span
                className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
                  isOpen
                    ? "bg-[#FF5E14] text-white rotate-180"
                    : "bg-white text-[#001659] border border-slate-200"
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            {isOpen && (
              <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-1 border-t border-slate-100">
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed m-0">
                  {item.answer}
                </p>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );

  return (
    <ModernLayout breadcrumbTitle="Frequently Asked Questions (FAQ)">
      {/* FAQ Grid */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {renderFaqColumn(LEFT_FAQS)}
            {renderFaqColumn(RIGHT_FAQS)}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#001659] via-[#051f6d] to-[#0a2c5e] py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-6">
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white leading-tight m-0">
                Driving Operational &amp; Manufacturing Excellence
              </h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const emailVal = e.target.email?.value?.trim();
                  if (emailVal) {
                    savePreFilledEmail(emailVal);
                    trackEvent("form_submit", { label: "FAQ Subscribe" });
                    fetch("/api/newsletter", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      keepalive: true,
                      body: JSON.stringify({
                        email: emailVal,
                        formSource: "FAQ CTA Subscribe",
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
                src="/assets/images/services/business2.jpg"
                alt="Tetrahedron Manufacturing Solutions & Capability Building"
                className="w-full max-w-sm rounded-2xl shadow-2xl border border-white/15 object-cover aspect-video"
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
