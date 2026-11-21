import React, { useState } from "react";
import HeroSection from "../components/home/HeroSection";
import BankMarquee from "../components/home/BankMarquee";
import PlatformSection from "../components/home/PlatformSection";
import WorkflowSection from "../components/home/WorkflowSection";
import AccessSection from "../components/home/AccessSection";
import CapabilitiesSection from "../components/home/CapabilitiesSection";
import UseCasesSection from "../components/home/UseCasesSection";
import WhySection from "../components/home/WhySection";
import ContactSection from "../components/home/ContactSection";

function Home() {
  const [activeUseCase, setActiveUseCase] = useState(0);

  return (
    <main id="top" className="governix-site">
      <HeroSection />
      <BankMarquee />
      <PlatformSection />
      <WorkflowSection />
      <AccessSection />
      <CapabilitiesSection />
      <UseCasesSection
        activeUseCase={activeUseCase}
        setActiveUseCase={setActiveUseCase}
      />
      <ContactSection />
    </main>
  );
}

export default Home;
