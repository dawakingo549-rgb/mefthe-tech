"use client";

import { Globe, Menu, Moon, Sun, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import { COPY } from "@/data/mefthe-content";
import type { SiteLanguage, SiteTheme } from "@/types";

import { Logo } from "./logo";

interface HeaderProps {
  language?: SiteLanguage;
  theme?: SiteTheme;
  initialLanguage?: SiteLanguage;
  initialTheme?: SiteTheme;
  onLanguageChange?: (language: SiteLanguage) => void;
  onThemeChange?: (theme: SiteTheme) => void;
}

const routes = [
  { href: "/", key: "home", matchPath: "/" },
  { href: "/services", key: "services", matchPath: "/services" },
  { href: "/portfolio", key: "projects", matchPath: "/portfolio" },
  { href: "/about", key: "about", matchPath: "/about" },
  { href: "/contact", key: "contact", matchPath: "/contact" },
] as const;

export function Header({
  language: controlledLanguage,
  theme: controlledTheme,
  initialLanguage = "en",
  initialTheme = "dark",
  onLanguageChange,
  onThemeChange,
}: HeaderProps) {
  const pathname = usePathname();
  const [internalLanguage, setInternalLanguage] = useState<SiteLanguage>(initialLanguage);
  const [internalTheme, setInternalTheme] = useState<SiteTheme>(initialTheme);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const language = controlledLanguage ?? internalLanguage;
  const theme = controlledTheme ?? internalTheme;
  const copy = COPY[language];
  const isDark = theme === "dark";
  const isTransparentTop = pathname === "/" && !scrolled && !menuOpen;

  useEffect(() => {
    const updateScrolled = () => setScrolled(window.scrollY > 8);
    updateScrolled();
    window.addEventListener("scroll", updateScrolled, { passive: true });
    return () => window.removeEventListener("scroll", updateScrolled);
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = isDark ? "dark" : "light";
  }, [isDark, language, theme]);

  const closeMenu = () => setMenuOpen(false);
  const toggleLanguage = () => {
    const nextLanguage = language === "en" ? "am" : "en";
    if (controlledLanguage === undefined) {
      setInternalLanguage(nextLanguage);
    }
    onLanguageChange?.(nextLanguage);
  };
  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    if (controlledTheme === undefined) {
      setInternalTheme(nextTheme);
    }
    onThemeChange?.(nextTheme);
  };
  const navItems = routes.map((route) => ({
    ...route,
    label: copy.nav[route.key],
    active:
      route.matchPath === "/"
        ? pathname === "/"
        : route.matchPath !== null && pathname.startsWith(route.matchPath),
  }));

  const shellClass = isTransparentTop
    ? "border-b border-transparent bg-transparent"
    : isDark
      ? "border-b border-[#293142] bg-[#090B10]/85 backdrop-blur-md"
      : "border-b border-slate-200 bg-white/90 backdrop-blur-md";
  const subduedText = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const controlClass = isDark
    ? "border-[#293142] text-[#A5ADBA] hover:border-[#6965FF]/60 hover:text-[#F4F6FA]"
    : "border-slate-200 text-slate-600 hover:text-slate-900";

  return (
    <header id="sec-header" className={`sticky top-0 z-30 transition-all duration-200 ${shellClass}`}>
      <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between gap-4 px-4 md:px-7 lg:px-12">
        <Link
          href="/"
          onClick={closeMenu}
          className="rounded text-left focus-visible:outline-2 focus-visible:outline-[#6965FF]"
          aria-label="Mefthe Tech home"
        >
          <Logo size="md" lightText={isDark} label={copy.brand} />
        </Link>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={item.active ? "page" : undefined}
              className={`border-b pb-0.5 text-xs font-medium whitespace-nowrap transition-colors ${
                item.active
                  ? isDark
                    ? "border-[#6965FF] font-semibold text-[#F4F6FA]"
                    : "border-[#6965FF] font-semibold text-slate-950"
                  : `border-transparent ${subduedText} ${
                      isDark ? "hover:text-[#F4F6FA]" : "hover:text-slate-950"
                    }`
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">
            <button
              type="button"
              onClick={toggleLanguage}
              className={`font-code rounded border px-2 py-1 text-[11px] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:outline-[#6965FF] ${controlClass}`}
              title="Switch English / Amharic"
              aria-label="Switch English / Amharic"
            >
              {language === "en" ? "EN" : "አማ"}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className={`rounded border p-1.5 transition-colors focus-visible:outline-2 focus-visible:outline-[#6965FF] ${controlClass}`}
              title="Toggle Light / Dark theme"
              aria-label="Toggle Light / Dark theme"
            >
              {isDark ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
            </button>
          </div>

          <Link
            href="/get-started"
            className="hidden shrink-0 rounded-lg bg-[#6965FF] px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#5752F5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6965FF] sm:inline-flex"
          >
            {copy.nav.cta}
          </Link>

          <button
            type="button"
            onClick={() => setMenuOpen((value) => !value)}
            className={`rounded-md border p-1.5 focus-visible:outline-2 focus-visible:outline-[#6965FF] lg:hidden ${controlClass}`}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
          >
            {menuOpen ? <X className="h-4 w-4" aria-hidden="true" /> : <Menu className="h-4 w-4" aria-hidden="true" />}
          </button>
        </div>
      </div>

      {menuOpen ? (
        <div id="mobile-menu" className={`border-t px-4 py-3 md:px-7 lg:hidden ${isDark ? "border-[#293142] bg-[#090B10]" : "border-slate-200 bg-white"}`}>
          <div className="grid grid-cols-2 gap-1.5">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className={`rounded-lg px-3 py-2 text-left text-xs font-medium transition-colors ${
                  item.active
                    ? "bg-[#6965FF] text-white"
                    : isDark
                      ? "bg-[#161C28] text-[#A5ADBA]"
                      : "bg-slate-100 text-slate-800"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/get-started"
              onClick={closeMenu}
              className="rounded-lg bg-[#3987FF] px-3 py-2 text-left text-xs font-semibold text-white"
            >
              {copy.nav.cta}
            </Link>
          </div>
          <div className={`mt-2 flex items-center justify-between border-t pt-2 ${isDark ? "border-[#293142]" : "border-slate-200"}`}>
            <button
              type="button"
              onClick={toggleLanguage}
              className={`flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs ${controlClass}`}
            >
              <Globe className="h-3.5 w-3.5" aria-hidden="true" />
              {language === "en" ? "አማርኛ" : "English"}
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className={`flex items-center gap-1.5 rounded border px-2.5 py-1 text-xs ${controlClass}`}
            >
              {isDark ? <Sun className="h-3.5 w-3.5" aria-hidden="true" /> : <Moon className="h-3.5 w-3.5" aria-hidden="true" />}
              {isDark ? "Light" : "Dark"}
            </button>
          </div>
        </div>
      ) : null}
    </header>
  );
}
