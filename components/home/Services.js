"use client";

import React, { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { getTrackingContext, trackEvent } from "@/lib/tracking";

const industries = [
  { text: "Automotive", image: "/assets/images/industries/automotive-manufacturing.webp" },
  { text: "UPVC, CPVC Pipes", image: "/assets/images/industries/upvc-cpvc-pipes-manufacturing.webp" },
  { text: "Heavy Engineering", image: "/assets/images/industries/heavy-engineering-equipment.webp" },
  { text: "Chemical", image: "/assets/images/industries/chemical-process-industry.webp" },
  { text: "Steel Wire", image: "/assets/images/industries/steel-wire-manufacturing.webp" },
  { text: "Electronics", image: "/assets/images/industries/electronics-pcb-manufacturing.webp" },
  { text: "Gear", image: "/assets/images/industries/gear-precision-manufacturing.webp" },
  { text: "Aluminium Refinery", image: "/assets/images/industries/aluminium-refinery-plant.webp" },
  { text: "Paper", image: "/assets/images/industries/paper-rolls-manufacturing.webp" },
  { text: "Electric Vehicle", image: "/assets/images/industries/electric-vehicle-ev-charging.webp" },
  { text: "TMT Bars", image: "/assets/images/industries/tmt-bars-steel-manufacturing.webp" },
  { text: "Consumer Durables", image: "/assets/images/industries/consumer-durables-appliances.webp" },
  { text: "Casting & Forging", image: "/assets/images/industries/casting-and-forging-foundry.webp" },
  { text: "Surgical Disposables", image: "/assets/images/industries/surgical-disposables-medical.webp" },
  { text: "Agricultural Equipment", image: "/assets/images/industries/agricultural-equipment-tractor.webp" },
  { text: "Elevators", image: "/assets/images/industries/elevators-and-lifts.webp" },
  { text: "UPVC Door & Window", image: "/assets/images/industries/upvc-door-and-window.webp" },
  { text: "Heavy Fabrication", image: "/assets/images/industries/heavy-fabrication-steel-structure.webp" }
];

export default function IndustriesSection() {
  const [selectedIndustry, setSelectedIndustry] = useState(null);
  const [formData, setFormData] = useState({
    name: '',
    company: '',
    email: '',
    mobile: '',
    requirements: ''
  });
  const [modal, setModal] = useState({ open: false, message: '', success: false });
  const [loading, setLoading] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const hasStartedRef = useRef(false);

  useEffect(() => {
    if (selectedIndustry) {
      // When modal opens, disable body scroll
      document.body.style.overflow = 'hidden';
    } else {
      // When modal closes, re-enable body scroll
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to re-enable scroll when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedIndustry]);

  useEffect(() => {
    if (selectedIndustry) {
      hasStartedRef.current = false;
      trackEvent("modal_open", { label: `Industry Modal: ${selectedIndustry?.text || ""}` });
      document.body.style.overflow = 'hidden';

      const handleKeyDown = (e) => {
        if (e.key === "Escape") {
          setSelectedIndustry(null);
        }
      };

      window.addEventListener("keydown", handleKeyDown);
      return () => {
        window.removeEventListener("keydown", handleKeyDown);
        document.body.style.overflow = 'unset';
      };
    } else {
      document.body.style.overflow = 'unset';
    }
  }, [selectedIndustry]);

  // Modal form submit handler
  async function handleModalFormSubmit(e) {
    e.preventDefault();
    setLoading(true);
    console.log('Sending service modal form data:', formData);
    try {
      const payload = {
        ...formData,
        _hp: honeypot,
        formSource: "Home Services Industry Modal",
        serviceInterest: selectedIndustry?.text || "",
        pageUrl: typeof window !== "undefined" ? window.location.href : "",
        pagePath: typeof window !== "undefined" ? window.location.pathname : "",
        pageTitle: typeof window !== "undefined" ? document.title : "",
        referrer: typeof window !== "undefined" ? document.referrer : "",
        submissionTime: new Date().toISOString(),
        tracking: getTrackingContext(),
      };
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.ok) {
        trackEvent("form_submit", { label: `Industry Modal: ${selectedIndustry?.text || ""}` });
        setModal({ open: true, message: 'Form submitted successfully!', success: true });
        setSelectedIndustry(null);
        setFormData({ name: '', company: '', email: '', mobile: '', requirements: '' });
      } else {
        trackEvent("form_error", { label: `Industry Modal: ${selectedIndustry?.text || ""}` });
        setModal({ open: true, message: 'Failed to submit form.', success: false });
      }
    } catch (err) {
      trackEvent("form_error", { label: `Industry Modal: ${selectedIndustry?.text || ""}` });
      setModal({ open: true, message: 'Failed to submit form.', success: false });
    }
    setLoading(false);
    setTimeout(() => setModal((prev) => ({ ...prev, open: false })), 3000);
  }

  return (
    <section style={{ padding: "60px 20px", backgroundColor: "#f8fafc" }}>
      <style jsx>{`
        .industries-flex-container {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 14px;
          width: 100%;
        }
        .industry-card {
          flex: 0 0 calc((100% - (5 * 14px)) / 6);
          max-width: calc((100% - (5 * 14px)) / 6);
          background-color: white;
          padding: 0 0 4px 0;
          border-radius: 12px;
          box-shadow: 0 4px 10px rgba(0, 0, 0, 0.06);
          border: 1px solid rgba(0, 0, 0, 0.06);
          display: flex;
          flex-direction: column;
          align-items: center;
          justifyContent: flex-start;
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease;
          overflow: hidden;
        }
        .industry-card:hover {
          transform: translateY(-4px) scale(1.03);
          box-shadow: 0 10px 20px rgba(0, 0, 0, 0.12);
          border-color: #ff5e14;
        }
        .industry-image-wrapper {
          width: 100%;
          height: 110px;
          position: relative;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 0;
          overflow: hidden;
          border-top-left-radius: 11px;
          border-top-right-radius: 11px;
        }
        .industry-image {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        .industry-card:hover .industry-image {
          transform: scale(1.06);
        }
        .industry-title {
          font-size: 13px;
          font-weight: 700;
          color: #0f172a;
          text-align: center;
          line-height: 1.2;
          padding: 3px 2px 2px 2px;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100%;
        }
        @media (max-width: 1023px) and (min-width: 640px) {
          .industry-card {
            flex: 0 0 calc((100% - (2 * 14px)) / 3);
            max-width: calc((100% - (2 * 14px)) / 3);
          }
          .industry-image-wrapper {
            height: 120px;
          }
        }
        @media (max-width: 639px) {
          .industry-card {
            flex: 0 0 calc((100% - 14px) / 2);
            max-width: calc((100% - 14px) / 2);
            padding: 0 0 4px 0;
          }
          .industry-image-wrapper {
            height: 100px;
          }
          .industry-title {
            font-size: 12px;
            font-weight: 700;
            padding: 3px 2px 2px 2px;
          }
        }
      `}</style>
      <div style={{ maxWidth: "1360px", margin: "0 auto", textAlign: "center" }}>
        <h2 style={{ fontSize: "32px", fontWeight: "700", fontFamily: "var(--font-poppins, 'Poppins', sans-serif)", color: "#0a1c4c", marginBottom: "24px" }}>
          INDUSTRIES WE SERVE
        </h2>
        <div className="industries-flex-container">
          {industries.map((item, index) => (
            <div
              key={index}
              className="industry-card"
              onClick={() =>
                setSelectedIndustry(selectedIndustry === item ? null : item)
              }
            >
              <div className="industry-image-wrapper">
                <Image
                  src={item.image}
                  alt={item.text}
                  width={220}
                  height={110}
                  className="industry-image"
                  loading="lazy"
                />
              </div>
              <span className="industry-title">
                {item.text}
              </span>
            </div>
          ))}
        </div>
      </div>

      {selectedIndustry && (
        <div
          id="modalOverlay"
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.7)",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-start",
            overflowY: "auto", // enable vertical scroll
            paddingTop: "60px",
            paddingBottom: "60px", // give bottom space
            zIndex: "9999",
            opacity: 1,
            transition: "opacity 0.4s ease",
            animationName: "fadeIn",
            animationDuration: "0.5s",
          }}
          // onClick={(e) => {
          //   if (e.target.id === "modalOverlay") {
          //     setSelectedIndustry(null);
          //   }
          // }}
        >
          <style>
            {`
        @keyframes fadeIn {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes scaleIn {
          from { transform: scale(0.8); opacity: 0; }
          to { transform: scale(1); opacity: 1; }
        }
        @keyframes fadeOut {
          from { opacity: 1; }
          to { opacity: 0; }
        }
        @keyframes scaleOut {
          from { transform: scale(1); opacity: 1; }
          to { transform: scale(0.8); opacity: 0; }
        }
        ::placeholder {
          color: #a0aec0;
          opacity: 1;
        }
        #modalContent::-webkit-scrollbar {
          width: 6px;
        }
        #modalContent::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.1);
          border-radius: 3px;
        }
        #modalContent::-webkit-scrollbar-thumb {
          background: rgba(76,81,191,0.3);
          border-radius: 3px;
        }
        #modalContent::-webkit-scrollbar-thumb:hover {
          background: rgba(76,81,191,0.5);
        }
      `}
          </style>
          <div
            style={{
              backgroundColor: "#f9f9ff",
              padding: "35px",
              borderRadius: "28px",
              width: "95%",
              maxWidth: "800px",
              position: "relative",
              display: "flex",
              flexDirection: window.innerWidth > 768 ? "row" : "column",
              gap: "25px",
              boxShadow: "0 25px 50px rgba(76,81,191,0.25)",
              border: "1px solid rgba(255,255,255,0.9)",
              animationName: "scaleIn",
              animationDuration: "0.5s",
              animationTimingFunction: "cubic-bezier(0.175, 0.885, 0.32, 1.275)",
              minHeight: "auto",
              maxHeight: "90vh", // allow up to 90% of viewport height
              overflowY: "auto", // enable scroll within modal
              margin: "20px 0", // add margin for better spacing
            }}
            onClick={(e) => e.stopPropagation()}
            id="modalContent"
          >
            <button
              onClick={() => {
                const modal = document.getElementById("modalOverlay");
                const content = document.getElementById("modalContent");
                if (modal && content) {
                  content.style.animationName = "scaleOut";
                  modal.style.animationName = "fadeOut";
                  content.style.animationDuration = "0.4s";
                  modal.style.animationDuration = "0.4s";
                  setTimeout(() => setSelectedIndustry(null), 380);
                } else {
                  setSelectedIndustry(null);
                }
              }}
              style={{
                position: "absolute",
                top: "15px",
                right: "15px",
                background: "linear-gradient(135deg, #f56565, #e53e3e)",
                color: "white",
                border: "none",
                borderRadius: "50%",
                width: "36px",
                height: "36px",
                cursor: "pointer",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                fontSize: "16px",
                fontWeight: "bold",
                boxShadow: "0 4px 8px rgba(229,62,62,0.3)",
                transition: "all 0.3s ease",
              }}
              onMouseOver={(e) => {
                e.target.style.background = "linear-gradient(135deg, #e53e3e, #c53030)";
                e.target.style.transform = "scale(1.1)";
                e.target.style.boxShadow = "0 6px 12px rgba(229,62,62,0.5)";
              }}
              onMouseOut={(e) => {
                e.target.style.background = "linear-gradient(135deg, #f56565, #e53e3e)";
                e.target.style.transform = "scale(1)";
                e.target.style.boxShadow = "0 4px 8px rgba(229,62,62,0.3)";
              }}
            >
              ×
            </button>

            <div
              style={{
                width: typeof window !== "undefined" && window.innerWidth > 768 ? "40%" : "100%",
                display: "flex",
                flexDirection: "column",
                gap: "16px",
                justifyContent: "center",
                alignItems: "center",
              }}
            >
              {selectedIndustry?.image && (
                <img
                  src={selectedIndustry.image}
                  alt={selectedIndustry.text}
                  style={{
                    width: "100%",
                    maxHeight: "280px",
                    objectFit: "cover",
                    borderRadius: "12px",
                    border: "2px solid #fff",
                    boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
                  }}
                />
              )}
            </div>

            <form
              onSubmit={handleModalFormSubmit}
              onFocus={() => {
                if (!hasStartedRef.current) {
                  hasStartedRef.current = true;
                  trackEvent("form_start", { label: `Industry Modal: ${selectedIndustry?.text || ""}` });
                }
              }}
              style={{
                display: "flex",
                flexDirection: "column",
                width: window.innerWidth > 768 ? "60%" : "100%",
                gap: "16px",
              }}
            >
              <input type="text" name="website_url" value={honeypot} onChange={e => setHoneypot(e.target.value)} tabIndex={-1} autoComplete="off" aria-hidden="true" style={{ position: "absolute", left: "-9999px", width: "1px", height: "1px", opacity: 0 }} />
              <h3
                style={{
                  fontSize: "24px",
                  background: "#FF5E14",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  fontWeight: "700",
                  margin: "0 0 10px 0",
                  textAlign: "center",
                  letterSpacing: "0.5px",
                  fontFamily: "'Montserrat', 'Poppins', sans-serif",
                }}
              >
                {selectedIndustry.text}
              </h3>

              {/* Full Name */}
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", fontSize: "16px", zIndex: "2" }}>👤</span>
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                  style={{
                    padding: "14px 14px 14px 45px",
                    border: "2px solid #e2e8f0",
                    borderRadius: "14px",
                    width: "100%",
                    color: "#2d3748",
                    fontSize: "16px",
                    fontFamily: "'Montserrat', 'Poppins', sans-serif",
                    fontWeight: "400",
                    outline: "none",
                    backgroundColor: "rgba(255,255,255,0.8)",
                    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
                    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  }}
                  required
                />
              </div>
              {/* Company Name */}
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", fontSize: "16px", zIndex: "2" }}>🏢</span>
                <input
                  type="text"
                  name="company"
                  placeholder="Company Name *"
                  value={formData.company}
                  onChange={e => setFormData({ ...formData, company: e.target.value })}
                    style={{
                    padding: "14px 14px 14px 45px",
                    border: "2px solid #e2e8f0",
                    borderRadius: "14px",
                    width: "100%",
                    color: "#2d3748",
                      fontSize: "16px",
                    fontFamily: "'Montserrat', 'Poppins', sans-serif",
                    fontWeight: "400",
                    outline: "none",
                    backgroundColor: "rgba(255,255,255,0.8)",
                    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
                    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  }}
                  required
                />
              </div>
              {/* Email */}
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", fontSize: "16px", zIndex: "2" }}>✉️</span>
                  <input
                  type="email"
                  name="email"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={e => setFormData({ ...formData, email: e.target.value })}
                    style={{
                      padding: "14px 14px 14px 45px",
                      border: "2px solid #e2e8f0",
                      borderRadius: "14px",
                      width: "100%",
                      color: "#2d3748",
                      fontSize: "16px",
                      fontFamily: "'Montserrat', 'Poppins', sans-serif",
                      fontWeight: "400",
                      outline: "none",
                      backgroundColor: "rgba(255,255,255,0.8)",
                      boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
                      transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                    }}
                  required
                />
              </div>
              {/* Mobile No */}
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", fontSize: "16px", zIndex: "2" }}>📱</span>
                <input
                  type="tel"
                  name="mobile"
                  placeholder="Mobile No *"
                  value={formData.mobile}
                  onChange={e => setFormData({ ...formData, mobile: e.target.value })}
                  style={{
                    padding: "14px 14px 14px 45px",
                    border: "2px solid #e2e8f0",
                    borderRadius: "14px",
                    width: "100%",
                    color: "#2d3748",
                    fontSize: "16px",
                    fontFamily: "'Montserrat', 'Poppins', sans-serif",
                    fontWeight: "400",
                    outline: "none",
                    backgroundColor: "rgba(255,255,255,0.8)",
                    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
                    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  }}
                  required
                />
              </div>
              {/* Your Requirements */}
              <div style={{ position: "relative" }}>
                <span style={{ position: "absolute", left: "15px", top: "50%", transform: "translateY(-50%)", fontSize: "16px", zIndex: "2" }}>📋</span>
                <input
                  type="text"
                  name="requirements"
                  placeholder="Your Requirements *"
                  value={formData.requirements}
                  onChange={e => setFormData({ ...formData, requirements: e.target.value })}
                  style={{
                    padding: "14px 14px 14px 45px",
                    border: "2px solid #e2e8f0",
                    borderRadius: "14px",
                    width: "100%",
                    color: "#2d3748",
                    fontSize: "16px",
                    fontFamily: "'Montserrat', 'Poppins', sans-serif",
                    fontWeight: "400",
                    outline: "none",
                    backgroundColor: "rgba(255,255,255,0.8)",
                    boxShadow: "inset 0 2px 4px rgba(0,0,0,0.05)",
                    transition: "all 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  }}
                  required
                  />
                </div>

              <button
                type="submit"
                style={{
                  background: "#FF5E14",
                  color: "#ffffff",
                  padding: "16px 28px",
                  border: "none",
                  borderRadius: "14px",
                  fontSize: "17px",
                  fontWeight: "600",
                  letterSpacing: "0.5px",
                  cursor: loading ? 'not-allowed' : 'pointer',
                  marginTop: "10px",
                  transition: "all 0.5s cubic-bezier(0.175, 0.885, 0.32, 1.275)",
                  boxShadow: "0 6px 15px rgba(76,81,191,0.3)",
                  textTransform: "uppercase",
                  opacity: loading ? 0.7 : 1
                }}
                disabled={loading}
                onMouseOver={(e) => {
                  if (!loading) {
                  e.target.style.background = "#FF5E14";
                  e.target.style.boxShadow = "0 8px 20px rgba(76,81,191,0.5)";
                  e.target.style.transform = "translateY(-3px) scale(1.02)";
                  e.target.style.letterSpacing = "1px";
                  }
                }}
                onMouseOut={(e) => {
                  if (!loading) {
                  e.target.style.background = "#FF5E14";
                  e.target.style.boxShadow = "0 6px 15px rgba(76,81,191,0.3)";
                  e.target.style.transform = "translateY(0) scale(1)";
                  e.target.style.letterSpacing = "0.5px";
                  }
                }}
              >
                {loading ? 'Submitting...' : 'Submit'}
              </button>
            </form>
          </div>
        </div>
      )}

      {modal.open && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100vw', height: '100vh', background: 'rgba(0,0,0,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 99999 }} onClick={() => setModal({ ...modal, open: false })}>
          <div style={{ background: '#fff', padding: '32px 48px', borderRadius: '16px', boxShadow: '0 8px 32px rgba(0,0,0,0.2)', textAlign: 'center', minWidth: '300px', fontSize: '18px', color: modal.success ? 'green' : 'red', fontWeight: 'bold', position: 'relative' }}>
            <span style={{ position: 'absolute', top: 8, right: 16, cursor: 'pointer', fontSize: 24, color: '#888' }} onClick={() => setModal({ ...modal, open: false })}>×</span>
            {modal.message}
          </div>
        </div>
      )}

    </section>
  );
}
