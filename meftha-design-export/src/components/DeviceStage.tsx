import React, { useEffect, useRef, useState } from 'react';
import { Wifi, Battery, Signal } from 'lucide-react';
import {
  DeviceMode,
  SiteLanguage,
  SitePageId,
  SiteTheme,
} from '../data/meftheContent';
import { MeftheSite } from './MeftheSite';

interface DeviceStageProps {
  deviceMode: DeviceMode;
  tabletLandscape: boolean;
  siteTheme: SiteTheme;
  siteLang: SiteLanguage;
  activePage: SitePageId;
  scrollTargetSection: string | null;
  onNavigate: (page: SitePageId) => void;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

export const DeviceStage: React.FC<DeviceStageProps> = ({
  deviceMode,
  tabletLandscape,
  siteTheme,
  siteLang,
  activePage,
  scrollTargetSection,
  onNavigate,
  onToggleTheme,
  onToggleLang,
}) => {
  const stageRef = useRef<HTMLDivElement>(null);
  const [stageSize, setStageSize] = useState({ w: 1100, h: 720 });

  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;
    const obs = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setStageSize({
          w: entry.contentRect.width,
          h: entry.contentRect.height,
        });
      }
    });
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const renderLaptopFrame = (w: number, h: number, scale: number) => (
    <div
      style={{
        width: w * scale,
        height: (h + 44) * scale,
      }}
      className="relative shrink-0 flex flex-col items-center"
    >
      <div
        style={{
          width: w,
          height: h + 44,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="flex flex-col items-center"
      >
        {/* Screen Lid */}
        <div
          style={{ width: w, height: h }}
          className="relative rounded-t-2xl bg-zinc-900 p-3 pb-2.5 border-2 border-zinc-700/80 shadow-2xl flex flex-col"
        >
          {/* Webcam Notch */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-28 h-3.5 bg-zinc-900 rounded-b-lg z-40 flex items-center justify-center">
            <span className="w-1.5 h-1.5 rounded-full bg-zinc-700" />
          </div>

          {/* Browser Chrome + Live Site */}
          <div className="w-full h-full rounded-lg overflow-hidden flex flex-col bg-white dark:bg-slate-950">
            <div className="h-7 shrink-0 bg-zinc-800 border-b border-zinc-700 px-3 flex items-center justify-between text-[11px] text-zinc-400">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
              </div>
              <div className="px-4 py-0.5 rounded bg-zinc-900 text-zinc-300 font-code text-[10px]">
                mefthetech.com/{activePage === 'home' ? '' : activePage}
              </div>
              <span className="font-code text-[10px] text-zinc-500">1366px</span>
            </div>

            <div className="flex-1 min-h-0">
              <MeftheSite
                device="laptop"
                theme={siteTheme}
                lang={siteLang}
                activePage={activePage}
                scrollTargetSection={scrollTargetSection}
                onNavigate={onNavigate}
                onToggleTheme={onToggleTheme}
                onToggleLang={onToggleLang}
              />
            </div>
          </div>
        </div>

        {/* Laptop Aluminum Base Lip */}
        <div
          style={{ width: w + 80 }}
          className="h-5 rounded-b-xl bg-gradient-to-b from-zinc-600 via-zinc-700 to-zinc-800 border-t border-zinc-500/40 shadow-xl flex justify-center"
        >
          <div className="w-28 h-1.5 rounded-b-md bg-zinc-800" />
        </div>
      </div>
    </div>
  );

  const renderTabletFrame = (w: number, h: number, scale: number) => (
    <div
      style={{
        width: (w + 28) * scale,
        height: (h + 28) * scale,
      }}
      className="relative shrink-0"
    >
      <div
        style={{
          width: w + 28,
          height: h + 28,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="rounded-[28px] bg-zinc-900 p-3.5 border-2 border-zinc-700/80 shadow-2xl flex flex-col"
      >
        <div className="w-full h-full rounded-[16px] overflow-hidden flex flex-col bg-white dark:bg-slate-950">
          {/* Tablet OS Status Bar */}
          <div className="h-6 shrink-0 bg-[#081224] text-white px-4 flex items-center justify-between text-[10px] font-code">
            <span>9:41</span>
            <span className="text-slate-400">
              {w} × {h}
            </span>
            <div className="flex items-center gap-1.5">
              <Wifi className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="flex-1 min-h-0">
            <MeftheSite
              device="tablet"
              theme={siteTheme}
              lang={siteLang}
              activePage={activePage}
              scrollTargetSection={scrollTargetSection}
              onNavigate={onNavigate}
              onToggleTheme={onToggleTheme}
              onToggleLang={onToggleLang}
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderSmartphoneFrame = (w: number, h: number, scale: number) => (
    <div
      style={{
        width: (w + 24) * scale,
        height: (h + 24) * scale,
      }}
      className="relative shrink-0"
    >
      <div
        style={{
          width: w + 24,
          height: h + 24,
          transform: `scale(${scale})`,
          transformOrigin: 'top left',
        }}
        className="rounded-[44px] bg-zinc-900 p-3 border-2 border-zinc-700/80 shadow-2xl flex flex-col"
      >
        <div className="relative w-full h-full rounded-[34px] overflow-hidden flex flex-col bg-white dark:bg-slate-950">
          {/* Smartphone Status Bar + Dynamic Island */}
          <div className="h-9 shrink-0 bg-[#081224] text-white px-5 flex items-center justify-between text-[11px] font-code">
            <span>9:41</span>
            <div className="w-24 h-5 rounded-full bg-black border border-zinc-800" />
            <div className="flex items-center gap-1">
              <Signal className="w-3 h-3" />
              <Battery className="w-3.5 h-3.5" />
            </div>
          </div>

          <div className="flex-1 min-h-0">
            <MeftheSite
              device="smartphone"
              theme={siteTheme}
              lang={siteLang}
              activePage={activePage}
              scrollTargetSection={scrollTargetSection}
              onNavigate={onNavigate}
              onToggleTheme={onToggleTheme}
              onToggleLang={onToggleLang}
            />
          </div>
        </div>
      </div>
    </div>
  );

  // Calculate crisp scale factors
  const padX = 64;
  const padY = 56;
  const availW = Math.max(320, stageSize.w - padX);
  const availH = Math.max(320, stageSize.h - padY);

  if (deviceMode === 'laptop') {
    const lw = 1366;
    const lh = 820;
    const scale = Math.min(1, availW / (lw + 80), availH / (lh + 44));
    return (
      <div
        ref={stageRef}
        className="flex-1 h-full flex items-center justify-center overflow-hidden p-6"
      >
        {renderLaptopFrame(lw, lh, scale)}
      </div>
    );
  }

  if (deviceMode === 'tablet') {
    const tw = tabletLandscape ? 1024 : 768;
    const th = tabletLandscape ? 768 : 1024;
    const scale = Math.min(1, availW / (tw + 28), availH / (th + 28));
    return (
      <div
        ref={stageRef}
        className="flex-1 h-full flex items-center justify-center overflow-hidden p-6"
      >
        {renderTabletFrame(tw, th, scale)}
      </div>
    );
  }

  if (deviceMode === 'smartphone') {
    const pw = 390;
    const ph = 844;
    const scale = Math.min(1, availW / (pw + 24), availH / (ph + 24));
    return (
      <div
        ref={stageRef}
        className="flex-1 h-full flex items-center justify-center overflow-hidden p-6"
      >
        {renderSmartphoneFrame(pw, ph, scale)}
      </div>
    );
  }

  // All 3 Devices Side-by-Side Comparison View
  const totalNativeWidth = 1366 + 80 + 768 + 28 + 390 + 24 + 96;
  const maxNativeHeight = 1052;
  const sharedScale = Math.min(0.62, availW / totalNativeWidth, availH / maxNativeHeight);

  return (
    <div
      ref={stageRef}
      className="flex-1 h-full flex items-center justify-center overflow-auto p-6"
    >
      <div className="flex items-end justify-center gap-6">
        <div className="flex flex-col items-center gap-2">
          {renderLaptopFrame(1366, 820, sharedScale)}
          <span className="text-[11px] font-code text-zinc-400">
            Laptop · 1366 × 820
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          {renderTabletFrame(768, 1024, sharedScale)}
          <span className="text-[11px] font-code text-zinc-400">
            Tablet · 768 × 1024
          </span>
        </div>

        <div className="flex flex-col items-center gap-2">
          {renderSmartphoneFrame(390, 844, sharedScale)}
          <span className="text-[11px] font-code text-zinc-400">
            Smartphone · 390 × 844
          </span>
        </div>
      </div>
    </div>
  );
};
