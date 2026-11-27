"use client";

import { useState } from "react";
import ModernLayout from "@/components/layout/ModernLayout";
import JobApplicationModal from "@/components/JobApplicationModal";
import { Briefcase, GraduationCap, ArrowRight } from "lucide-react";

const images = [
  { img: "1.jpeg" },
  { img: "2.jpg" },
  { img: "3.jpeg" },
  { img: "4.webp" },
  { img: "5.webp" },
  { img: "6.webp" },
  { img: "7.jpeg" },
  { img: "8.jpeg" },
  { img: "9.jpeg" },
];

const jobData = [
  {
    title: "Business Development Executive",
    description:
      "Drive growth by identifying new business opportunities, building client relationships, and closing deals.",
  },
  {
    title: "Senior HR (Human Resources)",
    description:
      "Lead recruitment, employee relations, and organizational development to foster a positive workplace culture.",
  },
  {
    title: "Manager",
    description:
      "Oversee daily operations, manage team performance, and ensure strategic goals are met efficiently.",
  },
  {
    title: "Lean Layout Consultant",
    description:
      "Optimize facility layouts, improve process flow, and implement lean manufacturing principles.",
  },
];

const internshipData = [
  {
    title: "Training Content Development Intern",
    type: "Work from Home",
    duration: "6 Months",
    stipend: "As per the interview",
    positions: "3–4",
    description:
      "Develop, structure, and create high-quality training content, learning materials, and course modules.",
  },
  {
    title: "Digital Marketing Intern",
    type: "Work from Home / On-site",
    duration: "6 Months",
    stipend: "As per the interview",
    positions: "1",
    description:
      "Assist with SEO, performance marketing campaigns, and social media management.",
  },
  {
    title: "Graphic Designer Intern",
    type: "Work from Home / On-site",
    duration: "6 Months",
    stipend: "As per the interview",
    positions: "1",
    description:
      "Create compelling visual concepts, assist with marketing materials, and support brand design initiatives.",
  },
  {
    title: "ROS Engineer (Robotics)",
    type: "On-site / Hybrid",
    duration: "6 Months",
    stipend: "As per the interview",
    positions: "1",
    description:
      "Build and optimize ROS-based control systems for robotic automation.",
  },
];

