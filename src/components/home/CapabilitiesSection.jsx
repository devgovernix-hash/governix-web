import { ArrowRight, Building2, GitBranch, Search } from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { capabilities, operationsCapabilities } from "@/utils/homeData";

function CapabilitiesSection() {
  return (
    <>
      <section className="capabilities-section">
        <div className="capabilities-inner">
          <div className="capabilities-head">
            <SectionIntro
              eyebrow="BUILT FOR BANKING OPERATIONS"
              title="Designed for the real requirements of banking operations."
            />
            <div className="capabilities-head-side">
              <p>
                A considered set of capabilities, built around institutional knowledge and
                accountability.
              </p>
              <a className="text-link" href="#contact">
                Talk to our team <ArrowRight />
              </a>
            </div>
          </div>
          <div className="bento-grid">
            {operationsCapabilities.map(({ title, text, icon: Icon, variant }, index) => (
              <article key={title} className={`bento-tile bento-tile--${variant}`}>
                <div className="bento-tile-top">
                  <span className="bento-icon">
                    <Icon />
                  </span>
                  <span className="bento-number">0{index + 1}</span>
                </div>
                {variant === "feature" && (
                  <div className="bento-visual" aria-hidden="true">
                    <span className="bento-chip bento-chip--root">
                      <Building2 /> Northstar Bank
                    </span>
                    <span className="bento-branches">
                      <span className="bento-chip">
                        <GitBranch /> Downtown
                      </span>
                      <span className="bento-chip">
                        <GitBranch /> Riverside
                      </span>
                      <span className="bento-chip">
                        <GitBranch /> Harbor
                      </span>
                    </span>
                  </div>
                )}
                {variant === "highlight" && (
                  <div className="bento-prompt" aria-hidden="true">
                    <Search /> What changed in the latest KYC policy?
                    <span>Answer with 3 sources</span>
                  </div>
                )}
                <div className="bento-copy">
                  <h3>{title}</h3>
                  <p>{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default CapabilitiesSection;
