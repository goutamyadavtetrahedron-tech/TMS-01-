"use client";

import React, { useState } from "react";
import ModernLayout from "@/components/layout/ModernLayout";
import ContactFormModal from "@/components/ContactFormModal";

// Modals
import DownloadBrochureModal from "./components/DownloadBrochureModal";
import SilentMeetingPopup from "./components/SilentMeetingPopup";
import ImageLightboxModal from "./components/ImageLightboxModal";

// Modular Section Components
import HeroSection from "./components/HeroSection";
import ExecutiveOverview from "./components/ExecutiveOverview";
import FourPillarsDojo2 from "./components/FourPillarsDojo2";
import WhyChooseTetrahedron from "./components/WhyChooseTetrahedron";
import ImplementationRoadmap from "./components/ImplementationRoadmap";
import EmpoweringTeamsSection from "./components/EmpoweringTeamsSection";
import FAQSection from "./components/FAQSection";
import BottomCTA from "./components/BottomCTA";

export default function Dojo2Page() {
  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);
  const [lightboxImage, setLightboxImage] = useState(null);

  const handleOpenConsultModal = () => {
    setIsContactModalOpen(true);
  };

  const handleCloseConsultModal = () => {
    setIsContactModalOpen(false);
  };

  const handleOpenBrochureModal = () => {
    setIsBrochureModalOpen(true);
  };

  const handleCloseBrochureModal = () => {
    setIsBrochureModalOpen(false);
  };

  const handleOpenLightbox = (imgSrc) => {
    setLightboxImage(imgSrc);
  };

  const handleCloseLightbox = () => {
    setLightboxImage(null);
  };

  const [activePillarTab, setActivePillarTab] = useState(0);

  const handlePillarSelect = (index) => {
    setActivePillarTab(index);
    const el = document.getElementById("dojo-pillars");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <ModernLayout>
      <div className="modern-page dojo-page-root dojo-2-page-root bg-white text-slate-800 antialiased selection:bg-[#ff5722] selection:text-white">
        {/* 1. Viewport-Fitted Hero with Background Graphic & Dual Actions */}
        <HeroSection
          onOpenConsultModal={handleOpenConsultModal}
          onOpenBrochureModal={handleOpenBrochureModal}
          onSelectPillar={handlePillarSelect}
        />

        {/* 2. Executive Overview & Methodology: The Shift to Phygital Ecosystem */}
        <ExecutiveOverview />

        {/* 3. The 4 Core Pillars of DOJO 2.0: Interactive 4-Tab Interface */}
        <FourPillarsDojo2
          activeTab={activePillarTab}
          onTabChange={setActivePillarTab}
        />

        {/* 4. Why Partner with Tetrahedron: 13 Turnkey Capabilities & Advantage Capstone */}
        <WhyChooseTetrahedron onOpenConsultModal={handleOpenConsultModal} />

        {/* 5. Our Approach to Implementing DOJO 2.0: 6-Step Visual Stepper + Full Blueprint Lightbox */}
        <ImplementationRoadmap onOpenImage={handleOpenLightbox} />

        {/* 6. Industry Leaders: Empowering Teams Across Industries */}
        <EmpoweringTeamsSection />

        {/* 7. Curated Top 8 FAQs with Minimalist Line-Divider Accordions */}
        <FAQSection />

        {/* 8. Ready to Future-Proof Your Workforce CTA */}
        <BottomCTA
          onOpenConsultModal={handleOpenConsultModal}
          onOpenBrochureModal={handleOpenBrochureModal}
        />

        {/* Floating Silent Meeting Pop-up from Below */}
        <SilentMeetingPopup onOpenConsultModal={handleOpenConsultModal} />

        {/* Technical Specification Brochure Download Modal */}
        <DownloadBrochureModal
          open={isBrochureModalOpen}
          onClose={handleCloseBrochureModal}
          onOpenConsultModal={handleOpenConsultModal}
        />

        {/* Consultation Contact Form Modal */}
        <ContactFormModal
          open={isContactModalOpen}
          onClose={handleCloseConsultModal}
          buttonText="Schedule Consultation"
        />

        {/* Image Zoom Lightbox Modal */}
        <ImageLightboxModal
          isOpen={!!lightboxImage}
          onClose={handleCloseLightbox}
          imageSrc={lightboxImage || ""}
          imageAlt="DOJO 2.0 Technical Architecture Diagram"
        />
      </div>
    </ModernLayout>
  );
}
