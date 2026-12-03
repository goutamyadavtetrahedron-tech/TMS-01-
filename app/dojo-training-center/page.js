"use client";

import React, { useState } from "react";
import ModernLayout from "@/components/layout/ModernLayout";
import ContactFormModal from "@/components/ContactFormModal";
import DownloadBrochureModal from "./components/DownloadBrochureModal";
import SilentMeetingPopup from "./components/SilentMeetingPopup";

// Modular High-Craft Components
import HeroSection from "./components/HeroSection";
import DojoDefinition from "./components/DojoDefinition";
import WhyChooseTetrahedron from "./components/WhyChooseTetrahedron";
import TenLevelsDojo from "./components/TenLevelsDojo";
import HardwareCatalog from "./components/HardwareCatalog";
import DojoSetupJourney from "./components/DojoSetupJourney";
import EmpoweringTeamsSection from "./components/EmpoweringTeamsSection";
import FAQSection from "./components/FAQSection";
import BottomCTA from "./components/BottomCTA";

export default function DojoTrainingCenterPage() {
  const [isBrochureModalOpen, setIsBrochureModalOpen] = useState(false);
  const [isContactModalOpen, setIsContactModalOpen] = useState(false);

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

  return (
    <ModernLayout>
      <div className="modern-page dojo-page-root bg-white text-slate-800 antialiased selection:bg-[#ff5722] selection:text-white">
        {/* 1. Viewport-Fitted Hero with Real Gurukul Dojo Visual & Integrated Actions */}
        <HeroSection
          onOpenConsultModal={handleOpenConsultModal}
          onOpenBrochureModal={handleOpenBrochureModal}
        />

        {/* 2. DOJO Training Center Definition & Classroom vs. Dojo Hands-On Comparison */}
        <DojoDefinition />

        {/* 3. Why Choose Tetrahedron: 13 Turnkey Capabilities & DOJO 2.0 Dashboards Spotlight */}
        <WhyChooseTetrahedron onOpenConsultModal={handleOpenConsultModal} />

        {/* 4. 10 Levels of DOJO: Progressive Skilling & Competency Ladder */}
        <TenLevelsDojo />

        {/* 5. Industrial Training Simulations We Develop */}
        <HardwareCatalog />

        {/* 6. Setting Up Your DOJO: 8-Step Simple Journey with Floorplan Showcase */}
        <DojoSetupJourney onOpenConsultModal={handleOpenConsultModal} />

        {/* 7. Client Showcase: Empowering Teams Across Industries */}
        <EmpoweringTeamsSection />

        {/* 8. Harmonized Essential FAQs (Curated Top 6 Questions) */}
        <FAQSection />

        {/* 9. Ready to Build High-Impact DOJO Training Center CTA */}
        <BottomCTA
          onOpenConsultModal={handleOpenConsultModal}
          onOpenBrochureModal={handleOpenBrochureModal}
        />

        {/* Silent Floating Pop Up from Below (Centered) */}
        <SilentMeetingPopup onOpenConsultModal={handleOpenConsultModal} />

        {/* Download Technical Brochure Modal */}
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
      </div>
    </ModernLayout>
  );
}
