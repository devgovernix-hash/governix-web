import { ArrowUpRight } from "lucide-react";
import Brand from "@/components/common/Brand";
import { capabilities, documents, workflow } from "@/utils/homeData";

function Footer({ setActiveUseCase }) {
  return (
    <>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Brand />
            <p>
              Institutional knowledge, thoughtfully governed. Built to bring banking organizations,
              documents and people together.
            </p>
            <a className="footer-contact-link" href="mailto:?subject=Governix%20enquiry">
              Get in touch <ArrowUpRight />
            </a>
          </div>
          <div className="footer-column">
            <span>PLATFORM</span>
            <a href="#platform">Overview</a>
            <a href="#documents">Document governance</a>
            <a href="#intelligence">Knowledge intelligence</a>
            <a href="#access">Access management</a>
          </div>
          <div className="footer-column">
            <span>BANKING SOLUTIONS</span>
            <a href="#use-cases" onClick={() => setActiveUseCase(0)}>
              Banking policies
            </a>
            <a href="#use-cases" onClick={() => setActiveUseCase(1)}>
              Branch operations
            </a>
            <a href="#use-cases" onClick={() => setActiveUseCase(2)}>
              Compliance knowledge
            </a>
            <a href="#use-cases" onClick={() => setActiveUseCase(4)}>
              Standard procedures
            </a>
          </div>
          <div className="footer-column">
            <span>GOVERNIX</span>
            <a href="#organization">Organization</a>
            <a href="#workflow">How it works</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#contact">Contact</a>
          </div>
          <div className="footer-column footer-column--legal">
            <span>INFORMATION</span>
            <a href="#contact">Privacy policy</a>
            <a href="#contact">Terms & conditions</a>
            <a href="#contact">
              Sign in <ArrowUpRight />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Governix. All rights reserved.</span>
          <span>Banking knowledge, governed with care.</span>
          <a href="#top">
            BACK TO TOP <ArrowUpRight />
          </a>
        </div>
      </footer>
    </>
  );
}

export default Footer;
