import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const { pathname, hash } = useLocation();
  const [showScrollTop, setShowScrollTop] = useState(false);

  // 1. Disable browser automatic scroll restoration so page navigation starts at top
  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }
  }, []);

  // 2. Automatically scroll to top (or to hash anchor) on page navigation
  useEffect(() => {
    if (hash) {
      // If there's an anchor hash (e.g. #architecture), poll for target element
      // across page transitions (AnimatePresence mode="wait" transition delay)
      let attempts = 0;
      const maxAttempts = 25; // 25 * 40ms = 1000ms max
      const interval = setInterval(() => {
        attempts += 1;
        try {
          const element = document.querySelector(hash);
          if (element) {
            clearInterval(interval);
            element.scrollIntoView({ behavior: "smooth", block: "start" });
          } else if (attempts >= maxAttempts) {
            clearInterval(interval);
            window.scrollTo({ top: 0, left: 0, behavior: "instant" });
            document.documentElement.scrollTop = 0;
            document.body.scrollTop = 0;
          }
        } catch {
          clearInterval(interval);
        }
      }, 40);

      return () => clearInterval(interval);
    } else {
      // Normal page navigation: immediately start at the very top
      window.scrollTo({ top: 0, left: 0, behavior: "instant" });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;

      // Ensure position is at the very top across render frames
      const frame = requestAnimationFrame(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      });

      const timer = setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: "instant" });
        document.documentElement.scrollTop = 0;
        document.body.scrollTop = 0;
      }, 40);

      return () => {
        cancelAnimationFrame(frame);
        clearTimeout(timer);
      };
    }
  }, [pathname, hash]);

  // 2. Track window scroll position for the floating "Scroll To Top" button
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 320) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return <></>;
}
