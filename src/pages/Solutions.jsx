import React from "react";
import SolutionsHero from "@/components/solutions/SolutionsHero";
import SolutionsPillars from "@/components/solutions/SolutionsPillars";
import SolutionsChallenges from "@/components/solutions/SolutionsChallenges";
import SolutionsWorkflow from "@/components/solutions/SolutionsWorkflow";
import SolutionsCTA from "@/components/solutions/SolutionsCTA";

function Solutions() {
  return (
    <main id="top" className="governix-site">
      <SolutionsHero />
      <SolutionsPillars />
      <SolutionsChallenges />
      <SolutionsWorkflow />
      <SolutionsCTA />
    </main>
  );
}

export default Solutions;
