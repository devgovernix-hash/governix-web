import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "@/components/common/Brand";
import { capabilities, documents, workflow } from "@/utils/homeData";

function Footer({ setActiveUseCase }) {
  return (
    <>
      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-brand-column">
            <Brand showText />
            <p>
              Institutional knowledge, thoughtfully governed. Built to bring
              banking organizations, documents and people together.
            </p>
            <a
              className="footer-contact-link"
              href="mailto:?subject=Governix%20enquiry"
            >
              Get in touch <ArrowUpRight />
            </a>
          </div>
          <div className="footer-column">
            <span>PLATFORM</span>
            <Link to="/platform">Overview</Link>
            <Link to="/features">Core features</Link>
            <Link to="/#documents">Document governance</Link>
            <Link to="/#intelligence">Knowledge intelligence</Link>
            <Link to="/#access">Access management</Link>
          </div>
          <div className="footer-column">
            <span>BANKING SOLUTIONS</span>
            <Link to="/solutions">Overview</Link>
            <Link to="/#use-cases" onClick={() => setActiveUseCase?.(0)}>
              Banking policies
            </Link>
            <Link to="/#use-cases" onClick={() => setActiveUseCase?.(1)}>
              Branch operations
            </Link>
            <Link to="/#use-cases" onClick={() => setActiveUseCase?.(2)}>
              Compliance knowledge
            </Link>
            <Link to="/#use-cases" onClick={() => setActiveUseCase?.(4)}>
              Standard procedures
            </Link>
          </div>
          <div className="footer-column">
            <span>GOVERNIX</span>
            <Link to="/about">About Us</Link>
            <Link to="/#organization">Organization</Link>
            <Link to="/#workflow">How it works</Link>
            <Link to="/#capabilities">Capabilities</Link>
            <Link to="/#contact">Contact</Link>
          </div>
          <div className="footer-column footer-column--legal">
            <span>INFORMATION</span>
            <Link to="/about">About Us</Link>
            <Link to="/#contact">Privacy policy</Link>
            <Link to="/#contact">Terms & conditions</Link>
            <Link to="/#contact">
              Sign in <ArrowUpRight />
            </Link>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Governix. All rights reserved.</span>
          <span>Banking knowledge, governed with care.</span>
          <Link to="/#top">
            BACK TO TOP <ArrowUpRight />
          </Link>
        </div>
      </footer>
    </>
  );
}

export default Footer;
