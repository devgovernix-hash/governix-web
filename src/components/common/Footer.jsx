import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import Brand from "@/components/common/Brand";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-main">
        {/* Brand Column */}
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

        {/* 1. Platform Column */}
        <div className="footer-column">
          <span>PLATFORM</span>
          <Link to="/platform">Platform Overview</Link>
          <Link to="/solutions">Banking Solutions</Link>
          <Link to="/platform">Architecture</Link>
          <Link to="/platform">CBS Gateway</Link>
        </div>

        {/* 2. Features Column - Prominent */}
        <div className="footer-column">
          <span>FEATURES</span>
          <Link to="/features">Features Overview</Link>
          <Link to="/features">Banking Copilot</Link>
          <Link to="/features">Circular Grounding</Link>
          <Link to="/features">SOP Intelligence</Link>
        </div>

        {/* 3. Security Column - Prominent */}
        <div className="footer-column">
          <span>SECURITY</span>
          <Link to="/security">Security Overview</Link>
          <Link to="/security">FIPS 140-3 HSM</Link>
          <Link to="/security">Zero-Trust Isolation</Link>
          <Link to="/security">Compliance Audit</Link>
        </div>

        {/* 4. Company & Legal Column */}
        <div className="footer-column footer-column--legal">
          <span>COMPANY & LEGAL</span>
          <Link to="/about">About Us</Link>
          <Link to="/contact">Book a Demo</Link>
          <Link to="/privacy-policy">Privacy Policy</Link>
          <Link to="/terms-conditions">Terms & Conditions</Link>
        </div>
      </div>

      {/* Footer Bottom Bar */}
      <div className="footer-bottom">
        <span>© 2026 Governix. All rights reserved.</span>
        <span>Banking knowledge, governed with care.</span>
      </div>
    </footer>
  );
}

export default Footer;
