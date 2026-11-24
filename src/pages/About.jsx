import React from "react";
import AboutHero from "@/components/about/AboutHero";
import AboutTrustSection from "@/components/about/AboutTrustSection";
import AboutPrinciplesSection from "@/components/about/AboutPrinciplesSection";
import AboutStatsSection from "@/components/about/AboutStatsSection";
import AboutValuesSection from "@/components/about/AboutValuesSection";
import ContactSection from "@/components/home/ContactSection";

function About() {
  return (
    <main id="top" className="governix-site">
      <AboutHero />
      <AboutTrustSection />
      <AboutPrinciplesSection />
      <AboutStatsSection />
      <AboutValuesSection />
      <ContactSection />
    </main>
  );
}

export default About;
