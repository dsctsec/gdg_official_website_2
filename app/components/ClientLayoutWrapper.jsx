"use client";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { usePathname } from "next/navigation";
import { GridBackground } from "./GridBackground";
import Chatbot from "./Chatbot";
import PageTransitionProvider from "./PageTransitionProvider";
import { ThemeProvider } from "./ThemeProvider";

export default function ClientLayoutWrapper({ children }) {
  const pathname = usePathname();

  return (
    <ThemeProvider>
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
