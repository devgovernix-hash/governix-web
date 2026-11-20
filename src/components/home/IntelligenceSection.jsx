import { ShieldCheck } from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import AssistantWorkspace from "@/components/home/AssistantWorkspace";
import { documents } from "@/utils/homeData";

function IntelligenceSection() {
  return (
    <>
      <section id="intelligence" className="intelligence-section">
        <div className="intelligence-inner">
          <div className="intelligence-heading">
            <SectionIntro
              eyebrow="GOVERNIX KNOWLEDGE ASSISTANT"
              title="Ask questions. Discover answers. Verify every source."
              description="Give banking professionals a simpler way to find relevant information from authorized institutional documents."
            />
            <div className="intelligence-proof">
              <span className="proof-icon">
                <ShieldCheck />
              </span>
              <span>
                <b>Grounded in your knowledge.</b>
                <small>Each answer points back to an approved source.</small>
              </span>
            </div>
          </div>
          <AssistantWorkspace />
          <div className="intelligence-foot">
            <span>CONTEXTUAL ANSWERS, NOT BLACK BOXES</span>
            <span>
              Authorized documents <i /> Source citations <i /> Page-level references
            </span>
          </div>
        </div>
      </section>
    </>
  );
}

export default IntelligenceSection;
