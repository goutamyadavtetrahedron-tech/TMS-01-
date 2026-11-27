"use client";

import ModernLayout from "@/components/layout/ModernLayout";

const teamMembersData = [
  {
    id: 1,
    name: "MR. NITIN KUMAR",
    imgSrc: "/assets/images/team/M1.png",
    title: "Alumni IIM Calcutta",
    bio: "Mr. Nitin Kumar is a seasoned strategic and operations leader with 23+ years of experience across diverse manufacturing sectors. He is the Founder-Director of TMS and an expert in driving operational excellence and digital transformation.",
    highlights: [
      "Alumnus of IIM-Calcutta and IIT Roorkee",
      "Expertise in Lean, Six Sigma, and Industry 4.0 implementations",
      "Led transformations in automotive, defence, and pharmaceutical industries",
      "Specializes in FMEA, supply chain optimization, ESG consulting, and smart manufacturing",
      "Corporate trainer and keynote speaker",
      "Visiting faculty to industry bodies and academic institutions",
      "Focused on sustainable manufacturing and performance improvement",
    ],
  },
  {
    id: 2,
    name: "MR. ALOK SAHU",
    imgSrc: "/assets/images/team/M2.png",
    title: "Alumni IIM Calcutta",
    bio: "Mr. Alok Sahu is a seasoned manufacturing strategist with 23+ years of experience in factory transformation and Lean practices. As the Founder-Director of TMS, he brings global expertise to Indian industries through innovative and sustainable manufacturing solutions.",
    highlights: [
      "Alumnus of IIM-Calcutta and NIT Rourkela",
      "Expert in Lean methods, Industry 4.0, and low-cost automation",
      "Led large-scale operational excellence projects in automotive, defence, and pharmaceuticals",
      "Specialises in plant layout, manpower optimization, Dojo-based skill development, and value engineering",
      "Certified energy auditor",
      "Represented India in Japan’s Monozukuri program",
      "Corporate trainer with expertise in world-class manufacturing systems",
    ],
  },
];

export default function OurTeamPage() {
  return (
    <ModernLayout breadcrumbTitle="Our Leaders">
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {teamMembersData.map((member) => (
              <article
                key={member.id}
                className="flex flex-col rounded-[32px] bg-[#FFD54F] shadow-lg overflow-hidden transition-shadow hover:shadow-xl"
              >
                <div className="flex items-center justify-center p-4 sm:p-6 bg-[#FFD54F]">
                  {member.imgSrc && (
                    <img
                      src={member.imgSrc}
                      alt={member.name || "Team member photo"}
                      className="w-1/2 max-h-72 h-auto object-contain rounded-[24px]"
                    />
                  )}
                </div>

                <div className="flex-1 px-6 pb-8 pt-2 sm:px-8 text-left">
                  <h2 className="text-xl font-bold text-[#1A237E] tracking-wide text-center m-0 mb-1">
                    {member.name}
                  </h2>
                  <div className="font-semibold text-[#D32F2F] text-base text-center mb-3">
                    {member.title}
                  </div>
                  <p className="text-sm sm:text-[15px] text-slate-900 leading-relaxed mb-3">
                    {member.bio}
                  </p>
                  <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-800 leading-relaxed m-0">
                    {member.highlights.map((point, idx) => (
                      <li key={idx}>{point}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </ModernLayout>
  );
}
