"use client";

import { useState, useRef } from "react";
import { getTrackingContext, trackEvent } from "@/lib/tracking";

export default function Joinus() {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [statusMsg, setStatusMsg] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const hasStartedRef = useRef(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed) return;
    setSubmitting(true);
    setStatusMsg("");
    try {
      const res = await fetch("/api/newsletter", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          email: trimmed,
          _hp: honeypot,
          formSource: "Home JoinUs Subscribe",
          pageUrl: typeof window !== "undefined" ? window.location.href : "",
          pagePath: typeof window !== "undefined" ? window.location.pathname : "",
          pageTitle: typeof window !== "undefined" ? document.title : "",
          referrer: typeof window !== "undefined" ? document.referrer : "",
          tracking: getTrackingContext(),
        }),
      });
      if (res.ok) {
        trackEvent("form_submit", { label: "Home JoinUs Subscribe" });
        hasStartedRef.current = false;
        setStatusMsg("Thank you for subscribing!");
        setEmail("");
      } else {
        trackEvent("form_error", { label: "Home JoinUs Subscribe" });
        setStatusMsg("Please enter a valid email address.");
      }
    } catch {
      trackEvent("form_error", { label: "Home JoinUs Subscribe" });
      setStatusMsg("Unable to subscribe right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <>
      {/* Join Us One Start */}
      <section className="join-us-one">
        <div className="container">
          <div className="join-us-one__inner wow fadeInUp" data-wow-delay="300ms">
            <div className="join-us-one__shape-1">
              <img src="/assets/images/shapes/join-us-one-shape-1.png" alt="" />
            </div>
            <div className="join-us-one__shape-2">
              <img src="/assets/images/shapes/join-us-one-shape-2.png" alt="" />
            </div>
            <div className="join-us-one__title-box">
              <h2 className="join-us-one__title">
                Building Your Dreams <br /> Our Priority
              </h2>
            </div>
            <div className="join-us-one__form-box">
              <form
                onSubmit={handleSubmit}
                className="join-us-one__contact-form mc-form"
              >
                <input
                  type="text"
                  name="website_url"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  aria-hidden="true"
                  style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }}
                />
                <div className="join-us-one__contact-form-input-box">
                  <input
                    type="email"
                    placeholder="Enter Your Email"
                    name="EMAIL"
                    value={email}
                    onChange={(e) => {
                      if (!hasStartedRef.current) {
                        hasStartedRef.current = true;
                        trackEvent("form_start", { label: "Home JoinUs Subscribe" });
                      }
                      setEmail(e.target.value);
                    }}
                    required
                  />
                  <button
                    type="submit"
                    disabled={submitting}
                    className="join-us-one__btn thm-btn"
                  >
                    {submitting ? "Subscribing..." : "Subscribe Now"}
                  </button>
                </div>
              </form>
              {statusMsg && (
                <div className="mc-form__response" style={{ color: "#fff", marginTop: "8px", fontSize: "13px" }}>
                  {statusMsg}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
      {/* Join Us One End */}
    </>
  );
}
