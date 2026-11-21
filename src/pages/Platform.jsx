import React from "react";
import PlatformHero from "@/components/platform/PlatformHero";
import PlatformOverview from "@/components/platform/PlatformOverview";
import PlatformArchitecture from "@/components/platform/PlatformArchitecture";
import PlatformSecurity from "@/components/platform/PlatformSecurity";
import PlatformIntegrations from "@/components/platform/PlatformIntegrations";
import PlatformCTA from "@/components/platform/PlatformCTA";

function Platform() {
  return (
    <main id="top" className="governix-site">
      <PlatformHero />
      <PlatformOverview />
      <PlatformArchitecture />
      <PlatformSecurity />
      <PlatformIntegrations />
      <PlatformCTA />
    </main>
  );
}

export default Platform;