export default function CareerPage() {
  const [selectedOption, setSelectedOption] = useState("job");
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
    <ModernLayout>
      {/* Banner Image */}
      <div className="w-full">
        <img
          src="/assets/images/career/career img.webp"
          alt="Career Banner"
          className="w-full h-[220px] sm:h-[300px] object-cover block"
        />
      </div>

      {/* Heading & Gallery */}
      <section className="py-10 sm:py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-center text-[#001659] mb-8">
            Welcome to Careers at Tetrahedron
          </h1>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((item, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl shadow-sm border border-slate-100 aspect-[4/3] group"
              >
                <img
                  src={`/assets/images/career/${item.img}`}
                  alt={`Career ${index + 1}`}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section className="py-12 sm:py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-[#ff6600] font-semibold text-xs sm:text-sm tracking-[2px] uppercase mb-2">
            We&apos;re Hiring
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1a1a2e] mb-2">
            Open Positions
          </h2>
          <p className="text-slate-600 text-sm sm:text-base max-w-lg mx-auto mb-8">
            Join our team and build something remarkable. Explore roles that
            match your passion.
          </p>

          {/* Toggle Pills */}
          <div className="inline-flex bg-slate-200/80 rounded-full p-1.5 gap-1 mb-10">
            <button
              type="button"
              onClick={() => setSelectedOption("job")}
              className={`inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 rounded-full text-sm sm:text-base font-semibold transition-all cursor-pointer ${
                selectedOption === "job"
                  ? "bg-[#ff6600] text-white shadow-md shadow-[#ff6600]/30"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              <Briefcase className="w-4 h-4" />
              <span>Jobs</span>
            </button>
            <button
              type="button"
              onClick={() => setSelectedOption("internship")}
              className={`inline-flex items-center gap-2 px-6 sm:px-8 py-2.5 rounded-full text-sm sm:text-base font-semibold transition-all cursor-pointer ${
                selectedOption === "internship"
                  ? "bg-[#ff6600] text-white shadow-md shadow-[#ff6600]/30"
                  : "text-slate-700 hover:text-slate-900"
              }`}
            >
              <GraduationCap className="w-4 h-4" />
              <span>Internships</span>
            </button>
          </div>

          {/* Job & Internship Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {(selectedOption === "job" ? jobData : internshipData).map(
              (item, index) => (
                <div
                  key={index}
                  className="bg-white rounded-2xl border border-slate-200/80 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-200 flex flex-col overflow-hidden"
                >
                  <div className="w-full h-1.5 bg-gradient-to-r from-[#ff6600] to-[#ff9900]" />
                  <div className="p-6 flex flex-col flex-1">
                    <span className="inline-block self-start bg-[#ff6600]/10 text-[#ff6600] rounded-full px-3 py-1 text-[11px] font-bold tracking-wider uppercase mb-3">
                      {item.type
                        ? `Internship (${item.type})`
                        : selectedOption === "job"
                        ? "Full Time"
                        : "Internship"}
                    </span>

                    <h3 className="text-lg font-bold text-[#1a1a2e] mb-2 leading-snug">
                      {item.title}
                    </h3>

                    <p className="text-sm text-slate-600 leading-relaxed flex-1 mb-4">
                      {item.description}
                    </p>

                    {(item.type ||
                      item.duration ||
                      item.stipend ||
                      item.positions) && (
                      <div className="w-full bg-slate-50 rounded-xl p-3.5 mb-5 text-xs sm:text-[13px] space-y-1.5 border border-slate-200/70">
                        {item.type && (
                          <div className="flex justify-between gap-2">
                            <span className="text-slate-500 font-medium">
                              Type:
                            </span>
                            <span className="font-semibold text-[#1a1a2e] text-right">
                              {item.type}
                            </span>
                          </div>
                        )}
                        {item.duration && (
                          <div className="flex justify-between gap-2">
                            <span className="text-slate-500 font-medium">
                              Duration:
                            </span>
                            <span className="font-semibold text-[#1a1a2e]">
                              {item.duration}
                            </span>
                          </div>
                        )}
                        {item.stipend && (
                          <div className="flex justify-between gap-2">
                            <span className="text-slate-500 font-medium">
                              Stipend:
                            </span>
                            <span className="font-semibold text-[#1a1a2e] text-right">
                              {item.stipend}
                            </span>
                          </div>
                        )}
                        {item.positions && (
                          <div className="flex justify-between gap-2">
                            <span className="text-slate-500 font-medium">
                              Positions:
                            </span>
                            <span className="font-semibold text-[#1a1a2e]">
                              {item.positions}
                            </span>
                          </div>
                        )}
                      </div>
                    )}

                    <button
                      type="button"
                      onClick={() => openModal(item.title)}
                      className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-lg bg-gradient-to-r from-[#ff6600] to-[#ff9900] text-white font-bold text-sm shadow-md shadow-[#ff6600]/25 hover:opacity-95 transition-opacity cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Culture, Values & Growth Sections */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* TMS Work Culture */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-[#001659] mb-8">
              TMS Work Culture
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex justify-center">
                <img
                  src="/assets/images/career/tms culture.png"
                  alt="TMS Work Culture"
                  className="w-full max-w-sm rounded-xl shadow-md"
                />
              </div>
              <div className="space-y-3 text-base text-slate-600 leading-relaxed">
                <p>
                  Having a positive work culture is a must nowadays. It helps
                  employees focus and maximize productivity.
                </p>
                <p>
                  We ensure job satisfaction and encourage long-term career
                  growth.
                </p>
                <p className="m-0">
                  We balance formal and informal routines to provide great
                  flexibility and support.
                </p>
              </div>
            </div>
          </div>

          {/* TMS Values */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-[#001659] mb-8">
              TMS Values
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="space-y-3 text-base text-slate-600 leading-relaxed order-2 md:order-1">
                <p>Our work speaks of our efforts.</p>
                <p>We believe in integrity – doing what is right.</p>
                <p className="m-0">
                  We encourage teamwork and a shared business goal to build a
                  strong personality.
                </p>
              </div>
              <div className="flex justify-center order-1 md:order-2">
                <img
                  src="/assets/images/career/tms values.png"
                  alt="TMS Values"
                  className="w-full max-w-sm rounded-xl shadow-md"
                />
              </div>
            </div>
          </div>

          {/* Boost Your Career */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-center text-[#001659] mb-8">
              Boost Your Career
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex justify-center">
                <img
                  src="/assets/images/career/tms culture.png"
                  alt="Boost Your Career"
                  className="w-full max-w-sm rounded-xl shadow-md"
                />
              </div>
              <div className="text-base text-slate-600 leading-relaxed">
                <p className="m-0">
                  We provide opportunities to grow and learn and help you to
                  enhance your skills. You can also take guidance from our
                  mentors whenever you feel like. Gain exposure and boost your
                  learning skills and experience for your better career.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <JobApplicationModal
        open={isModalOpen}
        onClose={closeModal}
        buttonText={modalButtonText}
      />
    </ModernLayout>
  );
}
