"use client";

import {
  CheckCircle2,
  ImagePlus,
  Loader2,
  RotateCcw,
  Search,
  Trash2,
  UploadCloud,
} from "lucide-react";
import Image from "next/image";
import { useMemo, useState } from "react";

import { formatBytes, resizeImageToDataUrl } from "@/lib/image-resize";
import {
  IMAGE_SLOTS,
  IMAGE_SLOT_GROUPS,
  type ImageSlotGroup,
  isRuntimeUploadUrl,
} from "@/lib/site-overrides";

interface ImageManagerTabProps {
  images: Record<string, string>;
  isDark: boolean;
  onImageUpdated: (slot: string, url: string) => void;
  onImageReset: (slot: string) => void;
  onAllImagesReset: () => void;
  onUnauthorized: () => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

export function ImageManagerTab({
  images,
  isDark,
  onImageUpdated,
  onImageReset,
  onAllImagesReset,
  onUnauthorized,
  onNotify,
}: ImageManagerTabProps) {
  const [groupFilter, setGroupFilter] = useState<"All" | ImageSlotGroup>("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [busySlot, setBusySlot] = useState<string | null>(null);
  const [dragSlot, setDragSlot] = useState<string | null>(null);
  const [slotFeedback, setSlotFeedback] = useState<{
    slot: string;
    ok: boolean;
    text: string;
  } | null>(null);
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const [resettingAll, setResettingAll] = useState(false);

  const customCount = Object.keys(images).length;

  const filteredSlots = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return IMAGE_SLOTS.filter((slot) => {
      if (groupFilter !== "All" && slot.group !== groupFilter) return false;
      if (!q) return true;
      return (
        slot.label.toLowerCase().includes(q) ||
        slot.group.toLowerCase().includes(q) ||
        slot.id.toLowerCase().includes(q)
      );
    });
  }, [groupFilter, searchQuery]);

  const cardSurface = isDark
    ? "border-[#293142] bg-[#121722] text-[#F4F6FA]"
    : "border-slate-200 bg-white text-slate-900";
  const innerSurface = isDark
    ? "border-[#293142] bg-[#090B10] text-[#F4F6FA]"
    : "border-slate-200 bg-slate-50 text-slate-900";
  const mutedText = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const borderClass = isDark ? "border-[#293142]" : "border-slate-200";

