"use client";

import { useSearchParams } from "next/navigation";
import { Suspense } from "react";

import { useSitePreferences } from "@/lib/site-preferences";

import { Footer } from "./footer";
import { Header } from "./header";
import { MobileNavigation } from "./mobile-navigation";
import { QuoteWizardSection } from "./quote-wizard-section";

function QuoteContent({
  language,
  isDark,
}: {
  language: "en" | "am";
  isDark: boolean;
}) {
  const searchParams = useSearchParams();
  const serviceId = searchParams.get("service");

  return (
    <QuoteWizardSection
      language={language}
      isDark={isDark}
      selectedServiceId={serviceId}
    />
  );
}

export function GetStartedPage() {
  const { language, theme, setLanguage, setTheme } = useSitePreferences("en", "dark");
  const isDark = theme === "dark";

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

      <main className="py-4">
        <Suspense
          fallback={<QuoteWizardSection language={language} isDark={isDark} />}
        >
          <QuoteContent language={language} isDark={isDark} />
        </Suspense>
      </main>

      <Footer language={language} theme={theme} />
      <MobileNavigation language={language} theme={theme} />
    </div>
  );
}
