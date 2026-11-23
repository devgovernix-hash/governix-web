import React from "react";
import SecurityHero from "@/components/security/SecurityHero";
import SecurityCardsSection from "@/components/security/SecurityCardsSection";
import EnterpriseSecuritySection from "@/components/features/EnterpriseSecuritySection";
import KeySecurityFeatures from "@/components/security/KeySecurityFeatures";
import ContactSection from "@/components/home/ContactSection";

function Security() {
  return (
    <main id="top" className="governix-site">
      <SecurityHero />
      <SecurityCardsSection />
      <EnterpriseSecuritySection />
      <KeySecurityFeatures />
      <ContactSection />
    </main>
  );
}

export default Security;
