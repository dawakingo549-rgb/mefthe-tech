"use client";

import { Loader2, RotateCcw, Save, Trash2 } from "lucide-react";
import { useState } from "react";

import { FOUNDERS, PORTFOLIO_PROJECTS } from "@/data/mefthe-content";
import {
  DEFAULT_SITE_CONTENT_SNAPSHOT,
  type SiteContentOverrides,
} from "@/lib/site-overrides";

interface ContentEditorTabProps {
  content: SiteContentOverrides;
  isDark: boolean;
  onContentSaved: (next: SiteContentOverrides) => void;
  onUnauthorized: () => void;
  onNotify: (type: "success" | "error", text: string) => void;
}

type ContentSection = "hero" | "company" | "contact" | "projects" | "founders";

export function ContentEditorTab({
  content,
  isDark,
  onContentSaved,
  onUnauthorized,
  onNotify,
}: ContentEditorTabProps) {
  const [draft, setDraft] = useState<SiteContentOverrides>(content);
  const [activeSection, setActiveSection] = useState<ContentSection>("hero");
  const [selectedProjectId, setSelectedProjectId] = useState(
    PORTFOLIO_PROJECTS[0].id,
  );
  const [selectedFounderId, setSelectedFounderId] = useState(FOUNDERS[0].id);
  const [saving, setSaving] = useState(false);
  const [confirmResetAll, setConfirmResetAll] = useState(false);

  const isDirty = JSON.stringify(draft) !== JSON.stringify(content);

  const cardSurface = isDark
    ? "border-[#293142] bg-[#121722] text-[#F4F6FA]"
    : "border-slate-200 bg-white text-slate-900";
  const inputSurface = isDark
    ? "border-[#293142] bg-[#090B10] text-[#F4F6FA] placeholder:text-[#A5ADBA]/50"
    : "border-slate-200 bg-slate-50 text-slate-900 placeholder:text-slate-400";
  const mutedText = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const borderClass = isDark ? "border-[#293142]" : "border-slate-200";

  const persistDraft = async (nextContent: SiteContentOverrides, successMsg: string) => {
    setSaving(true);
    try {
      const response = await fetch("/api/admin/content", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content: nextContent }),
      });

      if (response.status === 401 || response.status === 503) {
        onUnauthorized();
        return;
      }

      const data = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        content?: SiteContentOverrides;
        error?: string;
      };

      if (!response.ok || !data.content) {
        throw new Error(data.error || "Failed to save site content.");
      }

      setDraft(data.content);
      onContentSaved(data.content);
      onNotify("success", successMsg);
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Failed to save changes.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleResetAll = async () => {
    setSaving(true);
    try {
      const response = await fetch("/api/admin/content", { method: "DELETE" });
      if (response.status === 401 || response.status === 503) {
        onUnauthorized();
        return;
      }
      if (!response.ok) {
        throw new Error("Failed to reset content.");
      }
      setDraft({});
      onContentSaved({});
      setConfirmResetAll(false);
      onNotify("success", "All site copy overrides were reset to defaults.");
    } catch (error) {
      onNotify(
        "error",
        error instanceof Error ? error.message : "Reset failed.",
      );
    } finally {
      setSaving(false);
    }
  };

  const updateHeroField = (
    locale: "en" | "am",
    field: "kicker" | "title" | "subtitle" | "ctaPrimary" | "ctaSecondary",
    value: string,
  ) => {
    setDraft((prev) => ({
      ...prev,
      hero: {
        ...prev.hero,
        [locale]: {
          ...prev.hero?.[locale],
          [field]: value,
        },
      },
    }));
  };

  const updateCompanyField = (
    locale: "en" | "am",
    field: "brandStatement" | "tagline" | "mission" | "vision",
    value: string,
  ) => {
    setDraft((prev) => ({
      ...prev,
      company: {
        ...prev.company,
        [locale]: {
          ...prev.company?.[locale],
          [field]: value,
        },
      },
    }));
  };

  const updateProjectField = (
    projectId: string,
    field:
      | "status"
      | "amStatus"
      | "year"
      | "clientOrContext"
      | "amClientOrContext"
      | "summary"
      | "amSummary",
    value: string,
  ) => {
    setDraft((prev) => ({
      ...prev,
      projects: {
        ...prev.projects,
        [projectId]: {
          ...prev.projects?.[projectId],
          [field]: value,
        },
      },
    }));
  };

  const updateFounderField = (
    founderId: string,
    field: "role" | "amRole" | "focus" | "amFocus",
    value: string,
  ) => {
    setDraft((prev) => ({
      ...prev,
      founders: {
        ...prev.founders,
        [founderId]: {
          ...prev.founders?.[founderId],
          [field]: value,
        },
      },
    }));
  };

  const selectedProject =
    PORTFOLIO_PROJECTS.find((p) => p.id === selectedProjectId) ??
    PORTFOLIO_PROJECTS[0];
  const selectedFounder =
    FOUNDERS.find((f) => f.id === selectedFounderId) ?? FOUNDERS[0];

  const clearCurrentSection = () => {
    const next = { ...draft };
    if (activeSection === "hero") delete next.hero;
    if (activeSection === "company") delete next.company;
    if (activeSection === "contact") delete next.contact;
    if (activeSection === "projects" && next.projects) {
      const nextProjects = { ...next.projects };
      delete nextProjects[selectedProject.id];
      next.projects = nextProjects;
    }
    if (activeSection === "founders" && next.founders) {
      const nextFounders = { ...next.founders };
      delete nextFounders[selectedFounder.id];
      next.founders = nextFounders;
    }
    setDraft(next);
  };

  const sections: { id: ContentSection; label: string }[] = [
    { id: "hero", label: "Hero Banner" },
    { id: "company", label: "Mission & Brand" },
    { id: "contact", label: "Contact Info" },
    { id: "projects", label: "Featured Projects" },
    { id: "founders", label: "Founders" },
  ];

  return (
    <div className="space-y-6">
      {/* Section selector & save bar */}
      <div
        className={`flex flex-col gap-4 rounded-2xl border p-4 sm:p-5 ${cardSurface}`}
      >
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Content sections">
            {sections.map((section) => {
              const active = activeSection === section.id;
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => setActiveSection(section.id)}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                    active
                      ? "border-[#6965FF] bg-[#6965FF] text-white"
                      : `${inputSurface} ${mutedText} hover:border-[#6965FF]/50`
                  }`}
                >
                  {section.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {isDirty ? (
              <span className="font-code rounded-md border border-amber-400/40 bg-amber-500/15 px-2.5 py-1 text-[11px] font-medium text-amber-300">
                Unsaved changes
              </span>
            ) : null}

            <button
              type="button"
              onClick={clearCurrentSection}
              disabled={saving}
              className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-[#6965FF]/60 ${borderClass} ${mutedText}`}
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Reset Section
            </button>

            {!confirmResetAll ? (
              <button
                type="button"
                onClick={() => setConfirmResetAll(true)}
                disabled={saving}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium text-red-400 transition-colors hover:border-red-500/50 hover:bg-red-500/10 ${borderClass}`}
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                Reset All
              </button>
            ) : (
              <div className="flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-2.5 py-1">
                <button
                  type="button"
                  disabled={saving}
                  onClick={handleResetAll}
                  className="rounded bg-red-500 px-2 py-0.5 text-[11px] font-semibold text-white"
                >
                  Confirm Reset All
                </button>
                <button
                  type="button"
                  disabled={saving}
                  onClick={() => setConfirmResetAll(false)}
                  className={`text-[11px] ${mutedText}`}
                >
                  Cancel
                </button>
              </div>
            )}

            <button
              type="button"
              disabled={saving || !isDirty}
              onClick={() =>
                void persistDraft(
                  draft,
                  "Saved content updates. Changes are live on the website.",
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#6965FF] px-4 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#5752F5] disabled:opacity-50"
            >
              {saving ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <Save className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              {saving ? "Saving..." : "Save Changes"}
            </button>
          </div>
        </div>

        <p className={`text-xs ${mutedText}`}>
          Leave any field blank to fall back to the built-in default copy shown
          in the placeholder.
        </p>
      </div>

      {/* Active Section Form */}
      {activeSection === "hero" ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {(["en", "am"] as const).map((locale) => {
            const defaults = DEFAULT_SITE_CONTENT_SNAPSHOT.hero[locale];
            const values = draft.hero?.[locale] ?? {};
            return (
              <div
                key={locale}
                className={`space-y-4 rounded-2xl border p-5 ${cardSurface}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold">
                    {locale === "en"
                      ? "English Hero Copy"
                      : "Amharic Hero Copy (አማርኛ)"}
                  </h3>
                  <span className="font-code text-[11px] uppercase text-[#28C5D9]">
                    {locale}
                  </span>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium">
                    Kicker Label
                  </label>
                  <input
                    type="text"
                    maxLength={120}
                    value={values.kicker ?? ""}
                    onChange={(e) =>
                      updateHeroField(locale, "kicker", e.target.value)
                    }
                    placeholder={defaults.kicker}
                    className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    maxLength={200}
                    value={values.title ?? ""}
                    onChange={(e) =>
                      updateHeroField(locale, "title", e.target.value)
                    }
                    placeholder={defaults.title}
                    className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium">
                    Hero Subtitle
                  </label>
                  <textarea
                    rows={3}
                    maxLength={500}
                    value={values.subtitle ?? ""}
                    onChange={(e) =>
                      updateHeroField(locale, "subtitle", e.target.value)
                    }
                    placeholder={defaults.subtitle}
                    className={`w-full resize-none rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                  />
                </div>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Primary CTA
                    </label>
                    <input
                      type="text"
                      maxLength={80}
                      value={values.ctaPrimary ?? ""}
                      onChange={(e) =>
                        updateHeroField(locale, "ctaPrimary", e.target.value)
                      }
                      placeholder={defaults.ctaPrimary}
                      className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                    />
                  </div>
                  <div>
                    <label className="mb-1 block text-xs font-medium">
                      Secondary CTA
                    </label>
                    <input
                      type="text"
                      maxLength={80}
                      value={values.ctaSecondary ?? ""}
                      onChange={(e) =>
                        updateHeroField(locale, "ctaSecondary", e.target.value)
                      }
                      placeholder={defaults.ctaSecondary}
                      className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                    />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {activeSection === "company" ? (
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
          {(["en", "am"] as const).map((locale) => {
            const defaults = DEFAULT_SITE_CONTENT_SNAPSHOT.company[locale];
            const values = draft.company?.[locale] ?? {};
            return (
              <div
                key={locale}
                className={`space-y-4 rounded-2xl border p-5 ${cardSurface}`}
              >
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-bold">
                    {locale === "en"
                      ? "English Mission & Brand"
                      : "Amharic Mission & Brand (አማርኛ)"}
                  </h3>
                  <span className="font-code text-[11px] uppercase text-[#3987FF]">
                    {locale}
                  </span>
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium">
                    Brand Statement
                  </label>
                  <input
                    type="text"
                    maxLength={240}
                    value={values.brandStatement ?? ""}
                    onChange={(e) =>
                      updateCompanyField(
                        locale,
                        "brandStatement",
                        e.target.value,
                      )
                    }
                    placeholder={defaults.brandStatement}
                    className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium">
                    Tagline
                  </label>
                  <input
                    type="text"
                    maxLength={160}
                    value={values.tagline ?? ""}
                    onChange={(e) =>
                      updateCompanyField(locale, "tagline", e.target.value)
                    }
                    placeholder={defaults.tagline}
                    className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium">
                    Our Mission
                  </label>
                  <textarea
                    rows={3}
                    maxLength={400}
                    value={values.mission ?? ""}
                    onChange={(e) =>
                      updateCompanyField(locale, "mission", e.target.value)
                    }
                    placeholder={defaults.mission}
                    className={`w-full resize-none rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                  />
                </div>

                <div>
                  <label className="mb-1 block text-xs font-medium">
                    Our Vision
                  </label>
                  <textarea
                    rows={3}
                    maxLength={400}
                    value={values.vision ?? ""}
                    onChange={(e) =>
                      updateCompanyField(locale, "vision", e.target.value)
                    }
                    placeholder={defaults.vision}
                    className={`w-full resize-none rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
                  />
                </div>
              </div>
            );
          })}
        </div>
      ) : null}

      {activeSection === "contact" ? (
        <div className={`max-w-2xl space-y-4 rounded-2xl border p-5 ${cardSurface}`}>
          <h3 className="font-display text-sm font-bold">
            Public Contact & Footer Details
          </h3>

          <div>
            <label className="mb-1 block text-xs font-medium">
              Contact Email Address
            </label>
            <input
              type="email"
              maxLength={254}
              value={draft.contact?.email ?? ""}
              onChange={(e) =>
                setDraft((prev) => ({
                  ...prev,
                  contact: { ...prev.contact, email: e.target.value },
                }))
              }
              placeholder={DEFAULT_SITE_CONTENT_SNAPSHOT.contact.email}
              className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Location (English)
              </label>
              <input
                type="text"
                maxLength={160}
                value={draft.contact?.locationEn ?? ""}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, locationEn: e.target.value },
                  }))
                }
                placeholder={DEFAULT_SITE_CONTENT_SNAPSHOT.contact.locationEn}
                className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>

            <div>
              <label className="mb-1 block text-xs font-medium">
                Location (Amharic)
              </label>
              <input
                type="text"
                maxLength={160}
                value={draft.contact?.locationAm ?? ""}
                onChange={(e) =>
                  setDraft((prev) => ({
                    ...prev,
                    contact: { ...prev.contact, locationAm: e.target.value },
                  }))
                }
                placeholder={DEFAULT_SITE_CONTENT_SNAPSHOT.contact.locationAm}
                className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
          </div>
        </div>
      ) : null}

      {activeSection === "projects" ? (
        <div className={`space-y-5 rounded-2xl border p-5 ${cardSurface}`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-sm font-bold">
                Featured Project Metadata
              </h3>
              <p className={`text-xs ${mutedText}`}>
                Update project status, year, client context, and public summary.
              </p>
            </div>
            <select
              value={selectedProject.id}
              onChange={(e) => setSelectedProjectId(e.target.value)}
              aria-label="Select project to edit"
              className={`rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
            >
              {PORTFOLIO_PROJECTS.map((project) => (
                <option key={project.id} value={project.id}>
                  {project.title}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Status (EN)
              </label>
              <input
                type="text"
                maxLength={120}
                value={draft.projects?.[selectedProject.id]?.status ?? ""}
                onChange={(e) =>
                  updateProjectField(
                    selectedProject.id,
                    "status",
                    e.target.value,
                  )
                }
                placeholder={selectedProject.status}
                className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">
                Status (AM)
              </label>
              <input
                type="text"
                maxLength={120}
                value={draft.projects?.[selectedProject.id]?.amStatus ?? ""}
                onChange={(e) =>
                  updateProjectField(
                    selectedProject.id,
                    "amStatus",
                    e.target.value,
                  )
                }
                placeholder={selectedProject.amStatus}
                className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">Year</label>
              <input
                type="text"
                maxLength={20}
                value={draft.projects?.[selectedProject.id]?.year ?? ""}
                onChange={(e) =>
                  updateProjectField(selectedProject.id, "year", e.target.value)
                }
                placeholder={selectedProject.year}
                className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Client / Context (EN)
              </label>
              <input
                type="text"
                maxLength={160}
                value={
                  draft.projects?.[selectedProject.id]?.clientOrContext ?? ""
                }
                onChange={(e) =>
                  updateProjectField(
                    selectedProject.id,
                    "clientOrContext",
                    e.target.value,
                  )
                }
                placeholder={selectedProject.clientOrContext}
                className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">
                Client / Context (AM)
              </label>
              <input
                type="text"
                maxLength={160}
                value={
                  draft.projects?.[selectedProject.id]?.amClientOrContext ?? ""
                }
                onChange={(e) =>
                  updateProjectField(
                    selectedProject.id,
                    "amClientOrContext",
                    e.target.value,
                  )
                }
                placeholder={selectedProject.amClientOrContext}
                className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Summary (EN)
              </label>
              <textarea
                rows={3}
                maxLength={600}
                value={draft.projects?.[selectedProject.id]?.summary ?? ""}
                onChange={(e) =>
                  updateProjectField(
                    selectedProject.id,
                    "summary",
                    e.target.value,
                  )
                }
                placeholder={selectedProject.summary}
                className={`w-full resize-none rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">
                Summary (AM)
              </label>
              <textarea
                rows={3}
                maxLength={600}
                value={draft.projects?.[selectedProject.id]?.amSummary ?? ""}
                onChange={(e) =>
                  updateProjectField(
                    selectedProject.id,
                    "amSummary",
                    e.target.value,
                  )
                }
                placeholder={selectedProject.amSummary}
                className={`w-full resize-none rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
          </div>
        </div>
      ) : null}

      {activeSection === "founders" ? (
        <div className={`space-y-5 rounded-2xl border p-5 ${cardSurface}`}>
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="font-display text-sm font-bold">
                Founder Role & Focus
              </h3>
              <p className={`text-xs ${mutedText}`}>
                Update displayed role titles and focus areas for any of the
                seven founders.
              </p>
            </div>
            <select
              value={selectedFounder.id}
              onChange={(e) => setSelectedFounderId(e.target.value)}
              aria-label="Select founder to edit"
              className={`rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
            >
              {FOUNDERS.map((founder) => (
                <option key={founder.id} value={founder.id}>
                  {founder.name} — {founder.role}
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Role Title (EN)
              </label>
              <input
                type="text"
                maxLength={140}
                value={draft.founders?.[selectedFounder.id]?.role ?? ""}
                onChange={(e) =>
                  updateFounderField(selectedFounder.id, "role", e.target.value)
                }
                placeholder={selectedFounder.role}
                className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">
                Role Title (AM)
              </label>
              <input
                type="text"
                maxLength={140}
                value={draft.founders?.[selectedFounder.id]?.amRole ?? ""}
                onChange={(e) =>
                  updateFounderField(
                    selectedFounder.id,
                    "amRole",
                    e.target.value,
                  )
                }
                placeholder={selectedFounder.amRole}
                className={`w-full rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-medium">
                Focus Summary (EN)
              </label>
              <textarea
                rows={3}
                maxLength={500}
                value={draft.founders?.[selectedFounder.id]?.focus ?? ""}
                onChange={(e) =>
                  updateFounderField(
                    selectedFounder.id,
                    "focus",
                    e.target.value,
                  )
                }
                placeholder={selectedFounder.focus}
                className={`w-full resize-none rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium">
                Focus Summary (AM)
              </label>
              <textarea
                rows={3}
                maxLength={500}
                value={draft.founders?.[selectedFounder.id]?.amFocus ?? ""}
                onChange={(e) =>
                  updateFounderField(
                    selectedFounder.id,
                    "amFocus",
                    e.target.value,
                  )
                }
                placeholder={selectedFounder.amFocus}
                className={`w-full resize-none rounded-lg border px-3 py-2 text-xs outline-none focus:border-[#6965FF] ${inputSurface}`}
              />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}
