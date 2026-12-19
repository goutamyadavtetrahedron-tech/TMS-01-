"use client";

import ModernLayout from "@/components/layout/ModernLayout";
import CounterUp from "@/components/elements/CounterUp";
import Link from "next/link";
import { useState } from "react";
import ContactForm from "@/components/ContactForm";
import ContactFormModal from "@/components/ContactFormModal";
import { getTrackingContext, savePreFilledEmail, trackEvent } from "@/lib/tracking";
import {
  ChevronDown,
  Users,
  Award,
  Briefcase,
  TrendingUp,
  Phone,
  Mail,
  ArrowRight,
  Cpu,
  GraduationCap,
} from "lucide-react";

const CORE_VALUES_LEFT = [
  {
    key: 1,
    title: "Excellence",
    body: "We provide our client with best-in-class solutions. We develop problem-solving capabilities in each individual of our team to help clients experience the change.",
  },
  {
    key: 2,
    title: "Satisfaction",
    body: "We work with the client to map the pain points to mitigate the real cause of the problem or the area of improvement to be a business leader. We balance between task and relationship attitude.",
  },
  {
    key: 3,
    title: "Deliverable",
    body: "We make the client understand and track the progress of the implementation by qualifying the solution into quantifiable parameters, and we always deliver on those parameters in time.",
  },
];

const CORE_VALUES_RIGHT = [
  {
    key: 4,
    title: "Relationship Building",
    body: "Our service aims to build a long-term relationship with the client, providing in-time service, execution, post-delivery services, and identifying new areas of improvement.",
  },
  {
    key: 5,
    title: "Execution",
    body: "We provide end-to-end solutions to our clients – stalwarts working on the project, practicing their expertise. We are a result and future-oriented team, which enables us to deliver successful future-proofed services and support to our clients.",
  },
  {
    key: 6,
    title: "Expertise",
    body: "We have expertise in 16 different industries to serve our clients. Our team always endeavours to keep up with the changes in technology and happenings in the world to serve the client better.",
  },
];

const ABOUT_FAQS = [
  {
    key: 7,
    question: "What manufacturing consulting services does Tetrahedron provide?",
    answer:
      "Tetrahedron provides end-to-end manufacturing advisory including Lean Manufacturing, Total Productive Maintenance (TPM), Six Sigma, Plant Layout Optimization, and Industry 4.0 automation.",
  },
  {
    key: 8,
    question: "What is a DOJO 2.0 Training Center?",
    answer:
      "DOJO 2.0 is an experiential training facility incorporating sensory kits, simulated workstations, and digital skill matrices to accelerate worker onboarding and quality consistency.",
  },
  {
    key: 9,
    question: "What automated material handling solutions do you build?",
    answer:
      "We design and manufacture heavy-duty Automated Guided Vehicles (AGVs) and Autonomous Mobile Robots (AMRs) capable of transporting up to 50 tons for seamless smart factory intralogistics.",
  },
  {
    key: 10,
    question: "What tangible ROI can our manufacturing plant expect?",
    answer:
      "Our clients typically achieve 10% to 20% improvements in operational margins, up to 30% reduction in cycle time, and substantial waste minimization within 10 to 12 weeks of implementation.",
  },
];

