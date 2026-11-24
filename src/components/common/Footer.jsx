import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "@/components/common/Brand";

function Footer() {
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
            <Link className="footer-contact-link" to="/contact">
              Get in touch <ArrowUpRight />
            </Link>
          </div>

          <div className="footer-column">
            <span>PLATFORM</span>
            <Link to="/platform">Overview</Link>
            <Link to="/platform#architecture">Architecture</Link>
            <Link to="/platform#governance">Governance</Link>
            <Link to="/platform#integrations">Integrations</Link>
            <Link to="/features#core-features">Core Features</Link>
          </div>

          <div className="footer-column">
            <span>BANKING SOLUTIONS</span>
            <Link to="/solutions">Overview</Link>
            <Link to="/solutions#challenges">Core Challenges</Link>
            <Link to="/solutions#solutions-grid">Banking Solutions</Link>
            <Link to="/solutions#knowledge">Knowledge Engine</Link>
            <Link to="/#workflow">Operational Workflow</Link>
          </div>

          <div className="footer-column">
            <span>GOVERNIX</span>
            <Link to="/about">About Us</Link>
            <Link to="/about#principles">Our Principles</Link>
            <Link to="/about#values">Core Values</Link>
            <Link to="/security">Security & Trust</Link>
            <Link to="/contact">Get in Touch</Link>
          </div>

          <div className="footer-column footer-column--legal">
            <span>INFORMATION</span>
            <Link to="/security#deployment">Deployment & Audit</Link>
            <Link to="/security#security-features">Security Features</Link>
            <Link to="/security#cryptographic-grid">Cryptographic Grid</Link>
            <Link to="/privacy-policy">Privacy Policy</Link>
            <Link to="/terms-conditions">Terms & Conditions</Link>
          </div>
        </div>

        <div className="footer-bottom !text-[14px]">
          <span>© 2026 Governix. All rights reserved.</span>
          <span>Banking knowledge, governed with care.</span>
          <span>
            Developed by{" "}
            <a
              href="https://techrabbit.io/"
              target="_blank"
              rel="noopener noreferrer"
              style={{ color: "#eb5e28", fontWeight: 600 }}
              className="footer-techrabbit-link font-semibold transition-colors underline-offset-4 hover:underline cursor-pointer"
            >
              TechRabbit
            </a>
          </span>
        </div>
      </footer>
    </>
  );
}

export default Footer;
