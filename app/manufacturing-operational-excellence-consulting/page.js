"use client";

import React, { useState } from "react";
import ModernLayout from "@/components/layout/ModernLayout";
import ContactFormModal from "@/components/ContactFormModal";

import HeroSection from "./components/HeroSection";
import ExecutiveOverview from "./components/ExecutiveOverview";
import ObjectivesSection from "./components/ObjectivesSection";
import ChallengesSection from "./components/ChallengesSection";
import ComparisonSection from "./components/ComparisonSection";
import ClientFeedbackSection from "./components/ClientFeedbackSection";
import CaseStudiesSection from "./components/CaseStudiesSection";
import IndustriesServedSection from "./components/IndustriesServedSection";
import ImplementationProcessSection from "./components/ImplementationProcessSection";
import BenefitsAndClientsSection from "./components/BenefitsAndClientsSection";
import FAQSection from "./components/FAQSection";
import BottomCTA from "./components/BottomCTA";

export default function OperationalExcellenceConsultingPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalButtonText, setModalButtonText] = useState(
    "Request OpEx Consultation"
  );

  const openModal = (buttonText) => {
    setModalButtonText(buttonText || "Request OpEx Consultation");
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalButtonText("Request OpEx Consultation");
  };

  return (
    <ModernLayout>
      <div className="modern-page bg-white text-slate-800 antialiased selection:bg-[#ff5722] selection:text-white">
        {/* 1. Split Hero with Outcome Bullets & Lead Form */}
        <HeroSection onOpenModal={openModal} />

        {/* 2. Holistic OpEx Overview, 6 Improvement Areas & Labeled Skill Matrix */}
        <ExecutiveOverview />

        {/* 3. Objectives of Operational Excellence (Updated 3 Visuals) */}
        <ObjectivesSection />

        {/* 4. 5 Key Challenges + Strategic Consulting Resolution */}
        <ChallengesSection onOpenModal={openModal} />

        {/* 5. Operational Excellence vs. Process Improvement */}
        <ComparisonSection onOpenModal={openModal} />

        {/* 6. Client's Heartfelt Feedback (No YouTube Embed) */}
        <ClientFeedbackSection />

        {/* 7. Real-World Operational Excellence Case Studies */}
        <CaseStudiesSection onOpenModal={openModal} />

        {/* 8. Serving Manufacturing Industries (Crawlable Sector Grid) */}
        <IndustriesServedSection />

        {/* 9. 5-Phase Operational Excellence Implementation Process */}
        <ImplementationProcessSection onOpenModal={openModal} />

        {/* 10. Tangible Benefits CTA & Our Clients Portfolio */}
        <BenefitsAndClientsSection onOpenModal={openModal} />

        {/* 11. Accessible FAQs (Synced with JSON-LD) */}
        <FAQSection />

        {/* 12. Pre-Footer Conversion Banner */}
        <BottomCTA onOpenModal={openModal} />
      </div>

      <ContactFormModal
        open={isModalOpen}
        onClose={closeModal}
        buttonText={modalButtonText}
      />
    </ModernLayout>
  );
}
