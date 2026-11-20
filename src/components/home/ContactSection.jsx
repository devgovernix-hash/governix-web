import { ArrowRight, ArrowUpRight, Building2, Command, FileText, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { documents } from "@/utils/homeData";

function ContactSection() {
  return (
    <>
      <section id="contact" className="contact-section">
        <div className="contact-inner">
          <div className="contact-ornament" aria-hidden="true">
            <span className="contact-ring contact-ring--outer" />
            <span className="contact-ring contact-ring--middle" />
            <span className="contact-ring contact-ring--inner" />
            <span className="contact-core">
              <Command />
            </span>
            <span className="contact-node contact-node--one">
              <FileText />
            </span>
            <span className="contact-node contact-node--two">
              <Building2 />
            </span>
            <span className="contact-node contact-node--three">
              <Sparkles />
            </span>
          </div>
          <div className="contact-copy">
            <span className="contact-eyebrow">
              <span /> INSTITUTIONAL KNOWLEDGE, CONNECTED
            </span>
            <h2>
              Bring your banking
              <br />
              knowledge <span>together.</span>
            </h2>
            <p>
              Discover how Governix connects institutions, documents and intelligent information
              discovery.
            </p>
            <div className="contact-actions">
              <Button asChild className="contact-cta">
                <a href="mailto:?subject=Governix%20demo%20request">
                  Book a demo <ArrowUpRight />
                </a>
              </Button>
              <a className="contact-secondary" href="#platform">
                Explore the platform <ArrowRight />
              </a>
            </div>
          </div>
          <div className="contact-coordinate">
            GOVERNIX <span>·</span> BANKING KNOWLEDGE PLATFORM
          </div>
        </div>
      </section>
    </>
  );
}

export default ContactSection;
