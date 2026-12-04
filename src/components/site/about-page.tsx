"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { useSitePreferences } from "@/lib/site-preferences";
import type { FounderProfile, SitePageId } from "@/types";

import { AboutSection } from "./AboutSection";
import { Footer } from "./footer";
import { FounderModal } from "./founder-modal";
import { Header } from "./header";
import { MobileNavigation } from "./mobile-navigation";

type ResponsiveDevice = "laptop" | "tablet" | "smartphone";

export function AboutPage() {
  const router = useRouter();
  const { language, theme, setLanguage, setTheme } = useSitePreferences("en", "dark");
  const [device, setDevice] = useState<ResponsiveDevice>("laptop");
  const [activeFounder, setActiveFounder] = useState<FounderProfile | null>(null);

  const isDark = theme === "dark";

  useEffect(() => {
    const updateDevice = () => {
      if (window.innerWidth < 640) {
        setDevice("smartphone");
      } else if (window.innerWidth < 1024) {
        setDevice("tablet");
      } else {
        setDevice("laptop");
      }
    };

    updateDevice();
    window.addEventListener("resize", updateDevice, { passive: true });
    return () => window.removeEventListener("resize", updateDevice);
  }, []);

  const handleNavigate = (page: SitePageId) => {
    if (page === "services") router.push("/services");
    else if (page === "portfolio") router.push("/portfolio");
    else if (page === "about") router.push("/about");
    else if (page === "contact") router.push("/contact");
    else if (page === "quote") router.push("/get-started");
    else router.push(`/?page=${page}`);
  };

  const scrollToElement = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div
      className={`min-h-screen font-body ${
        isDark ? "bg-[#090B10] text-[#F4F6FA]" : "bg-[#F8FAFC] text-slate-900"
      }`}
    >
      <Header
        language={language}
        theme={theme}
        onLanguageChange={setLanguage}
        onThemeChange={setTheme}
      />

      <main>
        <AboutSection
          mode="full"
          device={device}
          isDark={isDark}
          lang={language}
          onSelectFounder={setActiveFounder}
          onNavigate={handleNavigate}
          onScrollWithinPage={scrollToElement}
        />
      </main>

      <Footer language={language} theme={theme} />
      <MobileNavigation language={language} theme={theme} />

      <FounderModal
        founder={activeFounder}
        language={language}
        isDark={isDark}
        onClose={() => setActiveFounder(null)}
      />
    </div>
  );
}
