export type InquiryStatus =
  | "received"
  | "in_review"
  | "contacted"
  | "resolved"
  | "archived";

export const INQUIRY_STATUSES: readonly InquiryStatus[] = [
  "received",
  "in_review",
  "contacted",
  "resolved",
  "archived",
];

export interface InquiryRecord {
  id: string;
  fullName: string;
  email: string;
  company?: string;
  service: string;
  budget?: string;
  description: string;
  submittedAt: string;
  status: InquiryStatus;
  adminNote?: string;
  updatedAt?: string;
}

export function isValidInquiryStatus(value: unknown): value is InquiryStatus {
  return (
    typeof value === "string" &&
    INQUIRY_STATUSES.includes(value as InquiryStatus)
  );
}