export default function AboutPage() {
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

  const renderAccordionItem = (key, title, body) => {
    const isOpen = activeKey === key;
    return (
      <div
        key={key}
        className={`rounded-xl border transition-all duration-200 overflow-hidden ${
          isOpen
            ? "border-[#001659]/30 bg-white shadow-md"
            : "border-slate-200 bg-white/80 hover:border-slate-300"
        }`}
      >
        <button
          type="button"
          onClick={() => handleToggle(key)}
          aria-expanded={isOpen}
          className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
        >
          <span className="text-base sm:text-lg font-bold text-[#001659] leading-snug">
            {title}
          </span>
          <span
            className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-all duration-200 ${
              isOpen
                ? "bg-[#FF5E14] text-white rotate-180"
                : "bg-slate-100 text-[#001659]"
            }`}
          >
            <ChevronDown className="w-4 h-4" />
          </span>
        </button>
        {isOpen && (
          <div className="px-5 pb-5 pt-1 border-t border-slate-100">
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed m-0">
              {body}
            </p>
          </div>
        )}
      </div>
    );
  };

  return (
    <ModernLayout breadcrumbTitle="About Us">
      {/* 1. Manufacturing Management Consulting */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-100">
                <img
                  src="/assets/images/resources/CICU-Industry.jpg"
                  alt="Manufacturing Industry"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>
            <div className="lg:col-span-6 space-y-4">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001659] tracking-tight m-0">
                Manufacturing Management Consulting
              </h2>
              <p className="text-base text-slate-600 leading-relaxed m-0">
                Tetrahedron provides Manufacturing Consulting Services with
                different COEs: Manufacturing Excellence, Plant Layout Design,
                System Standardization (ISO Implementation, Manufacturing Audit),
                Energy Cost Reduction, and DOJO Implementation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Core Services */}
      <section className="py-12 sm:py-16 bg-[#f7faff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
            <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-slate-200/80">
              <h2 className="text-2xl font-extrabold text-[#001659] mb-3">
                Training and Skill Development
              </h2>
              <p className="text-base text-slate-600 leading-relaxed m-0">
                Tetrahedron provides Manufacturing Consulting Services with
                different COEs: Manufacturing Excellence, Plant Layout Design,
                System Standardization (ISO Implementation, Manufacturing Audit),
                Energy Cost Reduction, and DOJO Implementation.
              </p>
            </div>
            <div className="bg-white rounded-2xl p-8 sm:p-10 shadow-sm border border-slate-200/80">
              <h2 className="text-2xl font-extrabold text-[#001659] mb-3">
                Automation and Industry 4.0
              </h2>
              <p className="text-base text-slate-600 leading-relaxed m-0">
                Manpower Cost Reduction, Improvement of Cycle Time, Material
                Handling, Quality Control, Increase the Speed of Innovation,
                Leading to Faster Design Processes, and More Flexible
                Solutions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Why Choose Us */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-4">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001659] mb-4">
            Why Choose Us
          </h2>
          <p className="text-base text-slate-600 leading-relaxed">
            We believe in the best solution at the most competitive price. We
            are into continuous improvement and innovation to help clients
            experience the most effective solution. We practice inclusive growth
            of the entire value chain to make the solution sustainable. Our
            post-delivery service is to empower our customers and to be their
            first choice.
          </p>
          <p className="text-base text-slate-600 leading-relaxed">
            We promise a 10% improvement in quality, productivity, and profit
            margin in 10-12 weeks.
          </p>
          <p className="text-base text-slate-600 leading-relaxed m-0">
            We have a working team from premier management schools such as IIM
            Calcutta and top technical institutes such as IIT Delhi and IIT
            Roorkee, enabling clients to become high-performance businesses and
            build a long-term relationship.
          </p>
        </div>
      </section>

      {/* 4. Our Core Values */}
      <section className="py-12 sm:py-16 bg-[#f7faff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001659] mb-8">
            Our Core Values
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              {CORE_VALUES_LEFT.map((item) =>
                renderAccordionItem(item.key, item.title, item.body)
              )}
            </div>
            <div className="space-y-4">
              {CORE_VALUES_RIGHT.map((item) =>
                renderAccordionItem(item.key, item.title, item.body)
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 5. Counters Section */}
      <section className="relative py-16 sm:py-20 bg-[#001659] text-white overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-15"
          style={{ backgroundImage: "url(/assets/images/resources/j.jpg)" }}
          aria-hidden="true"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mb-12">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF7A3D] mb-2">
              Operational Excellence
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white mb-4">
              Empowering High-Performance Manufacturing
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed m-0">
              We are dedicated to driving measurable improvements in
              manufacturing productivity, quality, and profitability through
              proven Lean, TPM, and smart automation methodologies.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-6 text-center">
              <Users className="w-8 h-8 text-[#FF7A3D] mx-auto mb-3" />
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                <CounterUp end={200} />+
              </div>
              <p className="text-sm font-medium text-slate-200 m-0">
                Team Members
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-6 text-center">
              <Award className="w-8 h-8 text-[#FF7A3D] mx-auto mb-3" />
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                <CounterUp end={20} />+
              </div>
              <p className="text-sm font-medium text-slate-200 m-0">
                Years of Experience
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-6 text-center">
              <Briefcase className="w-8 h-8 text-[#FF7A3D] mx-auto mb-3" />
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                <CounterUp end={10} />k+
              </div>
              <p className="text-sm font-medium text-slate-200 m-0">
                Completed Projects
              </p>
            </div>
            <div className="rounded-2xl bg-white/10 backdrop-blur-sm border border-white/15 p-6 text-center">
              <TrendingUp className="w-8 h-8 text-[#FF7A3D] mx-auto mb-3" />
              <div className="text-3xl sm:text-4xl font-extrabold text-white mb-1">
                <CounterUp end={900} />+
              </div>
              <p className="text-sm font-medium text-slate-200 m-0">
                Client Reviews
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Talk to Us + Contact Form */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF5E14]">
                Talk to Us
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001659] leading-snug m-0">
                Accelerate Your Plant&apos;s Productivity &amp; Profitability
              </h2>
              <p className="text-base text-slate-600 leading-relaxed m-0">
                Partner with India&apos;s leading manufacturing consultants.
                Schedule a diagnostic assessment to unlock 10%–20% operational
                margin improvements.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#FF5E14]/10 text-[#FF5E14] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 uppercase">
                      Need help?
                    </span>
                    <Link
                      href="tel:8984189814"
                      className="text-sm font-bold text-[#001659] hover:text-[#FF5E14] transition-colors"
                    >
                      +91-8984189814
                    </Link>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-10 h-10 rounded-xl bg-[#FF5E14]/10 text-[#FF5E14] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="block text-xs font-semibold text-slate-500 uppercase">
                      Email us
                    </span>
                    <Link
                      href="mailto:marketing@tetrahedron.in"
                      className="text-sm font-bold text-[#001659] hover:text-[#FF5E14] transition-colors break-all"
                    >
                      marketing@tetrahedron.in
                    </Link>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <ContactForm />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Our Capabilities / Success */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#f7faff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-200">
                <img
                  src="/assets/images/resources/g.jpg"
                  alt="Manufacturing Excellence and Factory Optimization"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <div className="inline-flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-8 bg-[#eb7434] text-white rounded-xl px-6 py-5 shadow-md">
                <div>
                  <div className="text-3xl font-extrabold leading-none">100%</div>
                  <div className="text-sm font-medium opacity-95 mt-1">
                    Success Rate
                  </div>
                </div>
                <div className="hidden sm:block w-px h-10 bg-white/30" />
                <div>
                  <div className="text-3xl font-extrabold leading-none">250+</div>
                  <div className="text-sm font-medium opacity-95 mt-1">
                    Happy Clients
                  </div>
                </div>
              </div>

              <div>
                <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF5E14] mb-1">
                  Our Capabilities
                </span>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001659] leading-snug m-0">
                  Driving World-Class Manufacturing Excellence
                </h2>
              </div>

              <p className="text-base text-slate-600 leading-relaxed m-0">
                We specialize in manufacturing operations, lean management,
                industrial automation, and comprehensive workforce training
                programs that transform factories into smart, efficient
                facilities.
              </p>

              <ul className="space-y-2.5 list-none p-0 m-0">
                <li className="flex items-center gap-3">
                  <Cpu className="w-5 h-5 text-[#FF5E14] shrink-0" />
                  <Link
                    href="/automated-guided-vehicle-manufacturers"
                    className="text-sm sm:text-base font-semibold text-[#001659] hover:text-[#FF5E14] transition-colors"
                  >
                    Smart Factory Automation
                  </Link>
                </li>
                <li className="flex items-center gap-3">
                  <GraduationCap className="w-5 h-5 text-[#FF5E14] shrink-0" />
                  <Link
                    href="/corporate-training-companies"
                    className="text-sm sm:text-base font-semibold text-[#001659] hover:text-[#FF5E14] transition-colors"
                  >
                    Lean Manufacturing &amp; DOJO
                  </Link>
                </li>
              </ul>

              <div className="pt-2">
                <Link
                  href="/manufacturing-operational-excellence-consulting"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#FF5E14] hover:bg-[#e04d0a] text-white font-bold text-sm transition-colors"
                >
                  <span>Read more</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. Frequently Asked Questions */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF5E14]">
                SOME FAQs
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001659] m-0">
                Frequently Asked Questions
              </h2>
              <p className="text-base text-slate-600 leading-relaxed m-0">
                Here are answers to some of the most common questions regarding
                our manufacturing consulting and capability transformation
                services.
              </p>
              <div className="pt-2">
                <Link
                  href="/contact-us/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#001659] hover:bg-[#051f6d] text-white font-bold text-sm transition-colors"
                >
                  <span>Learn more</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-4">
              {ABOUT_FAQS.map((item) =>
                renderAccordionItem(item.key, item.question, item.answer)
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 9. CTA Banner */}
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
                    trackEvent("form_submit", { label: "About Us Subscribe" });
                    fetch("/api/newsletter", {
                      method: "POST",
                      headers: { "Content-Type": "application/json" },
                      keepalive: true,
                      body: JSON.stringify({
                        email: emailVal,
                        formSource: "About Us CTA Subscribe",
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
            <div className="lg:col-span-5 grid grid-cols-2 gap-4">
              <img
                src="/assets/images/case-studies/CS2.jpg"
                alt="Tetrahedron Manufacturing Plant Advisory Case Study"
                className="w-full h-40 sm:h-48 rounded-xl shadow-lg border border-white/15 object-cover"
              />
              <img
                src="/assets/images/case-studies/CS6.jpg"
                alt="Tetrahedron Industrial Automation Implementation"
                className="w-full h-40 sm:h-48 rounded-xl shadow-lg border border-white/15 object-cover"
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
