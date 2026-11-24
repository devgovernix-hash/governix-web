import React from "react";
import SecurityHero from "@/components/security/SecurityHero";
import ContinuousSecuritySection from "@/components/security/ContinuousSecuritySection";
import SecurityCardsSection from "@/components/security/SecurityCardsSection";
import KeySecurityFeatures from "@/components/security/KeySecurityFeatures";
import SecurityDeploymentSection from "@/components/security/SecurityDeploymentSection";
import ContactSection from "@/components/home/ContactSection";

function Security() {
  return (
    <main id="top" className="governix-site">
      <SecurityHero />
      <SecurityDeploymentSection />
      <KeySecurityFeatures />
      <SecurityCardsSection />
      <ContinuousSecuritySection />
      <ContactSection />
    </main>
  );
}

export default Security;
