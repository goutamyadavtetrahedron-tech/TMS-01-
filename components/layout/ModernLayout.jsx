"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import Navbar from "./navbar/Navbar";
import ModernFooter from "./ModernFooter";

/**
 * ModernLayout
 * A 100% pure Tailwind CSS layout for modern landing pages.
 * - Zero dependencies on elitecons.css, Bootstrap Reboot, or legacy jQuery plugins.
 * - Optional breadcrumbTitle renders a Tailwind page header + BreadcrumbList JSON-LD.
 */
export default function ModernLayout({ breadcrumbTitle, children }) {
  const breadcrumbSchema = breadcrumbTitle
    ? {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.tetrahedron.in/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: breadcrumbTitle,
          },
        ],
      }
    : null;

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-800 antialiased selection:bg-[#ff5722] selection:text-white">
      {/* Universal Top Navigation */}
      <Navbar />

      {breadcrumbTitle && (
        <>
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
          />
          <section className="relative w-full bg-gradient-to-b from-[#001659] via-[#051f6d] to-[#0a2c5e] text-white py-10 sm:py-12 px-4 sm:px-6 lg:px-8 overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
              <nav
                className="flex items-center gap-2 text-xs sm:text-sm font-medium text-slate-300 mb-3"
                aria-label="Breadcrumb"
              >
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
                <ChevronRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                <span className="text-[#FF7A3D] font-semibold">{breadcrumbTitle}</span>
              </nav>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-white m-0">
                {breadcrumbTitle}
              </h1>
            </div>
          </section>
        </>
      )}

      {/* Main Landing Page Content */}
      <main className="flex-1 w-full">
        {children}
      </main>

      {/* Modern High-Craft Footer */}
      <ModernFooter />
    </div>
  );
}
