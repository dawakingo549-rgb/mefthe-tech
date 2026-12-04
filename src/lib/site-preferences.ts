"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";

import type { SiteLanguage, SiteTheme } from "@/types";

const LANGUAGE_STORAGE_KEY = "mefthe-site-language";
const THEME_STORAGE_KEY = "mefthe-site-theme";
const PREFERENCE_EVENT = "mefthe-preferences-change";

function readStoredLanguage(fallback: SiteLanguage): SiteLanguage {
  if (typeof window === "undefined") return fallback;
  const stored = window.localStorage.getItem(LANGUAGE_STORAGE_KEY);
  return stored === "en" || stored === "am" ? stored : fallback;
}

function readStoredTheme(fallback: SiteTheme): SiteTheme {
  if (typeof window === "undefined") return fallback;
  const stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  return stored === "dark" || stored === "light" ? stored : fallback;
}

function subscribePreferences(callback: () => void) {
  if (typeof window === "undefined") return () => {};
  const handler = () => callback();
  window.addEventListener("storage", handler);
  window.addEventListener(PREFERENCE_EVENT, handler);
  return () => {
    window.removeEventListener("storage", handler);
    window.removeEventListener(PREFERENCE_EVENT, handler);
  };
}

function notifyPreferencesChanged() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(PREFERENCE_EVENT));
  }
}

export function applyDocumentPreferences(language: SiteLanguage, theme: SiteTheme) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = language;
  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;
}

export function useSitePreferences(
  defaultLanguage: SiteLanguage = "en",
  defaultTheme: SiteTheme = "dark",
) {
  const language = useSyncExternalStore(
    subscribePreferences,
    () => readStoredLanguage(defaultLanguage),
    () => defaultLanguage,
  );
  const theme = useSyncExternalStore(
    subscribePreferences,
    () => readStoredTheme(defaultTheme),
    () => defaultTheme,
  );

  useEffect(() => {
    applyDocumentPreferences(language, theme);
  }, [language, theme]);

  const setLanguage = useCallback((next: SiteLanguage) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(LANGUAGE_STORAGE_KEY, next);
      notifyPreferencesChanged();
    }
  }, []);

  const setTheme = useCallback((next: SiteTheme) => {
    if (typeof window !== "undefined") {
      window.localStorage.setItem(THEME_STORAGE_KEY, next);
      notifyPreferencesChanged();
    }
  }, []);

  const toggleLanguage = useCallback(() => {
    const next = readStoredLanguage(defaultLanguage) === "en" ? "am" : "en";
    setLanguage(next);
  }, [defaultLanguage, setLanguage]);

  const toggleTheme = useCallback(() => {
    const next = readStoredTheme(defaultTheme) === "dark" ? "light" : "dark";
    setTheme(next);
  }, [defaultTheme, setTheme]);

  return {
    language,
    theme,
    setLanguage,
    setTheme,
    toggleLanguage,
    toggleTheme,
  };
}
