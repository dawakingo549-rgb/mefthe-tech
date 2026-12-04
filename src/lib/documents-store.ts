import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, unlink, writeFile } from "node:fs/promises";
import path from "node:path";

const dataDirectory = path.join(process.cwd(), ".data");
const documentsDirectory = path.join(dataDirectory, "documents");
const metadataFile = path.join(dataDirectory, "documents.json");

export const MAX_DOCUMENT_BYTES = 8 * 1024 * 1024;
const ID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

export interface DocumentRecord {
  id: string;
  name: string; // original file name, shown in the admin
  storedName: string; // random name on disk (never the user's file name)
  mimeType: string;
  size: number;
  uploadedAt: string;
  inline: boolean; // can the browser show it directly?
}

type Kind = "pdf" | "zip" | "ole" | "text" | "jpg" | "png" | "webp";

const ALLOWED: Record<string, { mime: string; kind: Kind; inline: boolean }> = {
  pdf: { mime: "application/pdf", kind: "pdf", inline: true },
  docx: {
    mime: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    kind: "zip",
    inline: false,
  },
  xlsx: {
    mime: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
    kind: "zip",
    inline: false,
  },
  pptx: {
    mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
    kind: "zip",
    inline: false,
  },
  doc: { mime: "application/msword", kind: "ole", inline: false },
  xls: { mime: "application/vnd.ms-excel", kind: "ole", inline: false },
  ppt: { mime: "application/vnd.ms-powerpoint", kind: "ole", inline: false },
  txt: { mime: "text/plain; charset=utf-8", kind: "text", inline: true },
  csv: { mime: "text/csv; charset=utf-8", kind: "text", inline: false },
  jpg: { mime: "image/jpeg", kind: "jpg", inline: true },
  jpeg: { mime: "image/jpeg", kind: "jpg", inline: true },
  png: { mime: "image/png", kind: "png", inline: true },
  webp: { mime: "image/webp", kind: "webp", inline: true },
};

export const ALLOWED_EXTENSIONS = Object.keys(ALLOWED);

function matchesKind(kind: Kind, buf: Buffer): boolean {
  if (buf.length < 4) return false;
  switch (kind) {
    case "pdf":
      return buf.subarray(0, 5).toString("ascii") === "%PDF-";
    case "zip":
      return buf[0] === 0x50 && buf[1] === 0x4b && buf[2] === 0x03 && buf[3] === 0x04;
    case "ole":
      return buf
        .subarray(0, 8)
        .equals(Buffer.from([0xd0, 0xcf, 0x11, 0xe0, 0xa1, 0xb1, 0x1a, 0xe1]));
    case "jpg":
      return buf[0] === 0xff && buf[1] === 0xd8 && buf[2] === 0xff;
    case "png":
      return buf
        .subarray(0, 8)
        .equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
    case "webp":
      return (
        buf.length > 12 &&
        buf.subarray(0, 4).toString("ascii") === "RIFF" &&
        buf.subarray(8, 12).toString("ascii") === "WEBP"
      );
    case "text":
      return !buf.subarray(0, 8192).includes(0x00);
  }
}

export function cleanFileName(raw: string): string {
  const base = raw.split(/[\\/]/).pop() ?? "";
  // eslint-disable-next-line no-control-regex
  const cleaned = base.replace(/[\u0000-\u001f\u007f"<>|?*]/g, "").trim();
  return cleaned.slice(0, 120) || "document";
}

export function validateDocument(
  fileName: string,
  buf: Buffer,
): { ext: string; mime: string; inline: boolean } | { error: string } {
  const ext = path.extname(fileName).slice(1).toLowerCase();
  const rule = ALLOWED[ext];
  if (!rule) {
    return {
      error: `This file type is not allowed. Use: ${ALLOWED_EXTENSIONS.join(", ")}.`,
    };
  }
  if (buf.length === 0) return { error: "The file is empty." };
  if (!matchesKind(rule.kind, buf)) {
    return { error: `The file does not look like a real .${ext} file.` };
  }
  return { ext, mime: rule.mime, inline: rule.inline };
}

async function atomicWriteJson(filePath: string, data: unknown): Promise<void> {
  await mkdir(dataDirectory, { recursive: true });
  const tempFile = `${filePath}.${randomUUID()}.tmp`;
  await writeFile(tempFile, JSON.stringify(data, null, 2), "utf8");
  await rename(tempFile, filePath);
}

export async function listDocuments(): Promise<DocumentRecord[]> {
  try {
    const parsed: unknown = JSON.parse(await readFile(metadataFile, "utf8"));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is DocumentRecord =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as DocumentRecord).id === "string" &&
        ID_RE.test((item as DocumentRecord).id),
    );
  } catch {
    return [];
  }
}

export async function saveDocument(
  originalName: string,
  buf: Buffer,
  info: { ext: string; mime: string; inline: boolean },
): Promise<DocumentRecord> {
  await mkdir(documentsDirectory, { recursive: true });
  const id = randomUUID();
  const storedName = `${id}.${info.ext}`;
  await writeFile(path.join(documentsDirectory, storedName), buf);

  const record: DocumentRecord = {
    id,
    name: cleanFileName(originalName),
    storedName,
    mimeType: info.mime,
    size: buf.length,
    uploadedAt: new Date().toISOString(),
    inline: info.inline,
  };
  const all = await listDocuments();
  await atomicWriteJson(metadataFile, [record, ...all]);
  return record;
}

export async function readDocument(
  id: string,
): Promise<{ record: DocumentRecord; data: Buffer } | null> {
  if (!ID_RE.test(id)) return null;
  const record = (await listDocuments()).find((item) => item.id === id);
  if (!record) return null;
  try {
    const data = await readFile(path.join(documentsDirectory, record.storedName));
    return { record, data };
  } catch {
    return null;
  }
}

export async function deleteDocument(id: string): Promise<boolean> {
  if (!ID_RE.test(id)) return false;
  const all = await listDocuments();
  const record = all.find((item) => item.id === id);
  if (!record) return false;
  try {
    await unlink(path.join(documentsDirectory, record.storedName));
  } catch {
    // File already gone: still remove the list entry
  }
  await atomicWriteJson(
    metadataFile,
    all.filter((item) => item.id !== id),
  );
  return true;
}
