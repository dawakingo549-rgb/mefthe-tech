"use client";

import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  ExternalLink,
  Layers,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import {
  PORTFOLIO_PAGE_COPY,
  SERVICES,
} from "@/data/mefthe-content";
import { isRuntimeUploadUrl } from "@/lib/site-overrides";
import { useSitePreferences } from "@/lib/site-preferences";
import { useResolvedSiteData } from "@/lib/use-site-overrides";
import type { PortfolioProject } from "@/types";

import { Footer } from "./footer";
import { Header } from "./header";
import { MobileNavigation } from "./mobile-navigation";
import { ServiceIcon } from "./service-icon";

export function CaseStudyPage({ project: initialProject }: { project: PortfolioProject }) {
  const { language, theme, setLanguage, setTheme } = useSitePreferences("en", "dark");
  const { projects } = useResolvedSiteData();
  const project = projects.find((item) => item.id === initialProject.id) ?? initialProject;

  const isDark = theme === "dark";
  const copy = PORTFOLIO_PAGE_COPY[language];
  const textSecondary = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const borderHairline = isDark ? "border-[#293142]" : "border-slate-200";
  const cardStyle = isDark
    ? "border-[#293142] bg-[#161C28] text-[#F4F6FA]"
    : "border-slate-200 bg-white text-slate-900";
  const pillSubtle = isDark
    ? "border-[#293142] bg-[#090B10] text-[#A5ADBA]"
    : "border-slate-200 bg-slate-50 text-slate-600";

  const relatedService = SERVICES.find((s) => s.id === project.serviceId);
  const moreProjects = projects.filter((p) => p.id !== project.id).slice(0, 2);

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

      <main className="mx-auto w-full max-w-[1180px] space-y-10 px-4 py-10 pb-16 md:px-7 lg:px-12">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6965FF] transition-colors hover:text-[#3987FF] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{copy.backToProjects}</span>
          </Link>

          <span className={`font-code rounded-md border px-2.5 py-1 text-[11px] ${pillSubtle}`}>
            {language === "en" ? project.category : project.amCategory} · {project.year}
          </span>
        </div>

        {/* HERO OVERVIEW CARD */}
        <article className={`overflow-hidden rounded-2xl border ${cardStyle}`}>
          <div className={`relative aspect-video max-h-[420px] w-full overflow-hidden border-b bg-[#090B10] ${borderHairline}`}>
            <Image
              src={project.image}
              width={1200}
              height={800}
              sizes="(max-width: 1024px) 100vw, 1180px"
              unoptimized={isRuntimeUploadUrl(project.image)}
              alt={language === "en" ? project.title : project.amTitle}
              className="h-full w-full object-cover"
              priority
            />
          </div>

          <div className="space-y-4 p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2 font-code text-[11px] text-[#3987FF]">
              <span>{copy.caseEyebrow}</span>
              <span aria-hidden="true">·</span>
              <span>{language === "en" ? project.status : project.amStatus}</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#28C5D9]">
                {language === "en" ? project.clientOrContext : project.amClientOrContext}
              </span>
            </div>

            <h1 className="font-display text-2xl font-bold tracking-tight sm:text-3xl">
              {language === "en" ? project.title : project.amTitle}
            </h1>

            <p className={`max-w-3xl text-sm leading-relaxed ${textSecondary}`}>
              {language === "en" ? project.summary : project.amSummary}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href={`/?page=quote&service=${project.serviceId}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#6965FF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5752F5]"
              >
                <span>{copy.buildSimilarCta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
              {relatedService ? (
                <Link
                  href={`/services?service=${relatedService.id}`}
                  className={`inline-flex items-center gap-1.5 rounded-lg border px-4 py-2 text-xs font-semibold transition-colors hover:border-[#3987FF] ${borderHairline}`}
                >
                  <Layers className="h-3.5 w-3.5 text-[#3987FF]" aria-hidden="true" />
                  <span>{copy.exploreServiceCta}</span>
                </Link>
              ) : null}
            </div>
          </div>
        </article>

        {/* CHALLENGE & SOLUTION */}
        <section className="grid grid-cols-1 gap-5 md:grid-cols-2">
          <div className={`space-y-2.5 rounded-xl border p-6 ${cardStyle}`}>
            <span className="font-code block text-[11px] tracking-wider text-[#6965FF] uppercase">
              01 · {copy.challengeHeading}
            </span>
            <h2 className="font-display text-lg font-bold">{copy.challengeHeading}</h2>
            <p className={`text-xs leading-relaxed ${textSecondary}`}>
              {language === "en" ? project.challenge : project.amChallenge}
            </p>
          </div>

          <div className={`space-y-2.5 rounded-xl border p-6 ${cardStyle}`}>
            <span className="font-code block text-[11px] tracking-wider text-[#28C5D9] uppercase">
              02 · {copy.solutionHeading}
            </span>
            <h2 className="font-display text-lg font-bold">{copy.solutionHeading}</h2>
            <p className={`text-xs leading-relaxed ${textSecondary}`}>
              {language === "en" ? project.solution : project.amSolution}
            </p>
          </div>
        </section>

        {/* ARCHITECTURE, DELIVERABLES & RELATED SERVICE */}
        <section className="grid grid-cols-1 gap-5 lg:grid-cols-3">
          <div className={`space-y-3 rounded-xl border p-5 ${cardStyle}`}>
            <h2 className="font-display text-sm font-bold">{copy.architectureHeading}</h2>
            <ul className={`space-y-2 text-xs ${textSecondary}`}>
              {(language === "en" ? project.architecture : project.amArchitecture).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6965FF]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`space-y-3 rounded-xl border p-5 ${cardStyle}`}>
            <h2 className="font-display text-sm font-bold">{copy.deliverablesHeading}</h2>
            <ul className={`space-y-2 text-xs ${textSecondary}`}>
              {(language === "en" ? project.deliverables : project.amDeliverables).map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3987FF]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className={`flex flex-col justify-between gap-4 rounded-xl border p-5 ${cardStyle}`}>
            <div className="space-y-3">
              <h2 className="font-display text-sm font-bold">{copy.stackHeading}</h2>
              <div className="flex flex-wrap gap-1.5">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className={`font-code rounded border px-2.5 py-1 text-[11px] ${pillSubtle}`}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {relatedService ? (
              <Link
                href={`/services?service=${relatedService.id}`}
                className={`group flex items-center justify-between gap-3 rounded-lg border p-3 transition-colors hover:border-[#6965FF]/60 ${pillSubtle}`}
              >
                <div className="flex items-center gap-2.5">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#6965FF]/15 text-[#6965FF]">
                    <ServiceIcon name={relatedService.iconName} className="h-4 w-4" />
                  </div>
                  <div>
                    <div className="font-code text-[10px] text-[#3987FF] uppercase">
                      {copy.relatedServiceHeading}
                    </div>
                    <div className="text-xs font-semibold">
                      {language === "en" ? relatedService.title : relatedService.amTitle}
                    </div>
                  </div>
                </div>
                <ArrowRight className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            ) : null}
          </div>
        </section>

        {/* MORE PROJECTS */}
        <section className="space-y-4 pt-2">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold">{copy.moreProjectsHeading}</h2>
            <Link
              href="/portfolio"
              className="text-xs font-semibold text-[#3987FF] hover:text-[#6965FF]"
            >
              {copy.allProjectsLabel} →
            </Link>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {moreProjects.map((other) => (
              <Link
                key={other.id}
                href={`/portfolio/${other.id}`}
                className={`group flex flex-col gap-3 rounded-xl border p-4 transition-all hover:-translate-y-0.5 hover:border-[#6965FF]/60 sm:flex-row sm:items-center ${cardStyle}`}
              >
                <div className={`aspect-video w-full shrink-0 overflow-hidden rounded-lg border sm:w-40 ${borderHairline}`}>
                  <Image
                    src={other.image}
                    width={640}
                    height={360}
                    sizes="(max-width: 640px) 100vw, 160px"
                    unoptimized={isRuntimeUploadUrl(other.image)}
                    alt={language === "en" ? other.title : other.amTitle}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
                  />
                </div>
                <div className="min-w-0 flex-1 space-y-1">
                  <div className="font-code text-[10px] text-[#3987FF]">
                    {language === "en" ? other.category : other.amCategory}
                  </div>
                  <h3 className="font-display truncate text-sm font-bold group-hover:text-[#6965FF]">
                    {language === "en" ? other.title : other.amTitle}
                  </h3>
                  <p className={`line-clamp-2 text-xs leading-relaxed ${textSecondary}`}>
                    {language === "en" ? other.summary : other.amSummary}
                  </p>
                  <span className="inline-flex items-center gap-1 pt-1 text-[11px] font-semibold text-[#3987FF]">
                    {copy.viewCaseStudy}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>

      <Footer language={language} theme={theme} />
      <MobileNavigation language={language} theme={theme} />
    </div>
  );
}
