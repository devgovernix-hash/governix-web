import React from "react";
import SolutionsHero from "@/components/solutions/SolutionsHero";
import BankingChallenges from "@/components/solutions/BankingChallenges";
import SolutionsWorkflow from "@/components/solutions/SolutionsWorkflow";
import SolutionsCTA from "@/components/solutions/SolutionsCTA";

function Solutions() {
  return (
    <main id="top" className="governix-site">
      <SolutionsHero />
      <BankingChallenges />
      <SolutionsCTA />
    </main>
  );
}

export default Solutions;
