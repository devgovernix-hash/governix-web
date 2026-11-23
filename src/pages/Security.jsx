import React from "react";
import SecurityHero from "@/components/security/SecurityHero";
import SecurityDeploymentSection from "@/components/security/SecurityDeploymentSection";
import SecurityCardsSection from "@/components/security/SecurityCardsSection";
import KeySecurityFeatures from "@/components/security/KeySecurityFeatures";
import ContactSection from "@/components/home/ContactSection";

function Security() {
  return (
    <main id="top" className="governix-site">
      <SecurityHero />
      <SecurityCardsSection />
      <KeySecurityFeatures />
      <SecurityDeploymentSection />
      <ContactSection />
    </main>
  );
}

export default Security;
