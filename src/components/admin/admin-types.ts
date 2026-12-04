import type { InquiryStatus } from "@/lib/inquiry-types";

export type AdminTab = "images" | "content" | "inquiries";

export interface AdminSessionStatus {
  loading: boolean;
  configured: boolean;
  authenticated: boolean;
  expiresAt?: number;
}

export interface AdminInquiryItem {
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

export interface AdminBanner {
  type: "success" | "error";
  text: string;
}
