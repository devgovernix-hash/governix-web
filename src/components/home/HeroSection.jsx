import {
  ArrowRight,
  ArrowUpRight,
  CircleCheck,
  Command,
  FileCheck2,
  ShieldCheck,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import ProductWindow from "@/components/home/ProductWindow";
import { documents } from "@/utils/homeData";

function HeroSection() {
  return (
    <>
      <section className="hero-section">
        <div className="hero-inner">
          <div className="hero-copy">
            <span className="hero-eyebrow">
              <span className="hero-eyebrow-mark">
                <Command />
              </span>{" "}
              BANKING KNOWLEDGE, CONNECTED
            </span>
            <h1>
              Smarter banking knowledge.
              <br />
              <span>Clearer institutional decisions.</span>
            </h1>
            <p>
              Governix connects banking organizations, institutional documents and AI-powered
              knowledge discovery in one structured platform.
            </p>
            <div className="hero-actions">
              <Button asChild className="primary-cta">
                <a href="#platform">
                  Explore Governix <ArrowRight />
                </a>
              </Button>
              <a className="secondary-cta" href="#contact">
                Book a demo <ArrowUpRight />
              </a>
            </div>
            <div className="hero-assurance">
              <span>
                <ShieldCheck /> Built for institutional governance
              </span>
              <i /> <span>Every answer, grounded in a source</span>
            </div>
          </div>
          <div className="hero-art">
            <div className="hero-ambient-mark hero-ambient-mark--one" />
            <div className="hero-ambient-mark hero-ambient-mark--two" />
            <ProductWindow />
            <div className="hero-floating-note">
              <span className="floating-note-icon">
                <FileCheck2 />
              </span>
              <span>
                <b>Source verified</b>
                <small>Approved · Version 3.2</small>
              </span>
              <CircleCheck />
            </div>
          </div>
        </div>
        <div className="hero-bottomline">
          <span>ONE CONNECTED KNOWLEDGE PLATFORM</span>
          <span>
            ORGANIZATIONS <i /> DOCUMENTS <i /> INTELLIGENCE <i /> ACCESS
          </span>
        </div>
      </section>
    </>
  );
}

export default HeroSection;
