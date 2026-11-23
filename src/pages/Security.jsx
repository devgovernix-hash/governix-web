import React from "react";
import SecurityHero from "@/components/security/SecurityHero";
import EnterpriseSecuritySection from "@/components/features/EnterpriseSecuritySection";
import ContactSection from "@/components/home/ContactSection";

function Security() {
  return (
    <main id="top" className="governix-site">
      <SecurityHero />
      <EnterpriseSecuritySection />
      <ContactSection />
    </main>
  );
}

export default Security;
