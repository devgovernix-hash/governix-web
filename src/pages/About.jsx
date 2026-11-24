import React from "react";
import AboutHero from "@/components/about/AboutHero";
import AboutTrustSection from "@/components/about/AboutTrustSection";
import AboutPrinciplesSection from "@/components/about/AboutPrinciplesSection";
import AboutStatsSection from "@/components/about/AboutStatsSection";
import AboutValuesSection from "@/components/about/AboutValuesSection";
import ContactSection from "@/components/home/ContactSection";
import HowItWorksSection from "@/components/features/HowItWorksSection";

function About() {
  return (
    <main id="top" className="governix-site">
      <AboutHero />
      <AboutTrustSection />
      <AboutStatsSection />
      <AboutPrinciplesSection />
      <AboutValuesSection />
      <HowItWorksSection />
      <ContactSection />
    </main>
  );
}

export default About;