  const handleUpload = async (slotId: string, file: File | undefined) => {
    if (!file) return;
    setBusySlot(slotId);
    setSlotFeedback(null);

    try {
      const { dataUrl, outputBytes } = await resizeImageToDataUrl(file);
      const response = await fetch(`/api/admin/images/${slotId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ dataUrl }),
      });

      if (response.status === 401 || response.status === 503) {
        onUnauthorized();
        return;
      }

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };

      if (!response.ok || !data.url) {
        throw new Error(data.error || "Upload failed.");
      }

      onImageUpdated(slotId, data.url);
      const text = `Saved (${formatBytes(outputBytes)}). Live on the website now.`;
      setSlotFeedback({ slot: slotId, ok: true, text });
      onNotify("success", `Updated ${slotId} image.`);
    } catch (error) {
      const text =
        error instanceof Error ? error.message : "Failed to upload image.";
      setSlotFeedback({ slot: slotId, ok: false, text });
      onNotify("error", text);
    } finally {
      setBusySlot(null);
    }
  };

  const handleResetSlot = async (slotId: string) => {
    setBusySlot(slotId);
    setSlotFeedback(null);

    try {
      const response = await fetch(`/api/admin/images/${slotId}`, {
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
        throw new Error(data.error || "Reset failed.");
      }

      onImageReset(slotId);
      setSlotFeedback({
        slot: slotId,
        ok: true,
        text: "Restored built-in default image.",
      });
      onNotify("success", `Restored default image for ${slotId}.`);
    } catch (error) {
      const text =
        error instanceof Error ? error.message : "Failed to reset image.";
      setSlotFeedback({ slot: slotId, ok: false, text });
      onNotify("error", text);
    } finally {
      setBusySlot(null);
    }
  };

  const handleResetAll = async () => {
    setResettingAll(true);
    try {
      const response = await fetch("/api/admin/images", { method: "DELETE" });
      if (response.status === 401 || response.status === 503) {
        onUnauthorized();
        return;
      }
      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as {
          error?: string;
        };
        throw new Error(data.error || "Failed to reset all images.");
      }
      onAllImagesReset();
      setSlotFeedback(null);
      setConfirmResetAll(false);
      onNotify("success", "All custom images were reset to defaults.");
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Reset failed.",
      );
    } finally {
      setResettingAll(false);
    }
  };

  const visibleGroups =
    groupFilter === "All"
      ? IMAGE_SLOT_GROUPS
      : IMAGE_SLOT_GROUPS.filter((group) => group === groupFilter);

  return (
    <div className="space-y-6">
      {/* Toolbar */}
      <div
        className={`flex flex-col gap-4 rounded-2xl border p-4 sm:p-5 ${cardSurface}`}
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Filter image slots by group">
            {(["All", ...IMAGE_SLOT_GROUPS] as const).map((group) => {
              const active = groupFilter === group;
              return (
                <button
                  key={group}
                  type="button"
                  onClick={() => setGroupFilter(group)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#6965FF] bg-[#6965FF] text-white"
                      : `${innerSurface} ${mutedText} hover:border-[#6965FF]/50`
                  }`}
                >
                  {group}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-64 sm:flex-initial">
              <Search
                className={`pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 ${mutedText}`}
                aria-hidden="true"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search slots..."
                aria-label="Search image slots"
                className={`w-full rounded-lg border py-1.5 pr-3 pl-9 text-xs outline-none focus:border-[#6965FF] ${innerSurface}`}
              />
            </div>

            {customCount > 0 && !confirmResetAll ? (
              <button
                type="button"
                onClick={() => setConfirmResetAll(true)}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:border-red-500/50 hover:bg-red-500/10 ${borderClass}`}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Reset all ({customCount})
              </button>
            ) : null}

            {confirmResetAll ? (
              <div className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-2.5 py-1">
                <span className="text-[11px] font-medium text-red-400">
                  Restore all defaults?
                </span>
                <button
                  type="button"
                  disabled={resettingAll}
                  onClick={handleResetAll}
                  className="rounded bg-red-500 px-2 py-0.5 text-[11px] font-semibold text-white hover:bg-red-600 disabled:opacity-60"
                >
                  {resettingAll ? "Resetting..." : "Confirm"}
                </button>
                <button
                  type="button"
                  disabled={resettingAll}
                  onClick={() => setConfirmResetAll(false)}
                  className={`text-[11px] font-medium ${mutedText}`}
                >
                  Cancel
                </button>
              </div>
            ) : null}
          </div>
        </div>

        <p className={`text-xs ${mutedText}`}>
          Drag and drop a JPG, PNG, or WebP image onto any card or click{" "}
          <span className="font-semibold text-[#3987FF]">Upload / Replace</span>
          . Images are optimized client-side (max 1600 px) and validated
          server-side before going live across the website.
        </p>
      </div>

      {filteredSlots.length === 0 ? (
        <div
          className={`rounded-2xl border p-8 text-center text-xs ${cardSurface} ${mutedText}`}
        >
          No image slots match your current filter.
        </div>
      ) : (
        visibleGroups.map((group) => {
          const groupSlots = filteredSlots.filter((s) => s.group === group);
          if (groupSlots.length === 0) return null;

          return (
            <section key={group} className="space-y-3.5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="font-display text-base font-bold">{group}</h2>
                <span className={`font-code text-[11px] ${mutedText}`}>
                  {groupSlots.length} {groupSlots.length === 1 ? "slot" : "slots"}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {groupSlots.map((slot) => {
                  const customUrl = images[slot.id];
                  const activeSrc = customUrl || slot.fallback;
                  const isBusy = busySlot === slot.id;
                  const isDragging = dragSlot === slot.id;
                  const feedback =
                    slotFeedback?.slot === slot.id ? slotFeedback : null;

                  return (
                    <article
                      key={slot.id}
                      onDragOver={(e) => {
                        e.preventDefault();
                        if (!isBusy) setDragSlot(slot.id);
                      }}
                      onDragLeave={() => {
                        if (dragSlot === slot.id) setDragSlot(null);
                      }}
                      onDrop={(e) => {
                        e.preventDefault();
                        setDragSlot(null);
                        if (!isBusy) {
                          void handleUpload(slot.id, e.dataTransfer.files?.[0]);
                        }
                      }}
                      className={`flex flex-col justify-between gap-3 rounded-2xl border p-4 transition-all ${cardSurface} ${
                        isDragging
                          ? "border-[#6965FF] ring-2 ring-[#6965FF]/30"
                          : "hover:border-[#6965FF]/50"
                      }`}
                    >
                      <div className="space-y-3">
                        <div
                          className={`relative aspect-video w-full overflow-hidden rounded-xl border bg-[#090B10] ${borderClass}`}
                        >
                          <Image
                            src={activeSrc}
                            alt={slot.label}
                            width={800}
                            height={450}
                            unoptimized={isRuntimeUploadUrl(activeSrc)}
                            className={`h-full w-full ${
                              slot.aspect === "square"
                                ? "object-cover object-top"
                                : "object-cover"
                            }`}
                          />

                          <span
                            className={`font-code absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-md border px-2 py-0.5 text-[10px] font-semibold backdrop-blur-xs ${
                              customUrl
                                ? "border-emerald-400/40 bg-emerald-500/20 text-emerald-200"
                                : "border-white/15 bg-[#090B10]/80 text-[#A5ADBA]"
                            }`}
                          >
                            {customUrl ? (
                              <>
                                <CheckCircle2
                                  className="h-3 w-3"
                                  aria-hidden="true"
                                />
                                Custom
                              </>
                            ) : (
                              "Default"
                            )}
                          </span>

                          {isDragging ? (
                            <div className="absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-[#6965FF]/25 backdrop-blur-xs">
                              <UploadCloud className="h-6 w-6 text-white" />
                              <span className="text-xs font-semibold text-white">
                                Drop image to upload
                              </span>
                            </div>
                          ) : null}
                        </div>

                        <div>
                          <h3 className="font-display text-sm font-semibold leading-snug">
                            {slot.label}
                          </h3>
                          <p className={`mt-1 text-[11px] ${mutedText}`}>
                            {slot.hint}
                          </p>
                          <p
                            className={`font-code mt-0.5 truncate text-[10px] ${mutedText}`}
                          >
                            slot: {slot.id}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2 pt-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <label
                            className={`inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-lg bg-[#6965FF] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#5752F5] ${
                              isBusy ? "pointer-events-none opacity-65" : ""
                            }`}
                          >
                            {isBusy ? (
                              <Loader2
                                className="h-3.5 w-3.5 animate-spin"
                                aria-hidden="true"
                              />
                            ) : (
                              <ImagePlus
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                            )}
                            <span>
                              {isBusy
                                ? "Processing..."
                                : customUrl
                                  ? "Replace Image"
                                  : "Upload Image"}
                            </span>
                            <input
                              type="file"
                              accept="image/jpeg,image/png,image/webp"
                              className="hidden"
                              disabled={isBusy}
                              onChange={(e) => {
                                void handleUpload(slot.id, e.target.files?.[0]);
                                e.target.value = "";
                              }}
                            />
                          </label>

                          {customUrl ? (
                            <button
                              type="button"
                              onClick={() => void handleResetSlot(slot.id)}
                              disabled={isBusy}
                              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-2 text-xs font-medium transition-colors hover:border-[#6965FF]/60 disabled:opacity-50 ${borderClass} ${mutedText}`}
                            >
                              <RotateCcw
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              Reset
                            </button>
                          ) : null}
                        </div>

                        {feedback ? (
                          <p
                            className={`text-[11px] leading-snug ${
                              feedback.ok ? "text-emerald-400" : "text-red-400"
                            }`}
                          >
                            {feedback.text}
                          </p>
                        ) : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
}
