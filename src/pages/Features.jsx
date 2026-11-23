import React from "react";
import FeaturesHero from "@/components/features/FeaturesHero";
import FeatureOverview from "@/components/features/FeatureOverview";
import ContactSection from "@/components/home/ContactSection";

function Features() {
  return (
    <main id="top" className="governix-site">
      <FeaturesHero />
      <FeatureOverview />
      <ContactSection />
    </main>
  );
}

export default Features;
