"use client";

import { Suspense, useCallback, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";

import { MeftheSite } from "@/components/site/MeftheSite";
import { useSitePreferences } from "@/lib/site-preferences";
import type { SitePageId } from "@/types";

type ResponsiveDevice = "laptop" | "tablet" | "smartphone";

const VALID_SPA_PAGES: ReadonlySet<SitePageId> = new Set([
  "home",
  "about",
  "portfolio",
  "case-study",
  "team",
  "blog",
  "contact",
  "quote",
]);

function SearchParamsSync({
  onRouteQuery,
}: {
  onRouteQuery: (page: SitePageId, serviceId: string | null) => void;
}) {
  const searchParams = useSearchParams();
  const pageParam = searchParams.get("page") as SitePageId | null;
  const serviceParam = searchParams.get("service");

  useEffect(() => {
    if (pageParam && VALID_SPA_PAGES.has(pageParam)) {
      onRouteQuery(pageParam, serviceParam);
    } else if (serviceParam) {
      onRouteQuery("quote", serviceParam);
    }
  }, [onRouteQuery, pageParam, serviceParam]);

  return null;
}

export function Homepage() {
  const router = useRouter();
  const { language, theme, toggleLanguage, toggleTheme } = useSitePreferences("en", "dark");
  const [device, setDevice] = useState<ResponsiveDevice>("laptop");
  const [activePage, setActivePage] = useState<SitePageId>("home");
  const [selectedServiceId, setSelectedServiceId] = useState<string | null>(null);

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

  const handleRouteQuery = useCallback((page: SitePageId, serviceId: string | null) => {
    setActivePage(page);
    if (serviceId) setSelectedServiceId(serviceId);
  }, []);

  const handleNavigate = (page: SitePageId) => {
    if (page === "services") {
      router.push("/services");
      return;
    }
    if (page === "portfolio") {
      router.push("/portfolio");
      return;
    }
    if (page === "about") {
      router.push("/about");
      return;
    }
    if (page === "contact") {
      router.push("/contact");
      return;
    }
    if (page === "quote") {
      router.push("/get-started");
      return;
    }

    if (typeof window !== "undefined" && window.location.search) {
      window.history.replaceState(null, "", "/");
    }

    setActivePage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOpenCaseStudy = (projectId: string) => {
    router.push(`/portfolio/${projectId}`);
  };

  return (
    <div className="h-screen w-screen overflow-hidden">
      <Suspense fallback={null}>
        <SearchParamsSync onRouteQuery={handleRouteQuery} />
      </Suspense>
      <MeftheSite
        device={device}
        theme={theme}
        lang={language}
        activePage={activePage}
        selectedServiceId={selectedServiceId}
        scrollTargetSection={null}
        onNavigate={handleNavigate}
        onOpenCaseStudy={handleOpenCaseStudy}
        onToggleTheme={toggleTheme}
        onToggleLang={toggleLanguage}
      />
    </div>
  );
}
