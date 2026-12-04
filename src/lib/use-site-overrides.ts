"use client";

import { useEffect, useMemo, useSyncExternalStore } from "react";

import {
  COMPANY_STATEMENTS,
  CONTACT_COPY,
  COPY,
  FOUNDERS,
  HOME_HERO_BG,
  PORTFOLIO_PROJECTS,
  TEAM_PHOTOS,
} from "@/data/mefthe-content";
import type { FounderProfile, PortfolioProject, SiteLanguage } from "@/types";

import type { SiteOverridesPayload } from "./site-overrides";

const EMPTY_OVERRIDES: SiteOverridesPayload = {
  images: {},
  content: {},
};

const OVERRIDE_CHANNEL = "mefthe-site-overrides";
let cachedOverrides: SiteOverridesPayload = EMPTY_OVERRIDES;
let hasFetchedInitial = false;
let inflightFetch: Promise<void> | null = null;
const listeners = new Set<() => void>();

function emitChange() {
  for (const listener of listeners) {
    listener();
  }
}

export async function refreshSiteOverrides(): Promise<void> {
  if (typeof window === "undefined") return;
  if (inflightFetch) return inflightFetch;

  inflightFetch = (async () => {
    try {
      const response = await fetch("/api/site-overrides", { cache: "no-store" });
      if (!response.ok) return;
      const data = (await response.json()) as Partial<SiteOverridesPayload>;
      cachedOverrides = {
        images:
          data.images && typeof data.images === "object" ? data.images : {},
        content:
          data.content && typeof data.content === "object" ? data.content : {},
      };
      emitChange();
    } catch {
      // Preserve existing state when offline
    } finally {
      inflightFetch = null;
    }
  })();

  return inflightFetch;
}

export function broadcastSiteOverridesUpdate(next?: SiteOverridesPayload): void {
  if (next) {
    cachedOverrides = next;
    emitChange();
  } else {
    void refreshSiteOverrides();
  }

  if (typeof window !== "undefined" && "BroadcastChannel" in window) {
    try {
      const channel = new BroadcastChannel(OVERRIDE_CHANNEL);
      channel.postMessage({ type: "updated", ts: Date.now() });
      channel.close();
    } catch {
      // Ignore unsupported channel contexts
    }
  }
}

function subscribeOverrides(listener: () => void) {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}

function getSnapshot(): SiteOverridesPayload {
  return cachedOverrides;
}

function getServerSnapshot(): SiteOverridesPayload {
  return EMPTY_OVERRIDES;
}

export function useSiteOverrides(): SiteOverridesPayload {
  const overrides = useSyncExternalStore(
    subscribeOverrides,
    getSnapshot,
    getServerSnapshot,
  );

  useEffect(() => {
    if (!hasFetchedInitial) {
      hasFetchedInitial = true;
      void refreshSiteOverrides();
    }

    const handleFocus = () => {
      void refreshSiteOverrides();
    };
    window.addEventListener("focus", handleFocus);

    let channel: BroadcastChannel | null = null;
    if ("BroadcastChannel" in window) {
      try {
        channel = new BroadcastChannel(OVERRIDE_CHANNEL);
        channel.onmessage = () => {
          void refreshSiteOverrides();
        };
      } catch {
        channel = null;
      }
    }

    return () => {
      window.removeEventListener("focus", handleFocus);
      channel?.close();
    };
  }, []);

  return overrides;
}

export function useResolvedSiteData() {
  const overrides = useSiteOverrides();

  return useMemo(() => {
    const homeHeroBg = overrides.images["home-hero"] || HOME_HERO_BG;
    const teamPhotos = {
      heroGroup: overrides.images["team-group"] || TEAM_PHOTOS.heroGroup,
      cultureGroup: overrides.images["team-culture"] || TEAM_PHOTOS.cultureGroup,
    };

    const founders: FounderProfile[] = FOUNDERS.map((founder) => {
      const photo = overrides.images[`founder-${founder.id}`] || founder.photo;
      const contentPatch = overrides.content.founders?.[founder.id];
      return {
        ...founder,
        photo,
        ...(contentPatch?.role ? { role: contentPatch.role } : {}),
        ...(contentPatch?.amRole ? { amRole: contentPatch.amRole } : {}),
        ...(contentPatch?.focus ? { focus: contentPatch.focus } : {}),
        ...(contentPatch?.amFocus ? { amFocus: contentPatch.amFocus } : {}),
      };
    });

    const projects: PortfolioProject[] = PORTFOLIO_PROJECTS.map((project) => {
      const image = overrides.images[`project-${project.id}`] || project.image;
      const contentPatch = overrides.content.projects?.[project.id];
      return {
        ...project,
        image,
        ...(contentPatch?.status ? { status: contentPatch.status } : {}),
        ...(contentPatch?.amStatus ? { amStatus: contentPatch.amStatus } : {}),
        ...(contentPatch?.year ? { year: contentPatch.year } : {}),
        ...(contentPatch?.clientOrContext
          ? { clientOrContext: contentPatch.clientOrContext }
          : {}),
        ...(contentPatch?.amClientOrContext
          ? { amClientOrContext: contentPatch.amClientOrContext }
          : {}),
        ...(contentPatch?.summary ? { summary: contentPatch.summary } : {}),
        ...(contentPatch?.amSummary
          ? { amSummary: contentPatch.amSummary }
          : {}),
      };
    });

    const getHeroCopy = (lang: SiteLanguage) => ({
      ...COPY[lang].hero,
      ...(overrides.content.hero?.[lang] ?? {}),
    });

    const getCompanyStatements = (lang: SiteLanguage) => ({
      ...COMPANY_STATEMENTS[lang],
      ...(overrides.content.company?.[lang] ?? {}),
    });

    const getContactInfo = (lang: SiteLanguage) => ({
      email: overrides.content.contact?.email || CONTACT_COPY[lang].email,
      location:
        lang === "en"
          ? overrides.content.contact?.locationEn || CONTACT_COPY.en.location
          : overrides.content.contact?.locationAm || CONTACT_COPY.am.location,
    });

    return {
      overrides,
      homeHeroBg,
      teamPhotos,
      founders,
      projects,
      getHeroCopy,
      getCompanyStatements,
      getContactInfo,
    };
  }, [overrides]);
}
