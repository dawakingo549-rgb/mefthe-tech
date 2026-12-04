"use client";

import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Layers,
  Sparkles,
  X,
} from "lucide-react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";

import {
  DEVELOPMENT_PROCESS,
  ENGAGEMENT_MODELS,
  PORTFOLIO_PROJECTS,
  SERVICE_CATEGORIES,
  SERVICE_FAQS,
  SERVICES,
  SERVICES_PAGE_COPY,
} from "@/data/mefthe-content";
import { useSitePreferences } from "@/lib/site-preferences";
import type { ServiceCategory, ServiceItem } from "@/types";

import { Footer } from "./footer";
import { Header } from "./header";
import { MobileNavigation } from "./mobile-navigation";
import { ServiceIcon } from "./service-icon";

function ServiceQuerySync({
  onSelectService,
}: {
  onSelectService: (service: ServiceItem) => void;
}) {
  const searchParams = useSearchParams();
  const serviceParam = searchParams.get("service");

  useEffect(() => {
    if (!serviceParam) return;
    const match = SERVICES.find((s) => s.id === serviceParam);
    if (match) onSelectService(match);
  }, [onSelectService, serviceParam]);

  return null;
}

export function ServicesPage() {
  const { language, theme, setLanguage, setTheme } = useSitePreferences("en", "dark");
  const [selectedCategory, setSelectedCategory] = useState<"all" | ServiceCategory>("all");
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [openFaqId, setOpenFaqId] = useState<string | null>(SERVICE_FAQS[0].id);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  const isDark = theme === "dark";
  const copy = SERVICES_PAGE_COPY[language];
  const textSecondary = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const bgSurface = isDark ? "bg-[#121722]" : "bg-slate-100/80";
  const borderHairline = isDark ? "border-[#293142]" : "border-slate-200";
  const cardStyle = isDark
    ? "border-[#293142] bg-[#161C28] text-[#F4F6FA]"
    : "border-slate-200 bg-white text-slate-900";
  const pillSubtle = isDark
    ? "border-[#293142] bg-[#090B10] text-[#A5ADBA]"
    : "border-slate-200 bg-slate-50 text-slate-600";

  const filteredServices = useMemo(
    () =>
      selectedCategory === "all"
        ? SERVICES
        : SERVICES.filter((service) => service.category === selectedCategory),
    [selectedCategory],
  );

  useEffect(() => {
    if (!activeService) return;

    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setActiveService(null);
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [activeService]);

  return (
    <div
      className={`min-h-screen font-body ${
        isDark ? "bg-[#090B10] text-[#F4F6FA]" : "bg-[#F8FAFC] text-slate-900"
      }`}
    >
      <Suspense fallback={null}>
        <ServiceQuerySync onSelectService={setActiveService} />
      </Suspense>

      <Header
        language={language}
        theme={theme}
        onLanguageChange={setLanguage}
        onThemeChange={setTheme}
      />

      <main>
        
{/* 1. HERO SECTION */}
<section
  aria-labelledby="services-hero-title"
  className={`relative overflow-hidden border-b ${borderHairline}`}
>
  <div
    className="pointer-events-none absolute inset-0"
    aria-hidden="true"
    style={{
      background: isDark
        ? "radial-gradient(ellipse 65% 60% at 15% 20%, rgba(105, 101, 255, 0.16), transparent 65%), radial-gradient(ellipse 50% 50% at 85% 30%, rgba(40, 197, 217, 0.08), transparent 65%)"
        : "radial-gradient(ellipse 65% 60% at 15% 20%, rgba(105, 101, 255, 0.10), transparent 65%), radial-gradient(ellipse 50% 50% at 85% 30%, rgba(57, 135, 255, 0.08), transparent 65%)",
    }}
  />

  <div className="relative mx-auto flex w-full max-w-[1180px] flex-col gap-5 px-4 py-16 md:px-7 md:py-20 lg:px-12">
    <span className="font-code text-[10px] text-[#A5ADBA]">
      {copy.gridEyebrow}
    </span>

    <h1
      id="services-hero-title"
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

      <a
        href="#sec-services"
        className={`inline-flex items-center gap-1.5 rounded-lg border px-5 py-2.5 text-xs font-semibold transition-colors hover:border-[#3987FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF] ${cardStyle}`}
      >
        <Layers className="h-3.5 w-3.5 text-[#3987FF]" aria-hidden="true" />
        <span>{copy.heroSecondaryCta}</span>
      </a>
    </div>

    <div className="flex flex-wrap gap-2 pt-3">
      {copy.highlights.map((item) => (
        <span
          key={item}
          className={`font-code rounded-md border px-2.5 py-1 text-[11px] ${pillSubtle}`}
        >
          {item}
        </span>
      ))}
    </div>
  </div>
</section>
 {/* 2. CAPABILITIES FILTER + SERVICES GRID */}
        <section
          id="sec-services"
          aria-labelledby="services-title"
          className="mx-auto w-full max-w-[1180px] px-4 py-14 md:px-7 lg:px-12"
        >
          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="font-code mb-2 block text-[11px] tracking-wider text-[#6965FF] uppercase">
                {copy.gridEyebrow}
              </span>
              <h2
                id="services-title"
                className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
              >
                {copy.gridTitle}
              </h2>
              <p className={`mt-2 max-w-xl text-xs leading-relaxed ${textSecondary}`}>
                {copy.gridSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter services">
              {SERVICE_CATEGORIES.map((category) => {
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
          </div>

          {filteredServices.length === 0 ? (
            <div className={`rounded-xl border p-8 text-center text-xs ${cardStyle} ${textSecondary}`}>
              {copy.emptyFilter}
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {filteredServices.map((service) => {
                const deliverables =
                  language === "en" ? service.deliverables : service.amDeliverables;
                return (
                  <article
                    key={service.id}
                    id={service.id}
                    className={`group flex flex-col justify-between gap-5 rounded-xl border p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6965FF]/60 ${cardStyle}`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#6965FF]/25 bg-[#6965FF]/[0.12] text-[#6965FF]">
                          <ServiceIcon name={service.iconName} className="h-4 w-4" />
                        </div>
                      </div>

                      <div>
                        <h3 className="font-display text-base font-semibold tracking-tight">
                          {language === "en" ? service.title : service.amTitle}
                        </h3>
                        <p className={`mt-1.5 text-xs leading-relaxed ${textSecondary}`}>
                          {language === "en" ? service.shortDesc : service.amShortDesc}
                        </p>
                      </div>

                      <div className={`border-t pt-3 ${borderHairline}`}>
                        <div className="font-code mb-2 text-[10px] tracking-wider text-[#3987FF] uppercase">
                          {copy.deliverablesLabel}
                        </div>
                        <ul className="space-y-1.5">
                          {deliverables.map((deliverable) => (
                            <li
                              key={deliverable}
                              className={`flex items-start gap-2 text-xs ${textSecondary}`}
                            >
                              <CheckCircle2
                                className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3987FF]"
                                aria-hidden="true"
                              />
                              <span>{deliverable}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    <div
                      className={`flex items-center justify-between gap-2 border-t pt-3.5 ${borderHairline}`}
                    >
                      <button
                        type="button"
                        onClick={() => setActiveService(service)}
                        className="group/link inline-flex items-center gap-1.5 text-xs font-medium text-[#3987FF] transition-colors hover:text-[#6965FF] focus-visible:rounded focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF]"
                        aria-haspopup="dialog"
                      >
                        <span>{copy.learnMore}</span>
                        <ArrowRight
                          className="h-3.5 w-3.5 transition-transform group-hover/link:translate-x-0.5"
                          aria-hidden="true"
                        />
                      </button>

                      <Link
                        href={`/?page=quote&service=${service.id}`}
                        className={`rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition-colors hover:border-[#6965FF] hover:text-[#6965FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF] ${borderHairline}`}
                      >
                        {copy.requestService}
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </section>

        {/* 3. DELIVERY WORKFLOW & ENGAGEMENT MODELS */}
        <section
          id="sec-delivery"
          aria-labelledby="delivery-title"
          className={`border-y py-14 ${borderHairline} ${bgSurface}`}
        >
          <div className="mx-auto w-full max-w-[1180px] space-y-10 px-4 md:px-7 lg:px-12">
            <div>
              <span className="font-code mb-2 block text-[11px] tracking-wider text-[#6965FF] uppercase">
                {copy.workflowEyebrow}
              </span>
              <h2
                id="delivery-title"
                className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
              >
                {copy.workflowTitle}
              </h2>
              <p className={`mt-2 max-w-2xl text-xs leading-relaxed ${textSecondary}`}>
                {copy.workflowSubtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {DEVELOPMENT_PROCESS.map((stage) => (
                <div
                  key={stage.step}
                  className={`flex flex-col gap-2.5 rounded-xl border p-5 ${cardStyle}`}
                >
                  <div className="flex items-center gap-2.5">
                    <span className="font-code flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[#6965FF]/40 bg-[#6965FF]/15 text-xs font-semibold text-[#6965FF]">
                      {stage.step}
                    </span>
                    <h3 className="font-display text-sm font-bold">
                      {language === "en" ? stage.title : stage.amTitle}
                    </h3>
                  </div>
                  <p className={`text-xs leading-relaxed ${textSecondary}`}>
                    {language === "en" ? stage.desc : stage.amDesc}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <h3 className="font-display text-lg font-bold tracking-tight">
                {copy.engagementTitle}
              </h3>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {ENGAGEMENT_MODELS.map((model) => (
                  <div
                    key={model.id}
                    className={`flex flex-col justify-between gap-4 rounded-xl border p-5 ${cardStyle}`}
                  >
                    <div className="space-y-2.5">
                      <span className="font-code inline-block rounded border border-[#28C5D9]/30 bg-[#28C5D9]/10 px-2 py-0.5 text-[10px] font-semibold text-[#28C5D9]">
                        {language === "en" ? model.badge : model.amBadge}
                      </span>
                      <h4 className="font-display text-base font-semibold">
                        {language === "en" ? model.title : model.amTitle}
                      </h4>
                      <p className={`text-xs leading-relaxed ${textSecondary}`}>
                        {language === "en" ? model.desc : model.amDesc}
                      </p>
                    </div>
                    <div className={`border-t pt-3 text-[11px] font-medium ${borderHairline} text-[#3987FF]`}>
                      {language === "en" ? model.bestFor : model.amBestFor}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 4. FAQ SECTION */}
        <section
          id="sec-faq"
          aria-labelledby="faq-title"
          className="mx-auto w-full max-w-[1180px] px-4 py-14 md:px-7 lg:px-12"
        >
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <span className="font-code mb-2 block text-[11px] tracking-wider text-[#3987FF] uppercase">
                {copy.faqEyebrow}
              </span>
              <h2
                id="faq-title"
                className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
              >
                {copy.faqTitle}
              </h2>
            </div>

            <div className="space-y-3 lg:col-span-8">
              {SERVICE_FAQS.map((faq) => {
                const isOpen = openFaqId === faq.id;
                const panelId = `${faq.id}-panel`;
                return (
                  <div key={faq.id} className={`rounded-xl border ${cardStyle}`}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaqId(isOpen ? null : faq.id)}
                      className="flex w-full items-center justify-between gap-4 p-4 text-left focus-visible:rounded-xl focus-visible:outline-2 focus-visible:outline-[#6965FF]"
                    >
                      <span className="font-display text-sm font-semibold">
                        {language === "en" ? faq.question : faq.amQuestion}
                      </span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                          isOpen ? "rotate-180 text-[#6965FF]" : textSecondary
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    {isOpen ? (
                      <div
                        id={panelId}
                        className={`border-t px-4 py-3.5 text-xs leading-relaxed ${borderHairline} ${textSecondary}`}
                      >
                        {language === "en" ? faq.answer : faq.amAnswer}
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 5. CONVERSION CTA BANNER */}
        <section className="mx-auto w-full max-w-[1180px] px-4 pb-16 md:px-7 lg:px-12">
          <div
            className={`relative overflow-hidden rounded-2xl border p-6 sm:p-8 lg:p-10 ${cardStyle}`}
          >
            <div
              className="pointer-events-none absolute inset-0"
              aria-hidden="true"
              style={{
                background:
                  "radial-gradient(ellipse 60% 80% at 90% 20%, rgba(105, 101, 255, 0.16), transparent 65%)",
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
              <div className="flex flex-wrap items-center gap-3 shrink-0">
                <Link
                  href="/?page=quote"
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#6965FF] px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5752F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF]"
                >
                  <span>{copy.ctaPrimary}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
                <Link
                  href="/?page=contact"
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

      {activeService ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActiveService(null);
          }}
        >
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="service-dialog-title"
            className={`max-h-[calc(100vh-2rem)] w-full max-w-lg space-y-4 overflow-y-auto studio-scroll rounded-xl border p-5 shadow-2xl ${cardStyle}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#6965FF]/15 text-[#6965FF]">
                  <ServiceIcon name={activeService.iconName} className="h-4 w-4" />
                </div>
                <div>
                  <h2 id="service-dialog-title" className="font-display text-base font-bold">
                    {language === "en" ? activeService.title : activeService.amTitle}
                  </h2>
                </div>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setActiveService(null)}
                className={`rounded p-1 focus-visible:outline-2 focus-visible:outline-[#6965FF] ${textSecondary}`}
                aria-label={copy.modalCloseAria}
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className={`text-xs leading-relaxed ${textSecondary}`}>
              {language === "en" ? activeService.fullDesc : activeService.amFullDesc}
            </p>

            <div className={`rounded-lg border p-3 ${pillSubtle}`}>
              <div className="font-code mb-1 text-[10px] tracking-wider text-[#6965FF] uppercase">
                {copy.idealForLabel}
              </div>
              <p className="text-xs leading-relaxed">
                {language === "en" ? activeService.idealFor : activeService.amIdealFor}
              </p>
            </div>

            <div>
              <div className="font-code mb-2 text-[10px] tracking-wider text-[#3987FF] uppercase">
                {copy.deliverablesLabel}
              </div>
              <ul className="space-y-1.5">
                {(language === "en"
                  ? activeService.deliverables
                  : activeService.amDeliverables
                ).map((deliverable) => (
                  <li key={deliverable} className={`flex items-center gap-2 text-xs ${textSecondary}`}>
                    <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#3987FF]" aria-hidden="true" />
                    <span>{deliverable}</span>
                  </li>
                ))}
              </ul>
            </div>

            {(() => {
              const relatedProject = PORTFOLIO_PROJECTS.find(
                (p) => p.serviceId === activeService.id,
              );
              if (!relatedProject) return null;
              return (
                <Link
                  href={`/portfolio/${relatedProject.id}`}
                  className={`group flex items-center justify-between gap-2 rounded-lg border p-3 transition-colors hover:border-[#6965FF]/60 ${pillSubtle}`}
                >
                  <div className="min-w-0">
                    <div className="font-code text-[10px] text-[#3987FF] uppercase">
                      {language === "en" ? "Related Case Study" : "ተዛማጅ ፕሮጀክት"}
                    </div>
                    <div className="truncate text-xs font-semibold">
                      {language === "en" ? relatedProject.title : relatedProject.amTitle}
                    </div>
                  </div>
                  <ArrowRight
                    className="h-3.5 w-3.5 shrink-0 transition-transform group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Link>
              );
            })()}

            <div className={`flex justify-end gap-2 border-t pt-3 ${borderHairline}`}>
              <button
                type="button"
                onClick={() => setActiveService(null)}
                className={`rounded-lg border px-3 py-1.5 text-xs focus-visible:outline-2 focus-visible:outline-[#6965FF] ${borderHairline}`}
              >
                {copy.modalClose}
              </button>
              <Link
                href={`/?page=quote&service=${activeService.id}`}
                className="rounded-lg bg-[#6965FF] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#5752F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF]"
              >
                {copy.modalStartProject}
              </Link>
            </div>
          </section>
        </div>
      ) : null}
    </div>
  );
}
