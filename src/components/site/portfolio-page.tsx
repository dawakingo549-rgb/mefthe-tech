"use client";

import { ArrowRight, ExternalLink, Layers, Search, Sparkles } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useState } from "react";

import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PAGE_COPY,
  SERVICES,
} from "@/data/mefthe-content";
import { isRuntimeUploadUrl } from "@/lib/site-overrides";
import { useSitePreferences } from "@/lib/site-preferences";
import { useResolvedSiteData } from "@/lib/use-site-overrides";
import type { PortfolioCategory } from "@/types";

import { Footer } from "./footer";
import { Header } from "./header";
import { MobileNavigation } from "./mobile-navigation";

const VALID_CATEGORIES: ReadonlySet<string> = new Set([
  "All",
  "Web Apps",
  "Mobile Apps",
  "AI & Systems",
  "UI/UX",
]);

function PortfolioQuerySync({
  onSelectCategory,
}: {
  onSelectCategory: (category: "All" | PortfolioCategory) => void;
}) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");

  useEffect(() => {
    if (categoryParam && VALID_CATEGORIES.has(categoryParam)) {
      onSelectCategory(categoryParam as "All" | PortfolioCategory);
    }
  }, [categoryParam, onSelectCategory]);

  return null;
}

export function PortfolioPage() {
  const { language, theme, setLanguage, setTheme } = useSitePreferences("en", "dark");
  const { projects } = useResolvedSiteData();
  const [selectedCategory, setSelectedCategory] = useState<"All" | PortfolioCategory>("All");
  const [query, setQuery] = useState("");

  const isDark = theme === "dark";
  const copy = PORTFOLIO_PAGE_COPY[language];
  const textSecondary = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const borderHairline = isDark ? "border-[#293142]" : "border-slate-200";
  const cardStyle = isDark
    ? "border-[#293142] bg-[#161C28] text-[#F4F6FA]"
    : "border-slate-200 bg-white text-slate-900";

  const filteredProjects = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === "All" || project.category === selectedCategory;
      if (!matchesCategory) return false;
      if (!normalized) return true;
      const haystack = [
        project.title,
        project.amTitle,
        project.summary,
        project.amSummary,
        project.category,
        ...project.stack,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(normalized);
    });
  }, [projects, query, selectedCategory]);

  return (
    <div
      className={`min-h-screen font-body ${
        isDark ? "bg-[#090B10] text-[#F4F6FA]" : "bg-[#F8FAFC] text-slate-900"
      }`}
    >
      <Suspense fallback={null}>
        <PortfolioQuerySync onSelectCategory={setSelectedCategory} />
      </Suspense>

      <Header
        language={language}
        theme={theme}
        onLanguageChange={setLanguage}
        onThemeChange={setTheme}
      />

      <main>
        {/* 1. HERO */}
        <section
          aria-labelledby="portfolio-hero-title"
          className={`relative overflow-hidden border-b ${borderHairline}`}
        >
          <div
            className="pointer-events-none absolute inset-0"
            aria-hidden="true"
            style={{
              background: isDark
                ? "radial-gradient(ellipse 65% 60% at 15% 20%, rgba(57, 135, 255, 0.16), transparent 65%), radial-gradient(ellipse 50% 50% at 85% 30%, rgba(105, 101, 255, 0.12), transparent 65%)"
                : "radial-gradient(ellipse 65% 60% at 15% 20%, rgba(57, 135, 255, 0.10), transparent 65%), radial-gradient(ellipse 50% 50% at 85% 30%, rgba(105, 101, 255, 0.08), transparent 65%)",
            }}
          />

          <div className="relative mx-auto w-full max-w-[1180px] px-4 py-14 md:px-7 md:py-16 lg:px-12 lg:py-20">
            <div className="max-w-3xl space-y-5 animate-fade-up">
              <span className="font-code inline-flex items-center gap-2 text-[11px] tracking-wider text-[#3987FF] uppercase">
                <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                {copy.heroEyebrow}
              </span>
              <h1
                id="portfolio-hero-title"
                className="font-display text-3xl font-bold tracking-tight leading-[1.1] sm:text-4xl lg:text-[42px]"
                style={{ textWrap: "balance" }}
              >
                {copy.heroTitle}
              </h1>
              <p className={`max-w-2xl text-sm leading-relaxed ${textSecondary}`}>
                {copy.heroSubtitle}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  href="/?page=quote"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#6965FF] px-5 py-2.5 text-xs font-semibold text-white shadow-lg transition-colors hover:bg-[#5752F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF]"
                >
                  <span>{copy.heroPrimaryCta}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-5 py-2.5 text-xs font-semibold transition-colors hover:border-[#3987FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF] ${cardStyle}`}
                >
                  <Layers className="h-3.5 w-3.5 text-[#3987FF]" aria-hidden="true" />
                  <span>{copy.heroSecondaryCta}</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. FILTER + SEARCH + GRID */}
        <section
          id="sec-portfolio"
          aria-label={copy.allProjectsLabel}
          className="mx-auto w-full max-w-[1180px] space-y-8 px-4 py-14 md:px-7 lg:px-12"
        >
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter projects">
              {PORTFOLIO_CATEGORIES.map((category) => {
                const active = selectedCategory === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF] ${
                      active
                        ? "border-[#6965FF] bg-[#6965FF] text-white"
                        : `${cardStyle} ${textSecondary} hover:border-[#6965FF]/50`
                    }`}
                  >
                    {language === "en" ? category.label : category.amLabel}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search
                className={`pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 ${textSecondary}`}
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={copy.searchPlaceholder}
                aria-label={copy.searchPlaceholder}
                className={`w-full rounded-lg border py-2 pr-3 pl-9 text-xs outline-none transition-colors focus:border-[#6965FF] ${
                  isDark
                    ? "border-[#293142] bg-[#161C28] text-[#F4F6FA] placeholder:text-[#A5ADBA]/70"
                    : "border-slate-200 bg-white text-slate-900 placeholder:text-slate-400"
                }`}
              />
            </div>
          </div>

          {filteredProjects.length === 0 ? (
            <div className={`rounded-xl border p-8 text-center text-xs ${cardStyle} ${textSecondary}`}>
              {copy.emptyFilter}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
              {filteredProjects.map((project) => {
                const service = SERVICES.find((s) => s.id === project.serviceId);
                return (
                  <article
                    key={project.id}
                    className={`group flex flex-col overflow-hidden rounded-xl border transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6965FF]/60 ${cardStyle}`}
                  >
                    <Link
                      href={`/portfolio/${project.id}`}
                      className={`relative block aspect-video w-full overflow-hidden border-b bg-[#090B10] ${borderHairline}`}
                    >
                      <Image
                        src={project.image}
                        width={1200}
                        height={800}
                        sizes="(max-width: 768px) 100vw, 50vw"
                        unoptimized={isRuntimeUploadUrl(project.image)}
                        alt={language === "en" ? project.title : project.amTitle}
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                      <div className="space-y-2.5">
                        <div className={`font-code text-[11px] ${textSecondary}`}>
                          {language === "en" ? project.status : project.amStatus}
                        </div>
                        <h2 className="font-display text-lg font-bold tracking-tight">
                          <Link
                            href={`/portfolio/${project.id}`}
                            className="transition-colors hover:text-[#6965FF]"
                          >
                            {language === "en" ? project.title : project.amTitle}
                          </Link>
                        </h2>
                        <p className={`text-xs leading-relaxed ${textSecondary}`}>
                          {language === "en" ? project.summary : project.amSummary}
                        </p>

                      </div>

                      <div
                        className={`flex flex-wrap items-center justify-between gap-3 border-t pt-3.5 ${borderHairline}`}
                      >
                        <div className="flex items-center gap-3">
                          <Link
                            href={`/portfolio/${project.id}`}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3987FF] transition-colors hover:text-[#6965FF] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF]"
                          >
                            <span>{copy.viewCaseStudy}</span>
                            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                          </Link>
                          {service ? (
                            <Link
                              href={`/services?service=${service.id}`}
                              className={`font-code text-[11px] transition-colors hover:text-[#6965FF] ${textSecondary}`}
                            >
                              {language === "en" ? service.title : service.amTitle}
                            </Link>
                          ) : null}
                        </div>

                        <Link
                          href={`/?page=quote&service=${project.serviceId}`}
                          className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors hover:border-[#6965FF] hover:text-[#6965FF] ${borderHairline}`}
                        >
                          {copy.requestSimilar}
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. BOTTOM CTA */}
        <section className="mx-auto w-full max-w-[1180px] px-4 pb-16 md:px-7 lg:px-12">
          <div
            className={`relative overflow-hidden rounded-2xl border p-6 sm:p-8 lg:p-10 ${cardStyle}`}
          >
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 90% 20%, rgba(57, 135, 255, 0.16), transparent 65%)",
              }}
            />
            <div className="relative flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
              <div className="max-w-xl space-y-2">
                <span className="font-code block text-[11px] tracking-wider text-[#28C5D9] uppercase">
                  {copy.ctaEyebrow}
                </span>
                <h2 className="font-display text-xl font-bold tracking-tight sm:text-2xl">
                  {copy.ctaTitle}
                </h2>
                <p className={`text-xs leading-relaxed ${textSecondary}`}>{copy.ctaSubtitle}</p>
              </div>
              <div className="flex shrink-0 flex-wrap items-center gap-3">
                <Link
                  href="/?page=quote"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#6965FF] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5752F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF]"
                >
                  <span>{copy.ctaPrimary}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/services"
                  className={`inline-flex items-center rounded-lg border px-4 py-2.5 text-xs font-semibold transition-colors hover:border-[#3987FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF] ${borderHairline}`}
                >
                  {copy.ctaSecondary}
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer language={language} theme={theme} />
      <MobileNavigation language={language} theme={theme} />
    </div>
  );
}
