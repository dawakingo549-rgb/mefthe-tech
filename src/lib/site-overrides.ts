import { SITE_ASSETS } from "@/config/site-assets";
import {
  COMPANY_STATEMENTS,
  CONTACT_COPY,
  COPY,
  FOUNDERS,
  PORTFOLIO_PROJECTS,
} from "@/data/mefthe-content";

export type ImageSlotGroup =
  | "Hero & Brand"
  | "Team"
  | "Founders"
  | "Featured projects";

export interface ImageSlot {
  id: string;
  label: string;
  group: ImageSlotGroup;
  hint: string;
  aspect: "square" | "video" | "wide";
  fallback: string;
}

export const IMAGE_SLOTS: ImageSlot[] = [
  {
    id: "home-hero",
    label: "Home Hero Background",
    group: "Hero & Brand",
    hint: "Wide landscape backdrop, at least 1600 x 900 px",
    aspect: "wide",
    fallback: SITE_ASSETS.home.hero,
  },
  {
    id: "team-group",
    label: "Team Group Photo (About Hero)",
    group: "Team",
    hint: "Wide group photo, at least 1600 px wide",
    aspect: "video",
    fallback: SITE_ASSETS.team.group,
  },
  {
    id: "team-culture",
    label: "Team Culture Showcase",
    group: "Team",
    hint: "Landscape collaboration photo, about 1200 x 800 px",
    aspect: "video",
    fallback: SITE_ASSETS.team.culture,
  },
  ...FOUNDERS.map((founder) => ({
    id: `founder-${founder.id}`,
    label: `${founder.name} — ${founder.role}`,
    group: "Founders" as const,
    hint: "Portrait or square photo, at least 800 x 800 px",
    aspect: "square" as const,
    fallback: founder.photo,
  })),
  ...PORTFOLIO_PROJECTS.map((project) => ({
    id: `project-${project.id}`,
    label: project.title,
    group: "Featured projects" as const,
    hint: "Landscape image, about 1600 x 900 px",
    aspect: "video" as const,
    fallback: project.image,
  })),
];

export const IMAGE_SLOT_GROUPS: readonly ImageSlotGroup[] = [
  "Hero & Brand",
  "Team",
  "Founders",
  "Featured projects",
];

const VALID_SLOT_IDS = new Set(IMAGE_SLOTS.map((slot) => slot.id));

export function isValidImageSlot(slot: string): boolean {
  return VALID_SLOT_IDS.has(slot);
}

export function getImageSlotFallback(slot: string): string {
  return IMAGE_SLOTS.find((item) => item.id === slot)?.fallback ?? "";
}

export interface ProjectContentOverride {
  status?: string;
  amStatus?: string;
  year?: string;
  clientOrContext?: string;
  amClientOrContext?: string;
  summary?: string;
  amSummary?: string;
}

export interface FounderContentOverride {
  role?: string;
  amRole?: string;
  focus?: string;
  amFocus?: string;
}

export interface SiteContentOverrides {
  hero?: {
    en?: {
      kicker?: string;
      title?: string;
      subtitle?: string;
      ctaPrimary?: string;
      ctaSecondary?: string;
    };
    am?: {
      kicker?: string;
      title?: string;
      subtitle?: string;
      ctaPrimary?: string;
      ctaSecondary?: string;
    };
  };
  company?: {
    en?: {
      brandStatement?: string;
      tagline?: string;
      mission?: string;
      vision?: string;
    };
    am?: {
      brandStatement?: string;
      tagline?: string;
      mission?: string;
      vision?: string;
    };
  };
  contact?: {
    email?: string;
    locationEn?: string;
    locationAm?: string;
  };
  projects?: Record<string, ProjectContentOverride>;
  founders?: Record<string, FounderContentOverride>;
}

export interface SiteOverridesPayload {
  images: Record<string, string>;
  content: SiteContentOverrides;
}

export const DEFAULT_SITE_CONTENT_SNAPSHOT = {
  hero: {
    en: { ...COPY.en.hero },
    am: { ...COPY.am.hero },
  },
  company: {
    en: {
      brandStatement: COMPANY_STATEMENTS.en.brandStatement,
      tagline: COMPANY_STATEMENTS.en.tagline,
      mission: COMPANY_STATEMENTS.en.mission,
      vision: COMPANY_STATEMENTS.en.vision,
    },
    am: {
      brandStatement: COMPANY_STATEMENTS.am.brandStatement,
      tagline: COMPANY_STATEMENTS.am.tagline,
      mission: COMPANY_STATEMENTS.am.mission,
      vision: COMPANY_STATEMENTS.am.vision,
    },
  },
  contact: {
    email: CONTACT_COPY.en.email,
    locationEn: CONTACT_COPY.en.location,
    locationAm: CONTACT_COPY.am.location,
  },
};

export function isRuntimeUploadUrl(src: string): boolean {
  return src.startsWith("/api/") || src.startsWith("data:");
}
