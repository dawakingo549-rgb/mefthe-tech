"use client";

import { Briefcase, Home, Layers, MessageSquare, Zap } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { COPY } from "@/data/mefthe-content";
import type { SiteLanguage, SiteTheme } from "@/types";

interface MobileNavigationProps {
  language?: SiteLanguage;
  theme?: SiteTheme;
}

const items = [
  { href: "/", key: "home", icon: Home, matchPath: "/" },
  { href: "/services", key: "services", icon: Layers, matchPath: "/services" },
  { href: "/portfolio", key: "projects", icon: Briefcase, matchPath: "/portfolio" },
  { href: "/about", key: "about", icon: Zap, matchPath: "/about" },
  { href: "/contact", key: "contact", icon: MessageSquare, matchPath: "/contact" },
] as const;

export function MobileNavigation({
  language = "en",
  theme = "dark",
}: MobileNavigationProps) {
  const pathname = usePathname();
  const copy = COPY[language];
  const isDark = theme === "dark";

  return (
    <nav
      className={`fixed inset-x-0 bottom-0 z-30 grid h-14 grid-cols-5 items-center border-t px-1 lg:hidden ${
        isDark
          ? "border-[#293142] bg-[#090B10] text-[#A5ADBA]"
          : "border-slate-200 bg-white text-slate-500"
      }`}
      aria-label="Mobile navigation"
    >
      {items.map((item) => {
        const Icon = item.icon;
        const active =
          item.matchPath === "/"
            ? pathname === "/"
            : item.matchPath !== null && pathname.startsWith(item.matchPath);

        return (
          <Link
            key={item.href}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium transition-colors ${
              active
                ? "font-semibold text-[#6965FF]"
                : isDark
                  ? "hover:text-[#F4F6FA]"
                  : "hover:text-slate-900"
            }`}
          >
            <Icon className="h-4 w-4" aria-hidden="true" />
            <span className="max-w-[60px] truncate">{copy.nav[item.key]}</span>
          </Link>
        );
      })}
    </nav>
  );
}
