import React from "react";
import PlatformHero from "@/components/platform/PlatformHero";
import PlatformOverview from "@/components/platform/PlatformOverview";
import PlatformArchitecture from "@/components/platform/PlatformArchitecture";
import PlatformGovernance from "@/components/platform/PlatformGovernance";
import PlatformGettingStarted from "@/components/platform/PlatformGettingStarted";
import PlatformIntegrations from "@/components/platform/PlatformIntegrations";
import PlatformCTA from "@/components/platform/PlatformCTA";

function Platform() {
  return (
    <main id="top" className="governix-site">
      <PlatformHero />
      <PlatformOverview />
      <PlatformArchitecture />
      <PlatformGovernance />
      <PlatformGettingStarted />
      <PlatformIntegrations />
      <PlatformCTA />
    </main>
  );
}

export default Platform;
