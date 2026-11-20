import { ArrowRight, Check, Command, FileCheck2, FileText, Search, X } from "lucide-react";
import SectionIntro from "@/components/common/SectionIntro";
import { documents } from "@/utils/homeData";

function WhySection() {
  return (
    <>
      <section className="why-section">
        <div className="why-inner">
          <div className="why-heading">
            <SectionIntro
              eyebrow="WHY GOVERNIX"
              title="More structure for information. More clarity for teams."
              description="Replace fragmented knowledge workflows with a governed, connected institutional workspace."
            />
            <span className="why-mark">
              <span />
              <span />
              <span />
              <span />
            </span>
          </div>
          <div className="transformation">
            <div className="transform-side transform-side--before">
              <div className="transform-label">
                <span className="transform-status" /> WITHOUT A CONNECTED STRUCTURE
              </div>
              <h3>
                Knowledge,
                <br />
                <span>scattered.</span>
              </h3>
              <div className="fragmented-files">
                <span className="fragment-file fragment-file--one">
                  <FileText />
                  <small>policy_final</small>
                </span>
                <span className="fragment-file fragment-file--two">
                  <FileText />
                  <small>circular_v2</small>
                </span>
                <span className="fragment-file fragment-file--three">
                  <FileText />
                  <small>SOP_new!</small>
                </span>
                <span className="fragment-file fragment-file--four">
                  <FileText />
                  <small>scan_004</small>
                </span>
                <span className="fragmented-question">Which one is current?</span>
              </div>
              <ul>
                <li>
                  <X /> Documents scattered across locations
                </li>
                <li>
                  <X /> Difficult to find relevant guidance
                </li>
                <li>
                  <X /> Unclear versions and approvals
                </li>
                <li>
                  <X /> Fragmented access responsibilities
                </li>
              </ul>
            </div>
            <div className="transformation-center">
              <span>
                <ArrowRight />
              </span>
              <small>
                A CLEARER WAY
                <br />
                TO WORK
              </small>
            </div>
            <div className="transform-side transform-side--after">
              <div className="transform-label">
                <span className="transform-status" /> WITH GOVERNIX
              </div>
              <h3>
                Knowledge,
                <br />
                <span>connected.</span>
              </h3>
              <div className="governed-files">
                <span className="governed-files-header">
                  <span>
                    <Command /> Institutional library
                  </span>
                  <span>
                    248 <small>documents</small>
                  </span>
                </span>
                <span className="governed-file-row">
                  <FileCheck2 />
                  <b>KYC Verification Policy</b>
                  <i>v3.2</i>
                  <Check />
                </span>
                <span className="governed-file-row">
                  <FileCheck2 />
                  <b>Loan Processing SOP</b>
                  <i>v2.1</i>
                  <Check />
                </span>
                <span className="governed-file-row">
                  <FileCheck2 />
                  <b>Branch Operations Circular</b>
                  <i>v1.8</i>
                  <Check />
                </span>
                <span className="governed-search">
                  <Search /> Search approved knowledge… <ArrowRight />
                </span>
              </div>
              <ul>
                <li>
                  <Check /> Structured institutional documents
                </li>
                <li>
                  <Check /> Easier, source-grounded discovery
                </li>
                <li>
                  <Check /> Visible version and approval history
                </li>
                <li>
                  <Check /> Role-based access responsibilities
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default WhySection;
