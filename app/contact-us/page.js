"use client";

import ModernLayout from "@/components/layout/ModernLayout";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useRef } from "react";
import { MapPin, Phone, Mail, ArrowRight } from "lucide-react";
import { getTrackingContext, trackEvent } from "@/lib/tracking";

export default function ContactUsPage() {
  const router = useRouter();
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasStartedRef = useRef(false);

  async function handleContactThreeSubmit(e) {
    e.preventDefault();
    const form = e.target;
    setErrors({});

    const email = form.email.value;

    const data = {
      name: form.name.value,
      company: form.companyName.value,
      email: email,
      mobile: form.Phone.value,
      message: form.message.value,
      _hp: form.website_url?.value || "",
      formSource: "Contact Us Page",
      pageUrl: typeof window !== "undefined" ? window.location.href : "",
      pagePath: typeof window !== "undefined" ? window.location.pathname : "",
      pageTitle: typeof window !== "undefined" ? document.title : "",
      referrer: typeof window !== "undefined" ? document.referrer : "",
      submissionTime: new Date().toISOString(),
      tracking: getTrackingContext(),
    };

    try {
      setIsSubmitting(true);
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      await response.json();
      trackEvent("form_submit", { label: "Contact Us Page" });
      router.push("/thankyou");
    } catch (error) {
      trackEvent("form_error", { label: "Contact Us Page" });
      console.error("Error submitting form:", error);
      setErrors((prev) => ({
        ...prev,
        submit: "Something went wrong. Please try again or call us directly.",
      }));
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ModernLayout breadcrumbTitle="Contact Us">
      {/* Office & Contact Info Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-2xl shadow-lg border border-slate-100">
                <img
                  src="/assets/images/resources/contact-page-img-2.jpg"
                  alt="Contact Tetrahedron Manufacturing Solutions"
                  className="w-full h-auto object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6 space-y-6">
              <h2 className="text-2xl sm:text-3xl font-extrabold text-[#001659] tracking-tight m-0">
                Contact us Now !
              </h2>

              <ul className="space-y-5 list-none p-0 m-0">
                <li className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-11 h-11 rounded-xl bg-[#FF5E14]/10 text-[#FF5E14] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#001659] mb-1">
                      Main Office
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed m-0">
                      204, Block A, Ecotech III, Greater Noida,
                      <br />
                      Uttar Pradesh 201306, India
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-11 h-11 rounded-xl bg-[#FF5E14]/10 text-[#FF5E14] flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#001659] mb-1">
                      Regional Office
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 leading-relaxed m-0">
                      Unit 630, Located at DLF Cybercity, Infocity Park, Patia –
                      751024,
                      <br />
                      Bhubaneswar, Odisha (India)
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-11 h-11 rounded-xl bg-[#FF5E14]/10 text-[#FF5E14] flex items-center justify-center shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#001659] mb-1">
                      Phone number
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 m-0">
                      <Link
                        href="tel:+91-8984189814"
                        className="text-slate-700 hover:text-[#FF5E14] font-medium transition-colors"
                      >
                        +91-8984189814
                      </Link>
                    </p>
                  </div>
                </li>

                <li className="flex items-start gap-4 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="w-11 h-11 rounded-xl bg-[#FF5E14]/10 text-[#FF5E14] flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-base font-bold text-[#001659] mb-1">
                      Email
                    </h3>
                    <p className="text-sm sm:text-base text-slate-600 m-0">
                      <Link
                        href="mailto:marketing@tetrahedron.in"
                        className="text-slate-700 hover:text-[#FF5E14] font-medium transition-colors"
                      >
                        marketing@tetrahedron.in
                      </Link>
                    </p>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Google Map Section */}
      <section className="w-full bg-slate-100">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14012.920949761317!2d77.391228!3d28.592869!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d06b651fd9ba1%3A0x619e5f2f4ab76585!2sTetrahedron%20Manufacturing%20Services!5e0!3m2!1sen!2sin!4v1739869007518!5m2!1sen!2sin"
          title="Tetrahedron Manufacturing Services Location Map"
          className="w-full h-[380px] sm:h-[450px] border-0 block"
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />
      </section>

      {/* Contact Form Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="inline-block text-xs sm:text-sm font-bold uppercase tracking-widest text-[#FF5E14] mb-2">
              Get in touch
            </span>
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold text-[#001659] m-0">
              Send us a message
            </h2>
          </div>

          <form
            onSubmit={handleContactThreeSubmit}
            onFocus={() => {
              if (!hasStartedRef.current) {
                hasStartedRef.current = true;
                trackEvent("form_start", { label: "Contact Us Page" });
              }
            }}
            className="bg-white rounded-2xl shadow-sm border border-slate-200/80 p-6 sm:p-8 lg:p-10 space-y-6"
          >
            <input type="text" name="website_url" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div>
                <input
                  type="text"
                  placeholder="Your Name"
                  name="name"
                  required
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E14] focus:bg-white transition-all"
                />
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Company Name"
                  name="companyName"
                  required
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E14] focus:bg-white transition-all"
                />
              </div>
              <div>
                <input
                  type="email"
                  placeholder="Your Email"
                  name="email"
                  required
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E14] focus:bg-white transition-all"
                />
                {errors.email && (
                  <p className="text-red-600 text-xs mt-1.5 font-medium m-0">
                    {errors.email}
                  </p>
                )}
              </div>
              <div>
                <input
                  type="text"
                  placeholder="Phone Number"
                  name="Phone"
                  required
                  className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E14] focus:bg-white transition-all"
                />
              </div>
            </div>

            <div>
              <textarea
                name="message"
                placeholder="Your requirements"
                required
                rows={5}
                className="w-full px-4 py-3.5 rounded-xl border border-slate-200 bg-slate-50/60 text-slate-900 placeholder:text-slate-400 text-sm focus:outline-none focus:ring-2 focus:ring-[#FF5E14] focus:bg-white transition-all resize-y"
              />
            </div>

            {errors.submit && (
              <p className="text-red-600 text-sm font-medium m-0">{errors.submit}</p>
            )}

            <div className="flex justify-center">
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2.5 px-8 py-4 rounded-xl bg-[#FF5E14] hover:bg-[#e04d0a] disabled:opacity-60 text-white font-bold text-sm sm:text-base shadow-md shadow-[#FF5E14]/20 transition-all cursor-pointer"
              >
                <span>{isSubmitting ? "Sending..." : "Send message"}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </form>
        </div>
      </section>
    </ModernLayout>
  );
}
