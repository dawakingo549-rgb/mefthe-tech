"use client";

import { CheckCircle2, ChevronRight, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import type { FounderProfile, SiteLanguage } from "@/types";
import { isRuntimeUploadUrl } from "@/lib/site-overrides";

interface FounderModalProps {
  founder: FounderProfile | null;
  language: SiteLanguage;
  isDark: boolean;
  onClose: () => void;
}

export function FounderModal({
  founder,
  language,
  isDark,
  onClose,
}: FounderModalProps) {
  const [dutyTab, setDutyTab] = useState<"daily" | "weekly" | "monthly">("daily");
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!founder) return;
    const previousFocus = document.activeElement;
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      if (previousFocus instanceof HTMLElement) previousFocus.focus();
    };
  }, [founder, onClose]);

  if (!founder) return null;

  const textSecondary = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const borderHairline = isDark ? "border-[#293142]" : "border-slate-200";
  const bgSecondary = isDark ? "bg-[#121722]" : "bg-slate-100/80";
  const bgCard = isDark
    ? "bg-[#161C28] border-[#293142] text-[#F4F6FA]"
    : "bg-white border-slate-200 text-slate-900";

  return (
    <div
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-xs"
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="founder-dialog-title"
        className={`w-full max-w-xl max-h-[88vh] overflow-y-auto studio-scroll rounded-2xl border p-5 sm:p-6 shadow-2xl space-y-5 ${bgCard}`}
      >
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3.5">
            <div className={`h-14 w-14 shrink-0 overflow-hidden rounded-xl border bg-[#121722] ${borderHairline}`}>
              <Image
                src={founder.photo}
                width={1200}
                height={800}
                sizes="56px"
                unoptimized={isRuntimeUploadUrl(founder.photo)}
                alt={language === "en" ? founder.name : founder.amName}
                className="h-full w-full object-cover object-top"
              />
            </div>
            <div>
              <h2 id="founder-dialog-title" className="font-display text-lg font-bold">
                {language === "en" ? founder.name : founder.amName}
              </h2>
              <div className="text-xs font-medium text-[#3987FF]">
                {language === "en" ? founder.role : founder.amRole}
              </div>
            </div>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            className={`rounded-lg border p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#6965FF] ${borderHairline} ${textSecondary} ${
              isDark ? "hover:text-[#F4F6FA]" : "hover:text-slate-900"
            }`}
            aria-label="Close founder profile"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div
          className={`rounded-xl border p-3.5 text-xs italic leading-relaxed ${
            isDark
              ? "border-[#293142] bg-[#121722] text-[#F4F6FA]/90"
              : "border-slate-200 bg-slate-50 text-slate-700"
          }`}
        >
          “{founder.philosophy}”
        </div>

        <div className="space-y-2">
          <div className="font-code text-[11px] tracking-wider text-[#28C5D9] uppercase">
            Biography
          </div>
          {founder.biography.map((para, idx) => (
            <p key={idx} className={`text-xs leading-relaxed ${textSecondary}`}>
              {para}
            </p>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <div className="font-code text-[11px] tracking-wider text-[#6965FF] uppercase">
              Core Responsibilities
            </div>
            <ul className="space-y-1.5">
              {founder.responsibilities.map((item) => (
                <li key={item} className={`flex items-start gap-2 text-xs ${textSecondary}`}>
                  <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#6965FF]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2">
            <div className="font-code text-[11px] tracking-wider text-[#3987FF] uppercase">
              Decision Authority
            </div>
            <ul className="space-y-1.5">
              {founder.decisionMaking.map((item) => (
                <li key={item} className={`flex items-start gap-2 text-xs ${textSecondary}`}>
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#3987FF]" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className={`space-y-3 rounded-xl border p-3.5 ${borderHairline} ${bgSecondary}`}>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-code text-[11px] tracking-wider text-[#A5ADBA] uppercase">
              Operating Cadence
            </span>
            <div className="flex items-center gap-1">
              {(["daily", "weekly", "monthly"] as const).map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setDutyTab(tab)}
                  className={`rounded px-2.5 py-1 text-[11px] font-medium capitalize transition-colors ${
                    dutyTab === tab
                      ? "bg-[#6965FF] text-white"
                      : `${textSecondary} ${isDark ? "hover:text-[#F4F6FA]" : "hover:text-slate-900"}`
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <ul className="space-y-1.5">
            {founder.duties[dutyTab].map((duty) => (
              <li key={duty} className={`flex items-start gap-2 text-xs ${textSecondary}`}>
                <ChevronRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#28C5D9]" aria-hidden="true" />
                <span>{duty}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className={`grid grid-cols-1 gap-3 border-t pt-3 sm:grid-cols-2 ${borderHairline}`}>
          <div>
            <div className="font-code mb-1.5 text-[11px] text-[#A5ADBA]">Key Deliverables</div>
            <div className="text-xs font-medium">{founder.deliverables.join(" · ")}</div>
          </div>
          <div>
            <div className="font-code mb-1.5 text-[11px] text-[#A5ADBA]">Core Capabilities</div>
            <div className="text-xs text-[#3987FF]">{founder.skills.join(" · ")}</div>
          </div>
        </div>
      </section>
    </div>
  );
}
