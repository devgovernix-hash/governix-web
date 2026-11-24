import React from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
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

function AnimatedPageRoutes() {
  const location = useLocation();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={location.pathname}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="w-full flex-1"
      >
        <Routes location={location}>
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
      </motion.div>
    </AnimatePresence>
  );
}

function routes() {
  return (
    <div className="governix-site min-h-screen flex flex-col">
      <BrowserRouter>
        <ScrollToTop />
        <Navbar />
        <AnimatedPageRoutes />
        <Footer />
      </BrowserRouter>
    </div>
  );
}

export default routes;
