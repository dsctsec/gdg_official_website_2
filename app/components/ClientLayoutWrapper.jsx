"use client";
import { useEffect, useState } from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Loader from "./Loader";
import { usePathname } from "next/navigation";
import { GridBackground } from "./GridBackground";
import Chatbot from "./Chatbot";
import PageTransitionProvider from "./PageTransitionProvider";
import { ThemeProvider } from "./ThemeProvider";
import { AnimatePresence, motion } from "framer-motion";

export default function ClientLayoutWrapper({ children }) {
  const pathname = usePathname();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isAutomated =
      typeof navigator !== "undefined" && Boolean(navigator.webdriver);

    if (reduced || isAutomated) {
      setLoading(false);
      return;
    }

    const timer = setTimeout(() => {
      setLoading(false);
    }, 3700);

    return () => clearTimeout(timer);
  }, []);

  return (
    <ThemeProvider>
      <AnimatePresence>
        {loading && (
          <motion.div
            key="startup-loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="fixed inset-0 z-[95]"
          >
            <Loader />
          </motion.div>
        )}
      </AnimatePresence>
      <PageTransitionProvider>
        <div className="min-h-screen flex flex-col bg-paper text-ink">
          <Navbar />
          <GridBackground>
            <main data-transition-main key={pathname} className="flex-1">
              {children}
            </main>
          </GridBackground>
          <Footer />
          <Chatbot />
        </div>
      </PageTransitionProvider>
    </ThemeProvider>
  );
}
