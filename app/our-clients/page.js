"use client";

import ModernLayout from "@/components/layout/ModernLayout";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { ExternalLink, Phone, Mail } from "lucide-react";

const clientsData = [
  {
    title: "Optimize Factory Layout for Efficient Space Use",
    company: "Merino Laminates",
    website: "https://www.merinolaminates.com",
    description: `Merino Laminates stands as a premier supplier, manufacturing top-quality laminates including HPL, Compacts, Panels, wall cladding, and various Surface Solutions Products. Tetrahedron successfully executed Plant Layout & Space Optimization at Merino, reducing material travel distance from 4,775 m to 3,203 m, achieving a 33% decrease. The optimization of Merino Unit-I’s furniture section through TMS resulted in saving 7,950 sqft, a notable 24.3% space optimization in the new 41,000 sqft facility.`
  },
  {
    title: "Manufacturing Excellence for Enhanced Productivity",
    company: "Romsons",
    website: "https://www.romsons.com",
    description: `Romsons, a leader in manufacturing disposable medical devices, partnered with Tetrahedron for a manufacturing consulting project. Our major focus was increasing productivity, improving the workplace, & enhancing quality through Manufacturing Excellence. Notable achievements include reclaiming 1155 sq. ft. through diligent 5S efforts, 22% increase in productivity, 59% reduction in waste using 7QC Tools, annual cost savings exceeding 6.6 lakhs through Kaizen practices.`
  },
  {
    title: "Manufacturing Excellence Implementation",
    company: "Apollo Pipes Ltd",
    website: "https://www.apollopipes.com",
    description: `Apollo Pipes Ltd’s Dadri Unit, a cutting-edge manufacturing facility, produces top-quality pipes with advanced technology & commitment to excellence. Tetrahedron successfully implemented Lean Manufacturing – TPM, achieving substantial operational enhancements. Through diligent 5S efforts, we reclaimed 1155 sq. ft. Our lean practices resulted in notable 22% productivity increase, 59% waste reduction using 7QC Tools, & annual cost savings exceeding 6.6 lakhs.`
  },
  {
    title: "Manufacturing Excellence: Safety Kaizen",
    company: "Edgetech",
    website: "https://www.edgetech.co.in",
    description: `Tetrahedron has done Manufacturing Excellence at Edgetech, a leading FCU and AHU manufacturer in India. Layout optimization yielded 6,000 sq. ft. of space, enabling seamless integration of new laser cutting and bending machine. The 1S Drive initiative created 3,629 sq. ft. of organized space. Red Tagging activities boosted finances, 20% reduction in material handling distance saved time and energy, Safety KAIZENs were implemented, 30 Lean ideas being planned for shop floor productivity improvement.`
  },
  {
    title: "Optimizing Plant Layout for Aluminum Manufacturing Company",
    company: "Hindalco",
    website: "https://www.hindalco.com",
    description: `Hindalco stands as India’s largest aluminum manufacturing company, a global leader in flat-rolled products, & prominent aluminum recycler. Tetrahedron has undertaken logistic & plant layout project for an existing factory within Hindalco’s extensive operations. Strategically placing machines, processes, and plant services for enhanced productivity. This initiative streamlines production & aligns layout seamlessly with our goal of maximizing productivity.`
  },
  {
    title: "Material Flow Design (Plant Layout)- Brown & Green Field Project",
    company: "APAR",
    website: "https://apar.com",
    description: `APAR, a key player in aluminum and third-largest in transformer oil, partnered with Tetrahedron for Plant Layout project, encompassing both “green field & brown field” scenarios. Diligently analyzing layouts, Tetrahedron optimized spatial constraints, reduced handling costs, bolstered throughput efficiency. Our Material Flow Design expertise at APAR aligns with goals, emphasizing expense reduction & productivity enhancement.`
  },
  {
    title: "Material Handling Optimization & Automation",
    company: "Matrix Clothing",
    website: "https://www.matrixclothing.in",
    description: `Matrix Clothing is a distinguished fashion brand known for its trendsetting designs and high-quality apparel. Tetrahedron successfully implemented a Material Handling Optimization & Automation program at Matrix Clothing Pvt. Ltd. Our accomplishments include identifying over 100+ low-cost automation opportunities and securing approvals for 80+ solutions after thorough technical and commercial feasibility tests.`
  },
  {
    title: "Energy Cost Reduction and Bill Optimization",
    company: "IPCL",
    website: "https://ipcl.in",
    description: `Investment and Precision Casting Limited (IPCL) is a distinguished company celebrated for precision casting and unwavering commitment to quality production. Tetrahedron successfully executed an energy cost reduction project at IPCL, achieving an impressive 40% reduction in monthly energy bills. The initiative resulted in substantial monthly cost savings of approximately 40,000 INR, down from the initial 80,000 INR.`
  },
  {
    title: "Smart Lock For Theft Prevention",
    company: "Fenesta",
    website: "https://www.fenesta.com",
    description: `Fenesta is the largest uPVC and Aluminium Windows & Doors Manufacturer & Supplier in India. Tetrahedron has helped Fenesta to develop a Smart Lock based on the IoT segment for theft prevention. Our developed Smart Lock device sends instant notifications to owners upon detecting door lock and unlock events, enhancing real-time security awareness.`
  },
  {
    title: "Dojo Room Development",
    company: "Shakti Hormann",
    website: "https://shaktihormann.com",
    description: `Shakti Hormann, formerly known as Shakti Met-Dor, has been pioneers in India for Hollow Metal Doors and is well known for its range of Fire Rated Doors. Tetrahedron has completed the Dojo Room Development project for Shakti Hormann. This Dojo Room includes levels such as Know My Company Dojo, Safety Dojo, 5 Senses Dojo, Product Dojo, Production Dojo, Quality Dojo, Maintenance Dojo, Process Dojo, Ergonomics Dojo, & Innovation Dojo.`
  },
  {
    title: "Safety Management For Steel Manufacturer Company",
    company: "Jai Balaji Group",
    website: "https://jaibalajigroup.com",
    description: `Jai Balaji Group is an Indian conglomerate primarily engaged in steel production, with interests in power, mining, & infrastructure sectors. Jai Balaji Industries trusts our Safety Management Consulting services for comprehensive safety solutions. Tetrahedron consultants and Jai Balaji: Strengthening safety with robust protocols and a well-being culture.`
  },
  {
    title: "Energy Cost Reduction For Steel Industry",
    company: "Salasar Alloy and Steel Industries",
    website: "https://www.salasarsteels.com",
    description: `Salasar Alloy and Steel Industries is a distinguished company in Nagpur, excelling in production of high-quality alloys & steel products for diverse industrial applications. Tetrahedron successfully executed an Energy Cost Reduction initiative, achieving an annual savings opportunity of 176 Lakhs. The substantial Total Operational Cost (TOD) shift amounted to 7,724,700 INR.`
  },
  {
    title: "Workplace Safety: Strategic Risk Mitigation",
    company: "Hero Motors",
    website: "https://www.heromotors.com",
    description: `Hero Motors is a renowned automotive company, recognized for its innovation and excellence in producing motorcycles and other two-wheeled vehicles. Tetrahedron successfully completed a safety project at Hero Motors, achieving remarkable results. These include an 83% reduction in industry injuries, 97% timely investigations, correction of 5000+ hazards, implementation of 9000+ safety Kaizen initiatives, and recording over 100 near-miss cases, enhancing overall workplace safety.`
  },
  {
    title: "Manufacturing Excellence Implementation",
    company: "Hero Motors",
    website: "https://www.heromotors.com",
    description: `Hero Motors, a renowned Indian motorcycle manufacturer, is recognized for its innovation and steadfast commitment to fuel-efficient, reliable vehicles. Tetrahedron executed a Manufacturing Excellence project, focusing on Workplace Improvement (1S, 2S, 3S activities) & Productivity Enhancement (Time & Motion Study, Line Balancing, Workplace Ergonomics).`
  },
  {
    title: "Zero Incidents, Zero Accidents: Safety Standards in Manufacturing",
    company: "Electrotherm (India) Limited",
    website: "https://www.electrotherm.com",
    description: `Electrotherm (India) Limited has been dedicated to developing the core sectors of the Indian economy through Greenfield and Brownfield investments. Tetrahedron achieves a ‘Zero Incident & Zero Accident‘ milestone at Electrotherm (India) Limited. Proven safety management systems result in a 20-40% reduction in injury and illness costs, as endorsed by OSHA.`
  },
  {
    title: "Manufacturing Excellence Through Time and Motion Study",
    company: "Bhurji Supertek",
    website: "https://www.bhurjisupertek.com",
    description: `Bhurji Supertek is a leading Gurgaon-based manufacturer offering services in Plastic Product Designing, Plastic Moulding Parts, Electric Irons, Water Heaters, and Hand Blenders, etc. Tetrahedron has successfully executed Time and Motion study project, enhancing Manufacturing Excellence at Bhurji. This initiative resulted in a remarkable 40% increase in production efficiency.`
  },
  {
    title: "Training Workshop – Daily Work Management",
    company: "Relaxo",
    website: "https://www.relaxofootwear.com",
    description: `Relaxo: Trendsetting footwear brand offering stylish, comfortable, and affordable options for men, women, and kids in India. Tetrahedron has provided comprehensive training to the Relaxo team on Daily Work Management (DWM), emphasizing a profound understanding of key principles and concepts essential for effective work management.`
  },
  {
    title: "Maximize Manufacturing Excellence for Efficiency, Quality, and Savings",
    company: "UNISOL",
    website: "https://unisolindia.com",
    description: `UNISOL brand has become a trusted name for world class quality footwear soles, not only in India but globally. Tetrahedron spearheaded a transformative project at Unisol, focusing on implementing 5S, Kaizen Strategy, OEE Improvement, and TPM-JH Pillar. These methodologies collectively maximized efficiency, enhanced quality, achieved significant cost savings.`
  },
  {
    title: "2 Days (4 Hr Each Training on ESG)",
    company: "Wipro",
    website: "https://www.wipro.com",
    description: `Wipro is an Indian multinational IT services company, providing technology solutions, consulting, and outsourcing services globally. Wipro Limited engaged in Tetrahedron’s intensive two-day Environmental, Social, and Governance (ESG) training, with four-hour sessions each day. Our program provides Wipro’s team with in-depth insights into ESG principles, promoting responsible business practices.`
  },
  {
    title: "Training on Industry 4.0",
    company: "HCL Technologies",
    website: "https://www.hcltech.com",
    description: `HCL Technologies is an Indian multinational IT services and consulting company, offering a range of technology solutions and services globally. Tetrahedron provided advanced Industry 4.0 training to HCL Technologies, empowering their workforce with the latest advancements in smart manufacturing and technology integration.`
  },
  {
    title: "Workshop: Data Warehousing & Project Selection",
    company: "Titan Company Limited",
    website: "https://www.titancompany.in",
    description: `Titan Company Limited is an Indian conglomerate renowned for its diverse consumer goods, including watches, jewelry, eyewear, and accessories. Titan Company Ltd engaged in our comprehensive Training Workshop in Delhi for Data Warehousing & Management (DWM) & Preliminary Project Selection Visit.`
  },
  {
    title: "Six Sigma Training for Green Belt and Yellow Belt",
    company: "MMTC – PAMP India Private Limited",
    website: "https://www.mmtcpamp.com",
    description: `MMTC – PAMP India Private Limited manufactures and refines precious metals. Tetrahedron has provided MMTC with two comprehensive training programs, namely Training Six Sigma Green Belt and Training Six Sigma Yellow Belt. Initiatives for operational efficiency, continuous improvement, and empowering employees for role excellence.`
  },
  {
    title: "Onsite Training 6 Sigma",
    company: "Subros",
    website: "https://www.subros.com",
    description: `Subros, a leading automotive air conditioning systems provider, prioritizes comfort & innovation globally. Subros Limited has significantly benefited from Tetrahedron’s on-site Six Sigma training program. Tailored to elevate operational efficiency & quality standards, our training equips Subros team with comprehensive Six Sigma tools & methodologies.`
  },
  {
    title: "Training : Daily Work Management",
    company: "Mitsubishi Heavy Industries",
    website: "https://www.mhi.com",
    description: `Mitsubishi Heavy Industries: Japanese automaker known globally for performance, innovation, and sustainability. Mitsubishi has participated in Tetrahedron’s training program on Daily Work Management. This comprehensive training equips their team with effective strategies for daily workflow optimization, productivity enhancement.`
  }
];

