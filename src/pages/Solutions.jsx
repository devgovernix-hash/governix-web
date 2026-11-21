import React from "react";
import SolutionsHero from "@/components/solutions/SolutionsHero";
import BankingChallenges from "@/components/solutions/BankingChallenges";
import OurBankingSolutions from "@/components/solutions/OurBankingSolutions";
import IntelligentBankingKnowledge from "@/components/solutions/IntelligentBankingKnowledge";
import SolutionsCTA from "@/components/solutions/SolutionsCTA";

function Solutions() {
  return (
    <main id="top" className="governix-site">
      <SolutionsHero />
      <BankingChallenges />
      <OurBankingSolutions />
      <IntelligentBankingKnowledge />
      <SolutionsCTA />
    </main>
  );
}

export default Solutions;
