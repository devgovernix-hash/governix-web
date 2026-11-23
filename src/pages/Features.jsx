import React from "react";
import FeaturesHero from "@/components/features/FeaturesHero";
import FeatureOverview from "@/components/features/FeatureOverview";
import BankingAssistantSection from "@/components/features/BankingAssistantSection";
import EnterpriseSecuritySection from "@/components/features/EnterpriseSecuritySection";
import ContactSection from "@/components/home/ContactSection";

function Features() {
  return (
    <main id="top" className="governix-site">
      <FeaturesHero />
      <FeatureOverview />
      <EnterpriseSecuritySection />
      <BankingAssistantSection />
      <ContactSection />
    </main>
  );
}

export default Features;
