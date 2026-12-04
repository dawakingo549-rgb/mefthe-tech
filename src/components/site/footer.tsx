"use client";

import Link from "next/link";

import { COPY, FOOTER_COPY, SERVICES } from "@/data/mefthe-content";
import { useResolvedSiteData } from "@/lib/use-site-overrides";
import type { SiteLanguage, SiteTheme } from "@/types";

import { Logo } from "./logo";

interface FooterProps {
  language?: SiteLanguage;
  theme?: SiteTheme;
}

const navigation = [
  { href: "/", key: "home" },
  { href: "/services", key: "services" },
  { href: "/portfolio", key: "projects" },
  { href: "/about", key: "about" },
  { href: "/contact", key: "contact" },
] as const;

export function Footer({ language = "en", theme = "dark" }: FooterProps) {
  const { getContactInfo } = useResolvedSiteData();
  const contactInfo = getContactInfo(language);
  const copy = COPY[language];
  const labels = FOOTER_COPY[language];
  const isDark = theme === "dark";

  return (
    <footer
      id="sec-footer"
      className={`border-t py-10 pb-24 sm:py-12 sm:pb-24 lg:pb-12 ${
        isDark
          ? "border-[#293142] bg-[#090B10] text-[#A5ADBA]"
          : "border-slate-200 bg-slate-50 text-slate-600"
      }`}
    >
      <div className="mx-auto max-w-[1180px] px-4 md:px-7 lg:px-12">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <Logo size="md" lightText={isDark} label={copy.brand} />
            <p className="max-w-xs text-xs leading-relaxed">{copy.slogan}</p>
          </div>

          <div>
            <h2 className={`font-display mb-3 text-xs font-semibold ${isDark ? "text-[#F4F6FA]" : "text-slate-950"}`}>
              {labels.navigation}
            </h2>
            <ul className="space-y-2 text-xs">
              {navigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className={`transition-colors ${isDark ? "hover:text-[#F4F6FA]" : "hover:text-slate-950"}`}>
                    {copy.nav[item.key]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className={`font-display mb-3 text-xs font-semibold ${isDark ? "text-[#F4F6FA]" : "text-slate-950"}`}>
              {labels.services}
            </h2>
            <ul className="space-y-2 text-xs">
              {SERVICES.slice(0, 4).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services?service=${service.id}`}
                    className={`transition-colors ${isDark ? "hover:text-[#F4F6FA]" : "hover:text-slate-950"}`}
                  >
                    {language === "en" ? service.title : service.amTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 text-xs">
            <h2 className={`font-display mb-3 text-xs font-semibold ${isDark ? "text-[#F4F6FA]" : "text-slate-950"}`}>
              {labels.contact}
            </h2>
            <a href={`mailto:${contactInfo.email}`} className={`block transition-colors ${isDark ? "hover:text-[#F4F6FA]" : "hover:text-slate-950"}`}>
              {contactInfo.email}
            </a>
            <p>{contactInfo.location}</p>
            <div className="font-code flex items-center gap-3 pt-2 text-[11px]">
              <Link href="/contact" className={`transition-colors ${isDark ? "hover:text-[#F4F6FA]" : "hover:text-slate-950"}`}>
                GitHub
              </Link>
              <span aria-hidden="true">·</span>
              <Link href="/contact" className={`transition-colors ${isDark ? "hover:text-[#F4F6FA]" : "hover:text-slate-950"}`}>
                LinkedIn
              </Link>
            </div>
          </div>
        </div>

        <div className={`font-code mt-10 flex flex-wrap items-center justify-between gap-4 border-t pt-5 text-[11px] ${isDark ? "border-[#293142]" : "border-slate-200"}`}>
          <span>{labels.rights}</span>
          <span>{copy.slogan}</span>
        </div>
      </div>
    </footer>
  );
}
