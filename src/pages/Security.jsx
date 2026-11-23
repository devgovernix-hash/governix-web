import React from "react";
import SecurityHero from "@/components/security/SecurityHero";
import SecurityCardsSection from "@/components/security/SecurityCardsSection";
import ContactSection from "@/components/home/ContactSection";

function Security() {
  return (
    <main id="top" className="governix-site">
      <SecurityHero />
      <SecurityCardsSection />
      <ContactSection />
    </main>
  );
}

export default Security;
