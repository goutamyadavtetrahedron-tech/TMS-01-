"use client";

import Link from "next/link";
import ModernLayout from "@/components/layout/ModernLayout";
import { ArrowLeft, Compass, PhoneCall } from "lucide-react";

export default function Error404() {
  return (
    <ModernLayout breadcrumbTitle="404 - Page Not Found">
      <div className="modern-page" data-not-found="true">
        <section className="py-16 sm:py-24 px-4 sm:px-6 bg-gradient-to-b from-slate-50 to-white">
          <div className="max-w-3xl mx-auto text-center">
            <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-orange-50 text-[#ff5e14] border border-orange-200 mb-5">
              Error 404
            </span>
            <h2 className="text-6xl sm:text-8xl font-extrabold text-[#001659] tracking-tight mb-4">
              404
            </h2>
            <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-3">
              We couldn&apos;t find that page
            </h3>
            <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
              The URL you requested may have moved or no longer exists. Explore our core manufacturing consulting, corporate training, and automation solutions below.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#ff5e14] hover:bg-[#e64a19] text-white font-semibold text-sm sm:text-base shadow-md transition-all"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to Home</span>
              </Link>
              <Link
                href="/manufacturing-operational-excellence-consulting"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#001659] hover:bg-[#051f6d] text-white font-semibold text-sm sm:text-base shadow-md transition-all"
              >
                <Compass className="w-4 h-4" />
                <span>Consulting Services</span>
              </Link>
              <Link
                href="/contact-us"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-slate-100 text-[#001659] border border-slate-200 font-semibold text-sm sm:text-base transition-all"
              >
                <PhoneCall className="w-4 h-4 text-[#ff5e14]" />
                <span>Contact Us</span>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </ModernLayout>
  );
}
