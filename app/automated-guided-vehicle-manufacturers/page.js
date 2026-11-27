"use client";

import React, { useState } from "react";
import ModernLayout from "@/components/layout/ModernLayout";
import ContactFormModal from "@/components/ContactFormModal";
import WowAnimationInit from "@/components/elements/WowAnimationInit";

import HeroSection from "./components/HeroSection";
import HeavyDutyAGV from "./components/HeavyDutyAGV";
import TetrahedronAMRs from "./components/TetrahedronAMRs";
import HeavyDutyRGV from "./components/HeavyDutyRGV";
import CleaningRobot from "./components/CleaningRobot";
import TracklessFlatCars from "./components/TracklessFlatCars";
import AGVsInAction from "./components/AGVsInAction";
import SolutionsForEveryMove from "./components/SolutionsForEveryMove";
import NavigationTypes from "./components/NavigationTypes";
import NavigationTechnologies from "./components/NavigationTechnologies";
import ChargerTypes from "./components/ChargerTypes";
import ServingIndustries from "./components/ServingIndustries";
import MajorClients from "./components/MajorClients";
import Certificates from "./components/Certificates";
import FAQsAndRelated from "./components/FAQsAndRelated";

export default function AGVManufacturersPage() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalButtonText, setModalButtonText] = useState("");

  const openModal = (buttonText) => {
    setModalButtonText(buttonText);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setModalButtonText("");
  };

  return (
    <ModernLayout>
      <WowAnimationInit />
      <div className="w-full overflow-x-hidden">
        <HeroSection onExplore={() => openModal("Contact Us")} />
        <HeavyDutyAGV />
        <TetrahedronAMRs />
        <HeavyDutyRGV />
        <TracklessFlatCars />
        <CleaningRobot />
        <AGVsInAction />
        <SolutionsForEveryMove />
        <NavigationTypes />
        <NavigationTechnologies />
        <ChargerTypes />
        <ServingIndustries />
        <MajorClients />
        <Certificates />
        <FAQsAndRelated />
      </div>

      <ContactFormModal
        open={isModalOpen}
        onClose={closeModal}
        buttonText={modalButtonText || "Contact Us"}
      />
    </ModernLayout>
  );
}
