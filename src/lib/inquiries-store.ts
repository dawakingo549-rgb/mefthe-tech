import { randomUUID } from "node:crypto";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";

import {
  INQUIRY_STATUSES,
  type InquiryRecord,
  type InquiryStatus,
  isValidInquiryStatus,
} from "./inquiry-types";

export {
  INQUIRY_STATUSES,
  type InquiryRecord,
  type InquiryStatus,
  isValidInquiryStatus,
};

const dataDirectory = path.join(process.cwd(), ".data");
const inquiriesFile = path.join(dataDirectory, "inquiries.json");

export async function readInquiries(): Promise<InquiryRecord[]> {
  try {
    const raw = await readFile(inquiriesFile, "utf8");
    const records: unknown = JSON.parse(raw);
    if (!Array.isArray(records)) return [];
    return records.filter(
      (item): item is InquiryRecord =>
        Boolean(item) &&
        typeof item === "object" &&
        typeof (item as InquiryRecord).id === "string",
    );
  } catch {
    return [];
  }
}

export async function writeInquiries(records: InquiryRecord[]): Promise<void> {
  await mkdir(dataDirectory, { recursive: true });
  const temporaryFile =
    path.join(dataDirectory, "inquiries.") + randomUUID() + ".tmp";
  await writeFile(temporaryFile, JSON.stringify(records, null, 2), "utf8");
  await rename(temporaryFile, inquiriesFile);
}