export default function OurClients() {
  return (
    <ModernLayout breadcrumbTitle="Our Clients">
      {/* Clients Showcase */}
      <section className="py-12 sm:py-16 lg:py-20 bg-[#f7faff]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl mx-auto text-center mb-12">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-slate-900 mb-3">
              Discover our contributions to our customers&apos; business growth.
            </h2>
            <p className="text-base sm:text-lg text-slate-600 leading-relaxed m-0">
              We’ve had the privilege of partnering with a diverse array of
              inspiring businesses driven by meaningful missions. Below, you’ll
              find a curated list of our top brand collaborations that we’re
              truly proud to showcase.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
            {clientsData.map((client, idx) => (
              <article
                key={client.company + idx}
                className="bg-white rounded-2xl p-6 sm:p-8 shadow-sm border border-slate-200/80 hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#eb7434] mb-2 leading-snug">
                    {client.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mb-3">
                    <span className="text-base font-bold text-[#001659]">
                      {client.company}
                    </span>
                    {client.website && (
                      <a
                        href={client.website}
                        className="inline-flex items-center gap-1 text-sm text-blue-600 hover:text-blue-800 hover:underline font-medium"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span>{client.website.replace(/^https?:\/\//, "")}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                  <p className="text-sm sm:text-[15px] text-slate-600 leading-relaxed m-0">
                    {client.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF5E14]">
                Talk to Us
              </span>
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001659] m-0">
                Let&apos;s Discuss Your Project
              </h2>
              <p className="text-base text-slate-600 leading-relaxed m-0">
                We handle every detail with precision. Contact us today to
                discuss your project and see how we can bring your vision to
                life.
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
    </ModernLayout>
  );
}