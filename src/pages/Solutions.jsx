import React from "react";
import SolutionsHero from "@/components/solutions/SolutionsHero";
import BankingChallenges from "@/components/solutions/BankingChallenges";
import OurBankingSolutions from "@/components/solutions/OurBankingSolutions";
import IntelligentBankingKnowledge from "@/components/solutions/IntelligentBankingKnowledge";
import SolutionsDocs from "@/components/solutions/SolutionsDocs";
import SolutionsCTA from "@/components/solutions/SolutionsCTA";
import FeatureOverview from "@/components/features/FeatureOverview";

function Solutions() {
  return (
    <main id="top" className="governix-site">
      <SolutionsHero />
      {/* <BankingChallenges /> */}
      <OurBankingSolutions />
      <IntelligentBankingKnowledge />
      <SolutionsDocs />
      <FeatureOverview />
      <SolutionsCTA />
    </main>
  );
}

export default Solutions;
