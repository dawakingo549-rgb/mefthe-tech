"use client";

import {
  Building2,
  Calendar,
  Loader2,
  Mail,
  RefreshCw,
  Save,
  Search,
  Trash2,
} from "lucide-react";
import { useMemo, useState } from "react";

import {
  INQUIRY_STATUSES,
  type InquiryStatus,
} from "@/lib/inquiry-types";

import type { AdminInquiryItem } from "./admin-types";

interface InquiriesTabProps {
  inquiries: AdminInquiryItem[];
  counts: Record<string, number>;
  loading: boolean;
  isDark: boolean;
  onRefresh: () => Promise<void>;
  onInquiryUpdated: (inquiry: AdminInquiryItem) => void;
  onInquiryDeleted: (id: string) => void;
  onUnauthorized: () => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

const STATUS_LABELS: Record<InquiryStatus, string> = {
  received: "Received",
  in_review: "In Review",
  contacted: "Contacted",
  resolved: "Resolved",
  archived: "Archived",
};

const STATUS_BADGE_CLASSES: Record<InquiryStatus, string> = {
  received: "border-[#3987FF]/40 bg-[#3987FF]/15 text-[#3987FF]",
  in_review: "border-amber-400/40 bg-amber-500/15 text-amber-300",
  contacted: "border-[#6965FF]/40 bg-[#6965FF]/15 text-[#9B98FF]",
  resolved: "border-emerald-400/40 bg-emerald-500/15 text-emerald-300",
  archived: "border-slate-500/40 bg-slate-500/15 text-slate-400",
};

export function InquiriesTab({
  inquiries,
  counts,
  loading,
  isDark,
  onRefresh,
  onInquiryUpdated,
  onInquiryDeleted,
  onUnauthorized,
  onNotify,
}: InquiriesTabProps) {
  const [statusFilter, setStatusFilter] = useState<"all" | InquiryStatus>("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [busyId, setBusyId] = useState<string | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [noteDrafts, setNoteDrafts] = useState<Record<string, string>>({});

  const cardSurface = isDark
    ? "border-[#293142] bg-[#121722] text-[#F4F6FA]"
    : "border-slate-200 bg-white text-slate-900";
  const inputSurface = isDark
    ? "border-[#293142] bg-[#090B10] text-[#F4F6FA] placeholder:text-[#A5ADBA]/50"
    : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400";
  const mutedText = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const borderClass = isDark ? "border-[#293142]" : "border-slate-200";

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return inquiries.filter((item) => {
      if (statusFilter !== "all" && item.status !== statusFilter) return false;
      if (!q) return true;
      const haystack = [
        item.id,
        item.fullName,
        item.email,
        item.company ?? "",
        item.service,
        item.budget ?? "",
        item.description,
      ]
        .join(" ")
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [inquiries, searchQuery, statusFilter]);

  const patchInquiry = async (
    id: string,
    payload: { status?: InquiryStatus; adminNote?: string },
    successMsg: string,
  ) => {
    setBusyId(id);
    try {
      const response = await fetch(`/api/admin/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (response.status === 401 || response.status === 503) {
        onUnauthorized();
        return;
      }

      const data = (await response.json().catch(() => ({}))) as {
        inquiry?: AdminInquiryItem;
        error?: string;
      };

      if (!response.ok || !data.inquiry) {
        throw new Error(data.error || "Failed to update inquiry.");
      }

      onInquiryUpdated(data.inquiry);
      onNotify("success", successMsg);
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Failed to update inquiry.",
      );
    } finally {
      setBusyId(null);
    }
  };

  const deleteInquiry = async (id: string) => {
    setBusyId(id);
    try {
      const response = await fetch(`/api/admin/inquiries/${id}`, {
        method: "DELETE",
      });

      if (response.status === 401 || response.status === 503) {
        onUnauthorized();
        return;
      }

      const data = (await response.json().catch(() => ({}))) as {
        error?: string;
      };
      if (!response.ok) {
        throw new Error(data.error || "Failed to delete inquiry.");
      }

      setConfirmDeleteId(null);
      onInquiryDeleted(id);
      onNotify("success", `Deleted inquiry ${id}.`);
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Delete failed.",
      );
    } finally {
      setBusyId(null);
    }
  };

  return (
    <div className="space-y-6">
      {/* Filters & Search */}
      <div
        className={`flex flex-col gap-4 rounded-2xl border p-4 sm:p-5 ${cardSurface}`}
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter inquiries by status">
            <button
              type="button"
              onClick={() => setStatusFilter("all")}
              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                statusFilter === "all"
                  ? "border-[#6965FF] bg-[#6965FF] text-white"
                  : `${inputSurface} ${mutedText} hover:border-[#6965FF]/50`
              }`}
            >
              All ({counts.all ?? inquiries.length})
            </button>
            {INQUIRY_STATUSES.map((status) => {
              const active = statusFilter === status;
              return (
                <button
                  key={status}
                  type="button"
                  onClick={() => setStatusFilter(status)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#6965FF] bg-[#6965FF] text-white"
                      : `${inputSurface} ${mutedText} hover:border-[#6965FF]/50`
                  }`}
                >
                  {STATUS_LABELS[status]} ({counts[status] ?? 0})
                </button>
              );
            })}
          </div>

          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search
                className={`pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 ${mutedText}`}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search name, ID, email..."
                aria-label="Search inquiries"
                className={`w-full rounded-lg border py-1.5 pr-3 pl-9 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>

            <button
              type="button"
              disabled={loading}
              onClick={() => void onRefresh()}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#6965FF]/60 disabled:opacity-60 ${borderClass} ${mutedText}`}
            >
              <RefreshCw
                className={`h-3.5 w-3.5 ${loading ? "animate-spin" : ""}`}
                aria-hidden="true"
              />
              Refresh
            </button>
          </div>
        </div>
      </div>

      {/* Inquiry list */}
      {loading && inquiries.length === 0 ? (
        <div
          className={`flex items-center justify-center gap-2 rounded-2xl border p-12 text-xs ${cardSurface} ${mutedText}`}
        >
          <Loader2 className="h-4 w-4 animate-spin text-[#6965FF]" />
          Loading project inquiries...
        </div>
      ) : filtered.length === 0 ? (
        <div
          className={`rounded-2xl border p-10 text-center text-xs ${cardSurface} ${mutedText}`}
        >
          {inquiries.length === 0
            ? "No project inquiries have been submitted yet. Submissions from /contact and /get-started will appear here."
            : "No inquiries match your current search or status filter."}
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map((inquiry) => {
            const isBusy = busyId === inquiry.id;
            const currentNote =
              noteDrafts[inquiry.id] ?? inquiry.adminNote ?? "";
            const noteChanged = currentNote !== (inquiry.adminNote ?? "");

            return (
              <article
                key={inquiry.id}
                className={`space-y-4 rounded-2xl border p-5 ${cardSurface}`}
              >
                <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-code rounded-md border border-[#6965FF]/35 bg-[#6965FF]/15 px-2 py-0.5 text-[11px] font-semibold text-[#8C89FF]">
                        {inquiry.id}
                      </span>
                      <span
                        className={`font-code rounded-md border px-2 py-0.5 text-[11px] font-medium ${STATUS_BADGE_CLASSES[inquiry.status] ?? STATUS_BADGE_CLASSES.received}`}
                      >
                        {STATUS_LABELS[inquiry.status] ?? inquiry.status}
                      </span>
                      <span className="font-code text-[11px] text-[#28C5D9]">
                        {inquiry.service}
                      </span>
                      {inquiry.budget ? (
                        <span
                          className={`font-code rounded border px-2 py-0.5 text-[10px] ${borderClass} ${mutedText}`}
                        >
                          {inquiry.budget}
                        </span>
                      ) : null}
                    </div>

                    <h3 className="font-display text-base font-bold">
                      {inquiry.fullName}
                    </h3>

                    <div
                      className={`flex flex-wrap items-center gap-x-4 gap-y-1 text-xs ${mutedText}`}
                    >
                      <a
                        href={`mailto:${inquiry.email}`}
                        className="inline-flex items-center gap-1.5 hover:text-[#6965FF]"
                      >
                        <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                        {inquiry.email}
                      </a>
                      {inquiry.company ? (
                        <span className="inline-flex items-center gap-1.5">
                          <Building2
                            className="h-3.5 w-3.5"
                            aria-hidden="true"
                          />
                          {inquiry.company}
                        </span>
                      ) : null}
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                        {new Date(inquiry.submittedAt).toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <select
                      aria-label={`Status for ${inquiry.id}`}
                      value={inquiry.status}
                      disabled={isBusy}
                      onChange={(e) =>
                        void patchInquiry(
                          inquiry.id,
                          { status: e.target.value as InquiryStatus },
                          `Updated ${inquiry.id} status to ${STATUS_LABELS[e.target.value as InquiryStatus]}.`,
                        )
                      }
                      className={`rounded-lg border px-2.5 py-1.5 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                    >
                      {INQUIRY_STATUSES.map((status) => (
                        <option key={status} value={status}>
                          {STATUS_LABELS[status]}
                        </option>
                      ))}
                    </select>

                    {confirmDeleteId === inquiry.id ? (
                      <div className="flex items-center gap-1.5 rounded-lg border border-red-500/40 bg-red-500/10 px-2 py-1">
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => void deleteInquiry(inquiry.id)}
                          className="rounded bg-red-500 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-red-600 disabled:opacity-60"
                        >
                          {isBusy ? "Deleting..." : "Confirm"}
                        </button>
                        <button
                          type="button"
                          disabled={isBusy}
                          onClick={() => setConfirmDeleteId(null)}
                          className={`text-[11px] ${mutedText}`}
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        type="button"
                        disabled={isBusy}
                        onClick={() => setConfirmDeleteId(inquiry.id)}
                        className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs text-red-400 transition-colors hover:border-red-500/50 hover:bg-red-500/10 ${borderClass}`}
                        aria-label={`Delete inquiry ${inquiry.id}`}
                      >
                        <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        Delete
                      </button>
                    )}
                  </div>
                </div>

                <div
                  className={`rounded-xl border p-3.5 text-xs leading-relaxed ${inputSurface}`}
                >
                  {inquiry.description}
                </div>

                {/* Internal Admin Note */}
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
                  <input
                    type="text"
                    maxLength={2000}
                    value={currentNote}
                    onChange={(e) =>
                      setNoteDrafts((prev) => ({
                        ...prev,
                        [inquiry.id]: e.target.value,
                      }))
                    }
                    placeholder="Add internal follow-up note (only visible to admins)..."
                    aria-label={`Admin note for ${inquiry.id}`}
                    className={`flex-1 rounded-lg border px-3 py-1.5 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                  />
                  <button
                    type="button"
                    disabled={isBusy || !noteChanged}
                    onClick={() =>
                      void patchInquiry(
                        inquiry.id,
                        { adminNote: currentNote },
                        `Saved note for ${inquiry.id}.`,
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#6965FF] px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#5752F5] disabled:opacity-45"
                  >
                    {isBusy ? (
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                    ) : (
                      <Save className="h-3.5 w-3.5" />
                    )}
                    Save Note
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
