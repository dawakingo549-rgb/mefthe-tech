"use client";

import { CheckCircle2, Mail, MapPin } from "lucide-react";
import { useState } from "react";

import { CONTACT_COPY, SERVICES } from "@/data/mefthe-content";
import { useResolvedSiteData } from "@/lib/use-site-overrides";
import type { SiteLanguage } from "@/types";

interface ContactFormSectionProps {
  language: SiteLanguage;
  isDark: boolean;
  selectedServiceId?: string | null;
  withSurface?: boolean;
}

export function ContactFormSection({
  language,
  isDark,
  selectedServiceId,
  withSurface = true,
}: ContactFormSectionProps) {
  const initialServiceTitle =
    SERVICES.find((s) => s.id === selectedServiceId)?.title ?? SERVICES[0].title;
  const [prevSelectedServiceId, setPrevSelectedServiceId] = useState(selectedServiceId);

  const [contactForm, setContactForm] = useState({
    fullName: "",
    email: "",
    company: "",
    service: initialServiceTitle,
    budget: "",
    description: "",
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [contactError, setContactError] = useState("");
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    id: string;
    service: string;
    submittedAt: string;
  } | null>(null);

  if (selectedServiceId !== prevSelectedServiceId) {
    setPrevSelectedServiceId(selectedServiceId);
    const match = SERVICES.find((s) => s.id === selectedServiceId);
    if (match) {
      setContactForm((prev) => ({ ...prev, service: match.title }));
    }
  }

  const { getContactInfo } = useResolvedSiteData();
  const contactInfo = getContactInfo(language);
  const copy = CONTACT_COPY[language];
  const textSecondary = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const borderHairline = isDark ? "border-[#293142]" : "border-slate-200";
  const bgCard = isDark
    ? "border-[#293142] bg-[#161C28] text-[#F4F6FA]"
    : "border-slate-200 bg-white text-slate-900";
  const bgInput = isDark
    ? "border-[#293142] bg-[#090B10] text-[#F4F6FA]"
    : "border-slate-200 bg-slate-50 text-slate-900";
  const bgSecondary = isDark ? "bg-[#121722]" : "bg-slate-100/80";

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const errs: Record<string, string> = {};
    if (contactForm.fullName.trim().length < 2) {
      errs.fullName = copy.errFullName;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim())) {
      errs.email = copy.errEmail;
    }
    if (contactForm.description.trim().length < 10) {
      errs.description = copy.errDescription;
    }

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setContactError(copy.errReview);
      return;
    }

    setFieldErrors({});
    setContactError("");
    setContactSubmitting(true);

    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(contactForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setFieldErrors(data.fields || {});
        setContactError(data.error || copy.errFailed);
      } else {
        setSubmittedReceipt(data.inquiry);
      }
    } catch {
      setContactError(copy.errNetwork);
    } finally {
      setContactSubmitting(false);
    }
  };

  return (
    <section
      id="sec-contact"
      className={`py-14 ${withSurface ? `border-t ${borderHairline} ${bgSecondary}` : ""}`}
    >
      <div className="mx-auto w-full max-w-[1180px] px-4 md:px-7 lg:px-12">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-5">
            <span className="font-code block text-[11px] tracking-wider text-[#6965FF] uppercase">
              {copy.eyebrow}
            </span>
            <h2
              className="font-display text-2xl font-bold tracking-tight sm:text-3xl"
              style={{ textWrap: "balance" }}
            >
              {copy.title}
            </h2>
            <p className={`text-xs leading-relaxed ${textSecondary}`}>{copy.subtitle}</p>

            <div className={`space-y-3 rounded-xl border p-4 ${bgCard}`}>
              <div className="flex items-center gap-2.5 text-xs">
                <MapPin className="h-4 w-4 shrink-0 text-[#6965FF]" aria-hidden="true" />
                <span>{contactInfo.location}</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <Mail className="h-4 w-4 shrink-0 text-[#3987FF]" aria-hidden="true" />
                <a href={`mailto:${contactInfo.email}`} className="hover:text-[#6965FF]">
                  {contactInfo.email}
                </a>
              </div>
              <div className={`font-code border-t pt-2 text-[11px] ${borderHairline} ${textSecondary}`}>
                {copy.endpointNote}
              </div>
            </div>
          </div>

          <div className={`rounded-xl border p-6 lg:col-span-7 ${bgCard}`}>
            {submittedReceipt ? (
              <div className="space-y-3 py-8 text-center">
                <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" aria-hidden="true" />
                <h3 className="font-display text-lg font-bold">{copy.receiptTitle}</h3>
                <p className={`mx-auto max-w-sm text-xs ${textSecondary}`}>
                  {copy.receiptPrefix}{" "}
                  <span className={`font-code ${isDark ? "text-[#F4F6FA]" : "text-slate-900"}`}>
                    {submittedReceipt.id}
                  </span>{" "}
                  · {submittedReceipt.service}. {copy.receiptSuffix}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedReceipt(null);
                    setContactForm({
                      fullName: "",
                      email: "",
                      company: "",
                      service: initialServiceTitle,
                      budget: "",
                      description: "",
                    });
                  }}
                  className="rounded-lg bg-[#6965FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#5752F5]"
                >
                  {copy.submitAnother}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-3.5" noValidate>
                {contactError ? (
                  <div className="rounded-lg border border-red-500/30 bg-red-500/10 p-3 text-xs text-red-400">
                    {contactError}
                  </div>
                ) : null}

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      {copy.fullNameLabel} <span className="text-[#6965FF]">*</span>
                    </label>
                    <input
                      type="text"
                      value={contactForm.fullName}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, fullName: e.target.value }))
                      }
                      placeholder={copy.fullNamePlaceholder}
                      className={`w-full rounded-lg border px-3 py-2 text-xs outline-none transition-colors focus:border-[#6965FF] ${bgInput}`}
                    />
                    {fieldErrors.fullName ? (
                      <p className="mt-1 text-[11px] text-red-400">{fieldErrors.fullName}</p>
                    ) : null}
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      {copy.emailLabel} <span className="text-[#6965FF]">*</span>
                    </label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder={copy.emailPlaceholder}
                      className={`w-full rounded-lg border px-3 py-2 text-xs outline-none transition-colors focus:border-[#6965FF] ${bgInput}`}
                    />
                    {fieldErrors.email ? (
                      <p className="mt-1 text-[11px] text-red-400">{fieldErrors.email}</p>
                    ) : null}
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      {copy.companyLabel}{" "}
                      <span className={`text-[10px] ${textSecondary}`}>{copy.optionalLabel}</span>
                    </label>
                    <input
                      type="text"
                      value={contactForm.company}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, company: e.target.value }))
                      }
                      placeholder={copy.companyPlaceholder}
                      className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${bgInput}`}
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      {copy.serviceLabel} <span className="text-[#6965FF]">*</span>
                    </label>
                    <select
                      value={contactForm.service}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, service: e.target.value }))
                      }
                      className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${bgInput}`}
                    >
                      {SERVICES.map((service) => (
                        <option key={service.id} value={service.title}>
                          {language === "en" ? service.title : service.amTitle}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      {copy.budgetLabel}{" "}
                      <span className={`text-[10px] ${textSecondary}`}>{copy.optionalLabel}</span>
                    </label>
                    <select
                      value={contactForm.budget}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, budget: e.target.value }))
                      }
                      className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${bgInput}`}
                    >
                      <option value="">{copy.budgetPlaceholder}</option>
                      {copy.budgetOptions.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium">
                    {copy.descriptionLabel} <span className="text-[#6965FF]">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={contactForm.description}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, description: e.target.value }))
                    }
                    placeholder={copy.descriptionPlaceholder}
                    className={`w-full resize-none rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${bgInput}`}
                  />
                  {fieldErrors.description ? (
                    <p className="mt-1 text-[11px] text-red-400">{fieldErrors.description}</p>
                  ) : null}
                </div>

                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="w-full rounded-lg bg-[#6965FF] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5752F5] disabled:opacity-60"
                >
                  {contactSubmitting ? copy.submittingButton : copy.submitButton}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
