import React, { useCallback, useEffect, useState } from 'react';
import { ImagePlus, LogOut, RotateCcw } from 'lucide-react';
import { IMAGE_SLOTS, fetchImageOverrides, resizeToDataUrl } from '../utils/siteImages';

const TOKEN_KEY = 'mefthe_admin_token';

export default function AdminPage() {
  const [token, setToken] = useState<string | null>(() => sessionStorage.getItem(TOKEN_KEY));
  const [password, setPassword] = useState('');
  const [loginError, setLoginError] = useState('');
  const [images, setImages] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<string | null>(null);
  const [message, setMessage] = useState<{ slot: string; text: string; ok: boolean } | null>(null);

  const logout = useCallback(() => {
    sessionStorage.removeItem(TOKEN_KEY);
    setToken(null);
  }, []);

  const load = useCallback(async () => setImages(await fetchImageOverrides()), []);
  useEffect(() => {
    if (token) load();
  }, [token, load]);

  const login = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError('');
    try {
      const res = await fetch('/api/admin/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password }),
      });
      const data = await res.json();
      if (!res.ok || !data.token) return setLoginError(data.error || 'Login failed.');
      sessionStorage.setItem(TOKEN_KEY, data.token);
      setToken(data.token);
      setPassword('');
    } catch {
      setLoginError('Could not reach the server.');
    }
  };

  const call = async (slot: string, init: RequestInit) => {
    const res = await fetch(`/api/admin/images/${slot}`, {
      ...init,
      headers: { 'Content-Type': 'application/json', Authorization: `Bearer ${token}` },
    });
    if (res.status === 401) logout();
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(data.error || 'Request failed.');
    return data;
  };

  const upload = async (slot: string, file: File | undefined) => {
    if (!file) return;
    setBusy(slot);
    setMessage(null);
    try {
      const dataUrl = await resizeToDataUrl(file);
      const data = await call(slot, { method: 'PUT', body: JSON.stringify({ dataUrl }) });
      setImages((prev) => ({ ...prev, [slot]: data.url }));
      setMessage({ slot, text: 'Saved. The website now shows this image.', ok: true });
    } catch (err) {
      setMessage({ slot, text: err instanceof Error ? err.message : 'Upload failed.', ok: false });
    } finally {
      setBusy(null);
    }
  };

  const reset = async (slot: string) => {
    setBusy(slot);
    setMessage(null);
    try {
      await call(slot, { method: 'DELETE' });
      setImages((prev) => {
        const next = { ...prev };
        delete next[slot];
        return next;
      });
      setMessage({ slot, text: 'Restored the default image.', ok: true });
    } catch (err) {
      setMessage({ slot, text: err instanceof Error ? err.message : 'Reset failed.', ok: false });
    } finally {
      setBusy(null);
    }
  };

  if (!token) {
    return (
      <div className="min-h-screen bg-[#090B10] text-[#F4F6FA] flex items-center justify-center p-6">
        <form onSubmit={login} className="w-full max-w-sm rounded-2xl border border-[#293142] bg-[#121722] p-6 space-y-4">
          <h1 className="text-xl font-bold">Mefthe Tech Admin</h1>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Admin password"
            autoFocus
            className="w-full rounded-lg bg-[#090B10] border border-[#293142] px-3 py-2 outline-none focus:border-[#6965FF]"
          />
          {loginError && <p className="text-sm text-red-400">{loginError}</p>}
          <button className="w-full rounded-lg bg-[#6965FF] py-2 font-semibold hover:opacity-90">Log in</button>
        </form>
      </div>
    );
  }

  const groups = ['Founders', 'Featured projects', 'Team'] as const;

  return (
    <div className="min-h-screen bg-[#090B10] text-[#F4F6FA] p-6">
      <div className="mx-auto max-w-6xl">
        <header className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-2xl font-bold">Image manager</h1>
            <p className="text-sm text-white/55">Changes go live on the website immediately.</p>
          </div>
          <button onClick={logout} className="inline-flex items-center gap-2 text-sm text-white/70 hover:text-white">
            <LogOut className="h-4 w-4" /> Log out
          </button>
        </header>

        {groups.map((group) => (
          <section key={group} className="mb-10">
            <h2 className="text-lg font-semibold mb-4">{group}</h2>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {IMAGE_SLOTS.filter((s) => s.group === group).map((slot) => {
                const custom = images[slot.id];
                return (
                  <div key={slot.id} className="rounded-2xl border border-[#293142] bg-[#121722] p-4">
                    <div className="aspect-video w-full overflow-hidden rounded-lg bg-[#090B10] mb-3">
                      <img
                        src={custom || slot.fallback}
                        alt={slot.label}
                        className="h-full w-full object-cover"
                        onError={(e) => ((e.currentTarget as HTMLImageElement).style.opacity = '0.15')}
                      />
                    </div>
                    <p className="font-semibold text-sm">{slot.label}</p>
                    <p className="text-xs text-white/50 mb-3">
                      {custom ? 'Custom image' : 'Default image'} · {slot.hint}
                    </p>
                    <div className="flex items-center gap-2">
                      <label className="inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#6965FF] px-3 py-2 text-sm font-semibold hover:opacity-90">
                        <ImagePlus className="h-4 w-4" />
                        {busy === slot.id ? 'Uploading…' : 'Change'}
                        <input
                          type="file"
                          accept="image/jpeg,image/png,image/webp"
                          className="hidden"
                          disabled={busy === slot.id}
                          onChange={(e) => {
                            upload(slot.id, e.target.files?.[0]);
                            e.target.value = '';
                          }}
                        />
                      </label>
                      {custom && (
                        <button
                          onClick={() => reset(slot.id)}
                          disabled={busy === slot.id}
                          className="inline-flex items-center gap-1.5 rounded-lg border border-[#293142] px-3 py-2 text-sm text-white/75 hover:text-white"
                        >
                          <RotateCcw className="h-4 w-4" /> Reset
                        </button>
                      )}
                    </div>
                    {message?.slot === slot.id && (
                      <p className={`mt-2 text-xs ${message.ok ? 'text-emerald-400' : 'text-red-400'}`}>{message.text}</p>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
} 
