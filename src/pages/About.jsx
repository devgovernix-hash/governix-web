import React from "react";
import AboutHero from "@/components/about/AboutHero";
import AboutTrustSection from "@/components/about/AboutTrustSection";
import AboutStatsSection from "@/components/about/AboutStatsSection";
import ContactSection from "@/components/home/ContactSection";

function About() {
  return (
    <main id="top" className="governix-site">
      <AboutHero />
      <AboutTrustSection />
      <AboutStatsSection />
      <ContactSection />
    </main>
  );
}

export default About;
