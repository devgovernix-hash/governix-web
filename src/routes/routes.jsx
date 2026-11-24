import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";
import ScrollToTop from "../components/common/ScrollToTop";
import Home from "../pages/home";
import Platform from "../pages/Platform";
import Solutions from "../pages/Solutions";
import Features from "../pages/Features";
import Security from "../pages/Security";
import About from "../pages/About";
import Contact from "../pages/Contact";
import PrivacyPolicy from "../pages/legal/PrivacyPolicy";
import TermsConditions from "../pages/legal/TermsConditions";
import NotFound from "../pages/NotFound";

function routes() {
  return (
    <div className="governix-site">
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/platform" element={<Platform />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/features" element={<Features />} />
          <Route path="/security" element={<Security />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy-policy" element={<PrivacyPolicy />} />
          <Route path="/terms-conditions" element={<TermsConditions />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default routes;
