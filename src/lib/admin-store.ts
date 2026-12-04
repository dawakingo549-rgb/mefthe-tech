import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

import { FOUNDERS, PORTFOLIO_PROJECTS } from "@/data/mefthe-content";

import {
  type FounderContentOverride,
  type ProjectContentOverride,
  type SiteContentOverrides,
  type SiteOverridesPayload,
  isValidImageSlot,
} from "./site-overrides";

const dataDirectory = path.join(process.cwd(), ".data");
const uploadsDirectory = path.join(dataDirectory, "uploads");
const imagesFile = path.join(dataDirectory, "images.json");
const contentFile = path.join(dataDirectory, "site-content.json");

export const MAX_IMAGE_BYTES = 5 * 1024 * 1024;
const UPLOAD_FILENAME_RE = /^[a-z0-9-]+-\d+\.(jpg|png|webp)$/;

async function atomicWriteJson(filePath: string, data: unknown): Promise<void> {
  await mkdir(dataDirectory, { recursive: true });
  const tempFile = `${filePath}.${randomUUID()}.tmp`;
  await writeFile(tempFile, JSON.stringify(data, null, 2), "utf8");
  await rename(tempFile, filePath);
}

export async function readImageOverrides(): Promise<Record<string, string>> {
  try {
    const raw = await readFile(imagesFile, "utf8");
    const parsed: unknown = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    const clean: Record<string, string> = {};
    for (const [slot, value] of Object.entries(parsed)) {
      if (isValidImageSlot(slot) && typeof value === "string" && value.trim()) {
        clean[slot] = value;
      }
    }
    return clean;
  } catch {
    return {};
  }
}

export async function writeImageOverrides(
  map: Record<string, string>,
): Promise<void> {
  await atomicWriteJson(imagesFile, map);
}

export function detectImageExtension(buf: Buffer): "jpg" | "png" | "webp" | null {
  if (buf.length > 12 && buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff) {
    return "jpg";
  }
  if (
    buf.length > 12 &&
    buf
      .subarray(0, 8)
      .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))
  ) {
    return "png";
  }
  if (
    buf.length > 12 &&
    buf.subarray(0, 4).toString("ascii") === "RIFF" &&
    buf.subarray(8, 12).toString("ascii") === "WEBP"
  ) {
    return "webp";
  }
  return null;
}

export async function removeUploadByUrl(url: string | undefined): Promise<void> {
  if (!url) return;
  const filename = path.basename(url.split("?")[0] ?? "");
  if (!UPLOAD_FILENAME_RE.test(filename)) return;
  const resolved = path.join(uploadsDirectory, filename);
  if (!resolved.startsWith(uploadsDirectory)) return;
  try {
    await unlink(resolved);
  } catch {
    // Ignore missing file
  }
}

export async function saveUploadedImage(
  slot: string,
  buf: Buffer,
  ext: "jpg" | "png" | "webp",
): Promise<string> {
  await mkdir(uploadsDirectory, { recursive: true });
  const filename = `${slot}-${Date.now()}.${ext}`;
  const target = path.join(uploadsDirectory, filename);
  await writeFile(target, buf);
  return `/api/uploads/${filename}`;
}

export async function readUploadedFile(
  filename: string,
): Promise<{ data: Buffer; contentType: string } | null> {
  if (!UPLOAD_FILENAME_RE.test(filename)) return null;
  const resolved = path.join(uploadsDirectory, filename);
  if (!resolved.startsWith(uploadsDirectory)) return null;
  try {
    const data = await readFile(resolved);
    const ext = path.extname(filename).toLowerCase();
    const contentType =
      ext === ".png"
        ? "image/png"
        : ext === ".webp"
          ? "image/webp"
          : "image/jpeg";
    return { data, contentType };
  } catch {
    return null;
  }
}

function cleanOptionalText(value: unknown, maxLen: number): string | undefined {
  if (typeof value !== "string") return undefined;
  const trimmed = value.trim();
  if (!trimmed) return undefined;
  return trimmed.slice(0, maxLen);
}

function sanitizeLocaleStrings<T extends string>(
  raw: unknown,
  keys: readonly { key: T; maxLen: number }[],
): Partial<Record<T, string>> | undefined {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return undefined;
  const source = raw as Record<string, unknown>;
  const out: Partial<Record<T, string>> = {};
  for (const { key, maxLen } of keys) {
    const cleaned = cleanOptionalText(source[key], maxLen);
    if (cleaned !== undefined) {
      out[key] = cleaned;
    }
  }
  return Object.keys(out).length > 0 ? out : undefined;
}

const VALID_PROJECT_IDS = new Set(PORTFOLIO_PROJECTS.map((p) => p.id));
const VALID_FOUNDER_IDS = new Set(FOUNDERS.map((f) => f.id));

