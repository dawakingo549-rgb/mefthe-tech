"use client";

import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Eye,
  EyeOff,
  FileText,
  ImageIcon,
  Inbox,
  Loader2,
  Lock,
  LogOut,
  Moon,
  ShieldCheck,
  Sun,
  X,
} from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useState } from "react";

import { Logo } from "@/components/site/logo";
import { useSitePreferences } from "@/lib/site-preferences";
import {
  IMAGE_SLOTS,
  type SiteContentOverrides,
  type SiteOverridesPayload,
} from "@/lib/site-overrides";
import { broadcastSiteOverridesUpdate } from "@/lib/use-site-overrides";

import type {
  AdminBanner,
  AdminInquiryItem,
  AdminSessionStatus,
  AdminTab,
} from "./admin-types";
import { ContentEditorTab } from "./content-editor-tab";
import { ImageManagerTab } from "./image-manager-tab";
import { InquiriesTab } from "./inquiries-tab";
import { DocumentsTab } from "./documents-tab";

function countContentOverrides(content: SiteContentOverrides): number {
  let count = 0;
  for (const locale of ["en", "am"] as const) {
    if (content.hero?.[locale]) {
      count += Object.keys(content.hero[locale] ?? {}).length;
    }
    if (content.company?.[locale]) {
      count += Object.keys(content.company[locale] ?? {}).length;
    }
  }
  if (content.contact) {
    count += Object.keys(content.contact).length;
  }
  if (content.projects) {
    for (const proj of Object.values(content.projects)) {
      count += Object.keys(proj).length;
    }
  }
  if (content.founders) {
    for (const founder of Object.values(content.founders)) {
      count += Object.keys(founder).length;
    }
  }
  return count;
}

