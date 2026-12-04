"use client";

import {
  Download,
  Eye,
  FileText,
  Loader2,
  Trash2,
  UploadCloud,
} from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";

import { formatBytes } from "@/lib/image-resize";

import type { AdminDocumentItem } from "./admin-types";

interface DocumentsTabProps {
  isDark: boolean;
  onUnauthorized: () => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

const ACCEPT =
  ".pdf,.doc,.docx,.xls,.xlsx,.ppt,.pptx,.txt,.csv,.png,.jpg,.jpeg,.webp";

export function DocumentsTab({
  isDark,
  onUnauthorized,
  onNotify,
}: DocumentsTabProps) {
  const [documents, setDocuments] = useState<AdminDocumentItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [dragOver, setDragOver] = useState(false);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const cardSurface = isDark
    ? "border-[#293142] bg-[#121722] text-[#F4F6FA]"
    : "border-slate-200 bg-white text-slate-900";
  const innerSurface = isDark
    ? "border-[#293142] bg-[#090B10]"
    : "border-slate-200 bg-slate-50";
  const mutedText = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const borderClass = isDark ? "border-[#293142]" : "border-slate-200";

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/documents", { cache: "no-store" });
      if (res.status === 401 || res.status === 503) {
        onUnauthorized();
        return;
      }
      const data = (await res.json()) as { documents?: AdminDocumentItem[] };
      setDocuments(data.documents ?? []);
    } catch {
      onNotify("error", "Could not load documents.");
    } finally {
      setLoading(false);
    }
  }, [onUnauthorized, onNotify]);

  useEffect(() => {
    void load();
  }, [load]);

  const uploadFiles = async (files: FileList | File[]) => {
    const list = Array.from(files);
    if (list.length === 0) return;
    setUploading(true);
    for (const file of list) {
      try {
        const body = new FormData();
        body.append("file", file);
        const res = await fetch("/api/admin/documents", { method: "POST", body });
        if (res.status === 401 || res.status === 503) {
          onUnauthorized();
          return;
        }
        const data = (await res.json().catch(() => ({}))) as {
          document?: AdminDocumentItem;
          error?: string;
        };
        if (!res.ok || !data.document) {
          throw new Error(data.error || "Upload failed.");
        }
        const saved = data.document;
        setDocuments((prev) => [saved, ...prev]);
        onNotify("success", `Uploaded "${saved.name}".`);
      } catch (error) {
        onNotify(
          "error",
          `${file.name}: ${error instanceof Error ? error.message : "Upload failed."}`,
        );
      }
    }
    setUploading(false);
    if (inputRef.current) inputRef.current.value = "";
  };

  const handleDelete = async (doc: AdminDocumentItem) => {
    setBusyId(doc.id);
    try {
      const res = await fetch(`/api/admin/documents/${doc.id}`, {
        method: "DELETE",
      });
      if (res.status === 401 || res.status === 503) {
        onUnauthorized();
        return;
      }
      if (!res.ok) {
        const data = (await res.json().catch(() => ({}))) as { error?: string };
        throw new Error(data.error || "Delete failed.");
      }
      setDocuments((prev) => prev.filter((item) => item.id !== doc.id));
      onNotify("success", `Deleted "${doc.name}".`);
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Delete failed.",
      );
    } finally {
      setBusyId(null);
      setConfirmId(null);
    }
  };

  const actionBtn = `inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-[#6965FF]/60 ${borderClass} ${mutedText}`;

  return (
    <div className="space-y-5">
      {/* Upload area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setDragOver(false);
          void uploadFiles(e.dataTransfer.files);
        }}
        className={`flex flex-col items-center gap-3 rounded-2xl border border-dashed p-8 text-center transition-colors ${
          dragOver ? "border-[#6965FF] bg-[#6965FF]/10" : `${cardSurface}`
        }`}
      >
        <UploadCloud className="h-8 w-8 text-[#6965FF]" aria-hidden="true" />
        <div>
          <p className="text-sm font-semibold">Upload documents</p>
          <p className={`mt-1 text-xs ${mutedText}`}>
            Drag files here or choose them. PDF, Word, Excel, PowerPoint, TXT,
            CSV and images. Maximum 8 MB each.
          </p>
        </div>
        <input
          ref={inputRef}
          type="file"
          multiple
          accept={ACCEPT}
          className="hidden"
          onChange={(e) => e.target.files && void uploadFiles(e.target.files)}
        />
        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="inline-flex items-center gap-2 rounded-lg bg-[#6965FF] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5752F5] disabled:opacity-55"
        >
          {uploading ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" /> Uploading...
            </>
          ) : (
            "Choose files"
          )}
        </button>
      </div>

      {/* Document list */}
      <div className={`rounded-2xl border ${cardSurface}`}>
        <div className={`flex items-center justify-between border-b px-4 py-3 ${borderClass}`}>
          <h2 className="font-display text-sm font-bold">
            Stored documents ({documents.length})
          </h2>
        </div>

        {loading ? (
          <div className={`flex items-center gap-2 p-6 text-xs ${mutedText}`}>
            <Loader2 className="h-4 w-4 animate-spin text-[#6965FF]" />
            Loading documents...
          </div>
        ) : documents.length === 0 ? (
          <p className={`p-6 text-xs ${mutedText}`}>
            No documents yet. Upload your first file above.
          </p>
        ) : (
          <ul className="divide-y divide-[#293142]/40">
            {documents.map((doc) => (
              <li
                key={doc.id}
                className="flex flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div
                    className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${innerSurface}`}
                  >
                    <FileText className="h-4 w-4 text-[#3987FF]" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold" title={doc.name}>
                      {doc.name}
                    </p>
                    <p className={`font-code text-[11px] ${mutedText}`}>
                      {formatBytes(doc.size)} ·{" "}
                      {new Date(doc.uploadedAt).toLocaleString([], {
                        dateStyle: "medium",
                        timeStyle: "short",
                      })}
                    </p>
                  </div>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {doc.inline ? (
                    <a
                      href={`/api/admin/documents/${doc.id}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={actionBtn}
                    >
                      <Eye className="h-3.5 w-3.5" aria-hidden="true" /> View
                    </a>
                  ) : null}
                  <a
                    href={`/api/admin/documents/${doc.id}?download=1`}
                    className={actionBtn}
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" /> Download
                  </a>

                  {confirmId === doc.id ? (
                    <>
                      <button
                        type="button"
                        disabled={busyId === doc.id}
                        onClick={() => void handleDelete(doc)}
                        className="inline-flex items-center gap-1.5 rounded-lg bg-red-500 px-2.5 py-1.5 text-xs font-semibold text-white hover:bg-red-600 disabled:opacity-55"
                      >
                        {busyId === doc.id ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                        )}
                        Confirm delete
                      </button>
                      <button
                        type="button"
                        onClick={() => setConfirmId(null)}
                        className={actionBtn}
                      >
                        Cancel
                      </button>
                    </>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setConfirmId(doc.id)}
                      className={`${actionBtn} hover:border-red-500/50 hover:text-red-400`}
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" /> Delete
                    </button>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
