"use client";

import { CheckCircle2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

import { QUOTE_COPY, SERVICES } from "@/data/mefthe-content";
import type { SiteLanguage } from "@/types";

interface QuoteWizardSectionProps {
  language: SiteLanguage;
  isDark: boolean;
  selectedServiceId?: string | null;
  onReturnHome?: () => void;
}

export function QuoteWizardSection({
  language,
  isDark,
  selectedServiceId,
  onReturnHome,
}: QuoteWizardSectionProps) {
  const initialServiceTitle =
    SERVICES.find((s) => s.id === selectedServiceId)?.title ?? SERVICES[0].title;
  const [prevSelectedServiceId, setPrevSelectedServiceId] = useState(selectedServiceId);

  const [quoteStep, setQuoteStep] = useState<1 | 2 | 3>(1);
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quoteError, setQuoteError] = useState("");
  const [quoteReceiptId, setQuoteReceiptId] = useState<string | null>(null);
  const [quoteData, setQuoteData] = useState({
    service: initialServiceTitle,
    platforms: ["Web Application", "Mobile Responsive"],
    budget: "$10k – $25k",
    fullName: "",
    email: "",
    company: "",
    description: "",
  });

  if (selectedServiceId !== prevSelectedServiceId) {
    setPrevSelectedServiceId(selectedServiceId);
    const match = SERVICES.find((s) => s.id === selectedServiceId);
    if (match) {
      setQuoteData((prev) => ({ ...prev, service: match.title }));
    }
  }

  const copy = QUOTE_COPY[language];
  const textSecondary = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const borderHairline = isDark ? "border-[#293142]" : "border-slate-200";
  const bgCard = isDark
    ? "border-[#293142] bg-[#161C28] text-[#F4F6FA]"
    : "border-slate-200 bg-white text-slate-900";
  const bgInput = isDark
    ? "border-[#293142] bg-[#090B10] text-[#F4F6FA]"
    : "border-slate-200 bg-slate-50 text-slate-900";

  const handleQuoteSubmit = async () => {
    if (
      quoteData.fullName.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quoteData.email.trim()) ||
      quoteData.description.trim().length < 10
    ) {
      setQuoteError(copy.errValidation);
      return;
    }

    setQuoteError("");
    setQuoteSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: quoteData.fullName,
          email: quoteData.email,
          company: quoteData.company,
          service: quoteData.service,
          budget: quoteData.budget,
          description: `[Platforms: ${quoteData.platforms.join(", ")}] ${quoteData.description}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setQuoteError(data.error || copy.errFailed);
      } else {
        setQuoteReceiptId(data.inquiry?.id || "MFT-RECEIVED");
      }
    } catch {
      setQuoteError(copy.errNetwork);
    } finally {
      setQuoteSubmitting(false);
    }
  };

  return (
    <section className="mx-auto w-full max-w-2xl space-y-6 px-4 py-12 md:px-7">
      <div className="space-y-1.5">
        <div className="font-code text-[11px] text-[#6965FF]">
          {copy.stepPrefix} {quoteStep} {copy.stepMiddle}
        </div>
        <h1 className="font-display text-2xl font-bold sm:text-3xl">{copy.title}</h1>
        <p className={`text-xs leading-relaxed ${textSecondary}`}>{copy.subtitle}</p>
      </div>

      <div className={`rounded-xl border p-6 ${bgCard}`}>
        {quoteReceiptId ? (
          <div className="space-y-3 py-6 text-center">
            <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold">{copy.receiptTitle}</h2>
            <p className={`text-xs ${textSecondary}`}>
              {copy.receiptPrefix}{" "}
              <span className={`font-code ${isDark ? "text-[#F4F6FA]" : "text-slate-900"}`}>
                {quoteReceiptId}
              </span>{" "}
              · {quoteData.service}
            </p>
            {onReturnHome ? (
              <button
                type="button"
                onClick={() => {
                  setQuoteReceiptId(null);
                  setQuoteStep(1);
                  onReturnHome();
                }}
                className="rounded-lg bg-[#6965FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5752F5]"
              >
                {copy.returnHome}
              </button>
            ) : (
              <Link
                href="/"
                className="inline-block rounded-lg bg-[#6965FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5752F5]"
              >
                {copy.returnHome}
              </Link>
            )}
          </div>
        ) : quoteStep === 1 ? (
          <div className="space-y-4">
            <h2 className="font-display text-sm font-bold">{copy.step1Title}</h2>
            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              {SERVICES.map((service) => {
                const selected = quoteData.service === service.title;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setQuoteData((q) => ({ ...q, service: service.title }))}
                    className={`rounded-lg border p-3 text-left text-xs font-semibold transition-colors ${
                      selected
                        ? isDark
                          ? "border-[#6965FF] bg-[#6965FF]/15 text-[#F4F6FA]"
                          : "border-[#6965FF] bg-[#6965FF]/10 text-slate-900"
                        : `${borderHairline} ${textSecondary} hover:border-[#6965FF]/40`
                    }`}
                  >
                    {language === "en" ? service.title : service.amTitle}
                  </button>
                );
              })}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setQuoteStep(2)}
                className="rounded-lg bg-[#6965FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5752F5]"
              >
                {copy.continueBtn}
              </button>
            </div>
          </div>
        ) : quoteStep === 2 ? (
          <div className="space-y-4">
            <h2 className="font-display text-sm font-bold">{copy.step2Title}</h2>
            <div className="flex flex-wrap gap-2">
              {copy.platforms.map((plat) => {
                const selected = quoteData.platforms.includes(plat);
                return (
                  <button
                    key={plat}
                    type="button"
                    onClick={() =>
                      setQuoteData((q) => ({
                        ...q,
                        platforms: selected
                          ? q.platforms.filter((p) => p !== plat)
                          : [...q.platforms, plat],
                      }))
                    }
                    className={`rounded-lg border px-3 py-1.5 text-xs transition-colors ${
                      selected
                        ? "border-[#6965FF] bg-[#6965FF] text-white"
                        : `${borderHairline} ${textSecondary}`
                    }`}
                  >
                    {plat}
                  </button>
                );
              })}
            </div>
            <select
              value={quoteData.budget}
              onChange={(e) => setQuoteData((q) => ({ ...q, budget: e.target.value }))}
              className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${bgInput}`}
            >
              {copy.budgetOptions.map((option) => (
                <option key={option} value={option}>
                  {option}
                </option>
              ))}
            </select>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setQuoteStep(1)}
                className={`rounded-lg border px-4 py-2 text-xs ${borderHairline}`}
              >
                {copy.backBtn}
              </button>
              <button
                type="button"
                onClick={() => setQuoteStep(3)}
                className="rounded-lg bg-[#6965FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5752F5]"
              >
                {copy.continueBtn}
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <h2 className="font-display text-sm font-bold">{copy.step3Title}</h2>
            {quoteError ? (
              <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-2.5 text-xs text-red-400">
                {quoteError}
              </div>
            ) : null}
            <input
              type="text"
              placeholder={copy.fullNamePlaceholder}
              value={quoteData.fullName}
              onChange={(e) => setQuoteData((q) => ({ ...q, fullName: e.target.value }))}
              className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${bgInput}`}
            />
            <input
              type="email"
              placeholder={copy.emailPlaceholder}
              value={quoteData.email}
              onChange={(e) => setQuoteData((q) => ({ ...q, email: e.target.value }))}
              className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${bgInput}`}
            />
            <input
              type="text"
              placeholder={copy.companyPlaceholder}
              value={quoteData.company}
              onChange={(e) => setQuoteData((q) => ({ ...q, company: e.target.value }))}
              className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${bgInput}`}
            />
            <textarea
              rows={3}
              placeholder={copy.descriptionPlaceholder}
              value={quoteData.description}
              onChange={(e) => setQuoteData((q) => ({ ...q, description: e.target.value }))}
              className={`w-full resize-none rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${bgInput}`}
            />
            <div className="flex justify-between pt-1">
              <button
                type="button"
                onClick={() => setQuoteStep(2)}
                className={`rounded-lg border px-4 py-2 text-xs ${borderHairline}`}
              >
                {copy.backBtn}
              </button>
              <button
                type="button"
                disabled={quoteSubmitting}
                onClick={handleQuoteSubmit}
                className="rounded-lg bg-[#6965FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5752F5] disabled:opacity-60"
              >
                {quoteSubmitting ? copy.submittingBtn : copy.submitBtn}
              </button>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