export function AdminDashboard() {
  const { theme, toggleTheme } = useSitePreferences("en", "dark");
  const isDark = theme === "dark";

  const [session, setSession] = useState<AdminSessionStatus>({
    loading: true,
    configured: true,
    authenticated: false,
  });
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loginBusy, setLoginBusy] = useState(false);
  const [loginError, setLoginError] = useState("");

  const [activeTab, setActiveTab] = useState<AdminTab>("images");
  const [banner, setBanner] = useState<AdminBanner | null>(null);

  const [overrides, setOverrides] = useState<SiteOverridesPayload>({
    images: {},
    content: {},
  });
  const [inquiries, setInquiries] = useState<AdminInquiryItem[]>([]);
  const [inquiryCounts, setInquiryCounts] = useState<Record<string, number>>({});
  const [inquiriesLoading, setInquiriesLoading] = useState(false);

  const notify = useCallback((type: "success" | "error", text: string) => {
    setBanner({ type, text });
  }, []);

  const handleUnauthorized = useCallback(() => {
    setSession((prev) => ({
      ...prev,
      loading: false,
      authenticated: false,
      expiresAt: undefined,
    }));
    setLoginError("Your admin session expired. Please log in again.");
  }, []);

  const loadWorkspaceData = useCallback(async () => {
    setInquiriesLoading(true);
    try {
      const [overridesRes, inquiriesRes] = await Promise.all([
        fetch("/api/site-overrides", { cache: "no-store" }),
        fetch("/api/admin/inquiries", { cache: "no-store" }),
      ]);

      if (inquiriesRes.status === 401 || inquiriesRes.status === 503) {
        handleUnauthorized();
        return;
      }

      if (overridesRes.ok) {
        const nextOverrides =
          (await overridesRes.json()) as Partial<SiteOverridesPayload>;
        setOverrides({
          images: nextOverrides.images ?? {},
          content: nextOverrides.content ?? {},
        });
      }

      if (inquiriesRes.ok) {
        const nextInquiries = (await inquiriesRes.json()) as {
          inquiries?: AdminInquiryItem[];
          counts?: Record<string, number>;
        };
        setInquiries(nextInquiries.inquiries ?? []);
        setInquiryCounts(nextInquiries.counts ?? {});
      }
    } catch {
      notify("error", "Could not refresh workspace data from the server.");
    } finally {
      setInquiriesLoading(false);
    }
  }, [handleUnauthorized, notify]);

  const refreshInquiries = useCallback(async () => {
    setInquiriesLoading(true);
    try {
      const res = await fetch("/api/admin/inquiries", { cache: "no-store" });
      if (res.status === 401 || res.status === 503) {
        handleUnauthorized();
        return;
      }
      if (!res.ok) throw new Error("Failed to load inquiries.");
      const data = (await res.json()) as {
        inquiries?: AdminInquiryItem[];
        counts?: Record<string, number>;
      };
      setInquiries(data.inquiries ?? []);
      setInquiryCounts(data.counts ?? {});
    } catch {
      notify("error", "Could not refresh inquiries.");
    } finally {
      setInquiriesLoading(false);
    }
  }, [handleUnauthorized, notify]);

  useEffect(() => {
    let active = true;

    async function checkSession() {
      try {
        const res = await fetch("/api/admin/session", { cache: "no-store" });
        const data = (await res.json()) as {
          authenticated?: boolean;
          configured?: boolean;
          expiresAt?: number;
        };
        if (!active) return;

        const isAuthenticated = Boolean(data.authenticated);
        setSession({
          loading: false,
          configured: data.configured !== false,
          authenticated: isAuthenticated,
          expiresAt: data.expiresAt,
        });

        if (isAuthenticated) {
          void loadWorkspaceData();
        }
      } catch {
        if (!active) return;
        setSession({
          loading: false,
          configured: true,
          authenticated: false,
        });
      }
    }

    void checkSession();
    return () => {
      active = false;
    };
  }, [loadWorkspaceData]);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!password.trim()) {
      setLoginError("Please enter the admin password.");
      return;
    }

    setLoginBusy(true);
    setLoginError("");

    try {
      const res = await fetch("/api/admin/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ password }),
      });

      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        expiresAt?: number;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setLoginError(data.error || "Login failed.");
        if (res.status === 503) {
          setSession((prev) => ({ ...prev, configured: false }));
        }
        return;
      }

      setPassword("");
      setSession({
        loading: false,
        configured: true,
        authenticated: true,
        expiresAt: data.expiresAt,
      });
      await loadWorkspaceData();
    } catch {
      setLoginError("Unable to reach the authentication endpoint.");
    } finally {
      setLoginBusy(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } catch {
      // Clear local session regardless
    }
    setSession((prev) => ({
      ...prev,
      authenticated: false,
      expiresAt: undefined,
    }));
    setBanner(null);
  };

  const customImageCount = Object.keys(overrides.images).length;
  const contentOverrideCount = useMemo(
    () => countContentOverrides(overrides.content),
    [overrides.content],
  );
  const openInquiriesCount =
    (inquiryCounts.received ?? 0) + (inquiryCounts.in_review ?? 0);

  const pageShell = isDark
    ? "bg-[#090B10] text-[#F4F6FA]"
    : "bg-[#F8FAFC] text-slate-900";
  const cardSurface = isDark
    ? "border-[#293142] bg-[#121722] text-[#F4F6FA]"
    : "border-slate-200 bg-white text-slate-900";
  const inputSurface = isDark
    ? "border-[#293142] bg-[#090B10] text-[#F4F6FA]"
    : "border-slate-200 bg-slate-50 text-slate-900";
  const mutedText = isDark ? "text-[#A5ADBA]" : "text-slate-600";
  const borderClass = isDark ? "border-[#293142]" : "border-slate-200";

  return (
    <div className={`min-h-screen font-body ${pageShell}`}>
      {/* Admin Header */}
      <header
        className={`sticky top-0 z-30 border-b backdrop-blur-md ${
          isDark
            ? "border-[#293142] bg-[#090B10]/90"
            : "border-slate-200 bg-white/90"
        }`}
      >
        <div className="mx-auto flex h-14 max-w-[1180px] items-center justify-between gap-3 px-4 md:px-7 lg:px-12">
          <div className="flex items-center gap-3 min-w-0">
            <Link href="/" aria-label="Return to Mefthe Tech homepage">
              <Logo size="sm" lightText={isDark} label="Mefthe Tech" />
            </Link>
            <span className="font-code hidden rounded-md border border-[#6965FF]/35 bg-[#6965FF]/15 px-2 py-0.5 text-[10px] font-semibold tracking-wider text-[#8C89FF] uppercase sm:inline-flex">
              Admin Update Studio
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <Link
              href="/"
              className={`inline-flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors hover:border-[#6965FF]/60 ${borderClass} ${mutedText}`}
            >
              <span>Live Site</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle Light / Dark theme"
              title="Toggle Light / Dark theme"
              className={`rounded-lg border p-1.5 transition-colors hover:border-[#6965FF]/60 ${borderClass} ${mutedText}`}
            >
              {isDark ? (
                <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              ) : (
                <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              )}
            </button>

            {session.authenticated ? (
              <button
                type="button"
                onClick={() => void handleLogout()}
                className={`inline-flex items-center gap-1.5 rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors hover:border-red-500/50 hover:text-red-400 ${borderClass} ${mutedText}`}
              >
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
                <span className="hidden sm:inline">Log out</span>
              </button>
            ) : null}
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-[1180px] px-4 py-8 pb-16 md:px-7 lg:px-12">
        {session.loading ? (
          <div className="flex min-h-[60vh] items-center justify-center">
            <div className="flex items-center gap-2.5 text-xs text-[#A5ADBA]">
              <Loader2 className="h-4 w-4 animate-spin text-[#6965FF]" />
              Verifying admin session...
            </div>
          </div>
        ) : !session.authenticated ? (
          <div className="flex min-h-[68vh] items-center justify-center">
            <div
              className={`w-full max-w-md space-y-5 rounded-2xl border p-6 sm:p-7 shadow-2xl ${cardSurface}`}
            >
              <div className="space-y-2">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#6965FF]/35 bg-[#6965FF]/15 text-[#6965FF]">
                  <Lock className="h-5 w-5" aria-hidden="true" />
                </div>
                <h1 className="font-display text-xl font-bold tracking-tight">
                  Mefthe Tech Admin Update
                </h1>
                <p className={`text-xs leading-relaxed ${mutedText}`}>
                  Sign in with your administrator password to manage website
                  images, update live copy and project statuses, and review
                  client inquiries.
                </p>
              </div>

              {!session.configured ? (
                <div className="space-y-2 rounded-xl border border-amber-500/35 bg-amber-500/10 p-4 text-xs text-amber-300">
                  <div className="flex items-center gap-2 font-semibold">
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                    Admin password not configured
                  </div>
                  <p className="leading-relaxed text-amber-200/90">
                    Set <code className="font-code">ADMIN_PASSWORD</code> in{" "}
                    <code className="font-code">.env.local</code> at the project
                    root and restart the Next.js server to enable admin login.
                  </p>
                </div>
              ) : null}

              <form onSubmit={(e) => void handleLogin(e)} className="space-y-4">
                <div>
                  <label
                    htmlFor="admin-password"
                    className="mb-1.5 block text-xs font-medium"
                  >
                    Administrator Password
                  </label>
                  <div className="relative">
                    <input
                      id="admin-password"
                      type={showPassword ? "text" : "password"}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter admin password"
                      autoComplete="current-password"
                      autoFocus
                      disabled={!session.configured || loginBusy}
                      className={`w-full rounded-lg border py-2.5 pr-10 pl-3 text-xs outline-none transition-colors focus:border-[#6965FF] disabled:opacity-50 ${inputSurface}`}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={
                        showPassword ? "Hide password" : "Show password"
                      }
                      className={`absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 ${mutedText}`}
                    >
                      {showPassword ? (
                        <EyeOff className="h-4 w-4" />
                      ) : (
                        <Eye className="h-4 w-4" />
                      )}
                    </button>
                  </div>
                </div>

                {loginError ? (
                  <div
                    role="alert"
                    className="rounded-lg border border-red-500/35 bg-red-500/10 px-3 py-2 text-xs text-red-400"
                  >
                    {loginError}
                  </div>
                ) : null}

                <button
                  type="submit"
                  disabled={!session.configured || loginBusy}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#6965FF] py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#5752F5] disabled:opacity-55"
                >
                  {loginBusy ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Authenticating...
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="h-4 w-4" />
                      Sign in to Admin Studio
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        ) : (
          <div className="space-y-6">
            {/* Workspace Heading */}
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <span className="font-code block text-[11px] tracking-wider text-[#28C5D9] uppercase">
                  Protected Control Center
                </span>
                <h1 className="font-display mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
                  Admin Update Dashboard
                </h1>
              </div>
              {session.expiresAt ? (
                <span className={`font-code text-[11px] ${mutedText}`}>
                  Session valid until{" "}
                  {new Date(session.expiresAt).toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              ) : null}
            </div>

            {/* Summary KPI Cards */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <button
                type="button"
                onClick={() => setActiveTab("images")}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-colors hover:border-[#6965FF]/60 ${cardSurface}`}
              >
                <div>
                  <span className={`font-code text-[11px] ${mutedText}`}>
                    Active Custom Images
                  </span>
                  <div className="font-display mt-1 text-2xl font-bold">
                    {customImageCount}{" "}
                    <span className={`text-xs font-normal ${mutedText}`}>
                      / {IMAGE_SLOTS.length} slots
                    </span>
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#6965FF]/15 text-[#6965FF]">
                  <ImageIcon className="h-5 w-5" aria-hidden="true" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("content")}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-colors hover:border-[#3987FF]/60 ${cardSurface}`}
              >
                <div>
                  <span className={`font-code text-[11px] ${mutedText}`}>
                    Live Content Overrides
                  </span>
                  <div className="font-display mt-1 text-2xl font-bold">
                    {contentOverrideCount}{" "}
                    <span className={`text-xs font-normal ${mutedText}`}>
                      fields customized
                    </span>
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3987FF]/15 text-[#3987FF]">
                  <FileText className="h-5 w-5" aria-hidden="true" />
                </div>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab("inquiries")}
                className={`flex items-center justify-between rounded-2xl border p-4 text-left transition-colors hover:border-[#28C5D9]/60 ${cardSurface}`}
              >
                <div>
                  <span className={`font-code text-[11px] ${mutedText}`}>
                    Client Inquiries
                  </span>
                  <div className="font-display mt-1 text-2xl font-bold">
                    {inquiries.length}{" "}
                    <span className="text-xs font-normal text-[#28C5D9]">
                      ({openInquiriesCount} open)
                    </span>
                  </div>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#28C5D9]/15 text-[#28C5D9]">
                  <Inbox className="h-5 w-5" aria-hidden="true" />
                </div>
              </button>
            </div>

            {/* Feedback Banner */}
            {banner ? (
              <div
                role="status"
                className={`flex items-center justify-between gap-3 rounded-xl border px-4 py-3 text-xs ${
                  banner.type === "success"
                    ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                    : "border-red-500/35 bg-red-500/10 text-red-400"
                }`}
              >
                <div className="flex items-center gap-2">
                  {banner.type === "success" ? (
                    <CheckCircle2 className="h-4 w-4 shrink-0" />
                  ) : (
                    <AlertTriangle className="h-4 w-4 shrink-0" />
                  )}
                  <span>{banner.text}</span>
                </div>
                <button
                  type="button"
                  onClick={() => setBanner(null)}
                  aria-label="Dismiss message"
                  className="rounded p-1 opacity-75 hover:opacity-100"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              </div>
            ) : null}

            {/* Tab Navigation */}
            <div
              className={`flex flex-wrap gap-2 border-b pb-3 ${borderClass}`}
              role="tablist"
              aria-label="Admin sections"
            >
              {(
                [
                  { id: "images", label: "Image Manager", icon: ImageIcon },
                  {
                    id: "content",
                    label: "Site Content & Projects",
                    icon: FileText,
                  },
                  {
                    id: "inquiries",
                    label: `Inquiries (${inquiries.length})`,
                    icon: Inbox,
                  },
                  {
                    id: "documents",
                    label: "Documents",
                    icon: FileText,
                },
                ] as const
              ).map((tab) => {
                const Icon = tab.icon;
                const active = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveTab(tab.id)}
                    className={`inline-flex items-center gap-2 rounded-lg border px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "border-[#6965FF] bg-[#6965FF] text-white"
                        : `${cardSurface} ${mutedText} hover:border-[#6965FF]/50`
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Tab Content */}
            {activeTab === "images" ? (
              <ImageManagerTab
                images={overrides.images}
                isDark={isDark}
                onImageUpdated={(slot, url) => {
                  const next: SiteOverridesPayload = {
                    ...overrides,
                    images: { ...overrides.images, [slot]: url },
                  };
                  setOverrides(next);
                  broadcastSiteOverridesUpdate(next);
                }}
                onImageReset={(slot) => {
                  const nextImages = { ...overrides.images };
                  delete nextImages[slot];
                  const next: SiteOverridesPayload = {
                    ...overrides,
                    images: nextImages,
                  };
                  setOverrides(next);
                  broadcastSiteOverridesUpdate(next);
                }}
                onAllImagesReset={() => {
                  const next: SiteOverridesPayload = {
                    ...overrides,
                    images: {},
                  };
                  setOverrides(next);
                  broadcastSiteOverridesUpdate(next);
                }}
                onUnauthorized={handleUnauthorized}
                onNotify={notify}
              />
            ) : null}

            {activeTab === "content" ? (
              <ContentEditorTab
                key={JSON.stringify(overrides.content)}
                content={overrides.content}
                isDark={isDark}
                onContentSaved={(nextContent) => {
                  const next: SiteOverridesPayload = {
                    ...overrides,
                    content: nextContent,
                  };
                  setOverrides(next);
                  broadcastSiteOverridesUpdate(next);
                }}
                onUnauthorized={handleUnauthorized}
                onNotify={notify}
              />
            ) : null}

            {activeTab === "inquiries" ? (
              <InquiriesTab
                inquiries={inquiries}
                counts={inquiryCounts}
                loading={inquiriesLoading}
                isDark={isDark}
                onRefresh={refreshInquiries}
                onInquiryUpdated={(updated) => {
                  setInquiries((prev) => {
                    const next = prev.map((item) =>
                      item.id === updated.id ? updated : item,
                    );
                    const nextCounts: Record<string, number> = {
                      all: next.length,
                    };
                    for (const item of next) {
                      nextCounts[item.status] =
                        (nextCounts[item.status] ?? 0) + 1;
                    }
                    setInquiryCounts(nextCounts);
                    return next;
                  });
                }}
                onInquiryDeleted={(id) => {
                  setInquiries((prev) => {
                    const next = prev.filter((item) => item.id !== id);
                    const nextCounts: Record<string, number> = {
                      all: next.length,
                    };
                    for (const item of next) {
                      nextCounts[item.status] =
                        (nextCounts[item.status] ?? 0) + 1;
                    }
                    setInquiryCounts(nextCounts);
                    return next;
                  });
                }}
                onUnauthorized={handleUnauthorized}
                onNotify={notify}
              />
            ) : null}
          </div>
        )}
      </main>
    </div>
  );
}