export function sanitizeContentOverrides(raw: unknown): SiteContentOverrides {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return {};
  const input = raw as Record<string, unknown>;
  const result: SiteContentOverrides = {};

  if (input.hero && typeof input.hero === "object" && !Array.isArray(input.hero)) {
    const heroRaw = input.hero as Record<string, unknown>;
    const heroKeys = [
      { key: "kicker", maxLen: 120 },
      { key: "title", maxLen: 200 },
      { key: "subtitle", maxLen: 500 },
      { key: "ctaPrimary", maxLen: 80 },
      { key: "ctaSecondary", maxLen: 80 },
    ] as const;
    const en = sanitizeLocaleStrings(heroRaw.en, heroKeys);
    const am = sanitizeLocaleStrings(heroRaw.am, heroKeys);
    if (en || am) {
      result.hero = { ...(en ? { en } : {}), ...(am ? { am } : {}) };
    }
  }

  if (
    input.company &&
    typeof input.company === "object" &&
    !Array.isArray(input.company)
  ) {
    const companyRaw = input.company as Record<string, unknown>;
    const companyKeys = [
      { key: "brandStatement", maxLen: 240 },
      { key: "tagline", maxLen: 160 },
      { key: "mission", maxLen: 400 },
      { key: "vision", maxLen: 400 },
    ] as const;
    const en = sanitizeLocaleStrings(companyRaw.en, companyKeys);
    const am = sanitizeLocaleStrings(companyRaw.am, companyKeys);
    if (en || am) {
      result.company = { ...(en ? { en } : {}), ...(am ? { am } : {}) };
    }
  }

  if (
    input.contact &&
    typeof input.contact === "object" &&
    !Array.isArray(input.contact)
  ) {
    const contactRaw = input.contact as Record<string, unknown>;
    const email = cleanOptionalText(contactRaw.email, 254);
    const locationEn = cleanOptionalText(contactRaw.locationEn, 160);
    const locationAm = cleanOptionalText(contactRaw.locationAm, 160);
    const validEmail =
      email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : undefined;
    if (validEmail || locationEn || locationAm) {
      result.contact = {
        ...(validEmail ? { email: validEmail } : {}),
        ...(locationEn ? { locationEn } : {}),
        ...(locationAm ? { locationAm } : {}),
      };
    }
  }

  if (
    input.projects &&
    typeof input.projects === "object" &&
    !Array.isArray(input.projects)
  ) {
    const projectsOut: Record<string, ProjectContentOverride> = {};
    for (const [id, value] of Object.entries(
      input.projects as Record<string, unknown>,
    )) {
      if (!VALID_PROJECT_IDS.has(id)) continue;
      const cleaned = sanitizeLocaleStrings(value, [
        { key: "status", maxLen: 120 },
        { key: "amStatus", maxLen: 120 },
        { key: "year", maxLen: 20 },
        { key: "clientOrContext", maxLen: 160 },
        { key: "amClientOrContext", maxLen: 160 },
        { key: "summary", maxLen: 600 },
        { key: "amSummary", maxLen: 600 },
      ] as const);
      if (cleaned) {
        projectsOut[id] = cleaned;
      }
    }
    if (Object.keys(projectsOut).length > 0) {
      result.projects = projectsOut;
    }
  }

  if (
    input.founders &&
    typeof input.founders === "object" &&
    !Array.isArray(input.founders)
  ) {
    const foundersOut: Record<string, FounderContentOverride> = {};
    for (const [id, value] of Object.entries(
      input.founders as Record<string, unknown>,
    )) {
      if (!VALID_FOUNDER_IDS.has(id)) continue;
      const cleaned = sanitizeLocaleStrings(value, [
        { key: "role", maxLen: 140 },
        { key: "amRole", maxLen: 140 },
        { key: "focus", maxLen: 500 },
        { key: "amFocus", maxLen: 500 },
      ] as const);
      if (cleaned) {
        foundersOut[id] = cleaned;
      }
    }
    if (Object.keys(foundersOut).length > 0) {
      result.founders = foundersOut;
    }
  }

  return result;
}

export async function readContentOverrides(): Promise<SiteContentOverrides> {
  try {
    const raw = await readFile(contentFile, "utf8");
    return sanitizeContentOverrides(JSON.parse(raw));
  } catch {
    return {};
  }
}

export async function writeContentOverrides(
  overrides: SiteContentOverrides,
): Promise<SiteContentOverrides> {
  const clean = sanitizeContentOverrides(overrides);
  await atomicWriteJson(contentFile, clean);
  return clean;
}

export async function readAllSiteOverrides(): Promise<SiteOverridesPayload> {
  const [images, content] = await Promise.all([
    readImageOverrides(),
    readContentOverrides(),
  ]);
  return { images, content };
}
