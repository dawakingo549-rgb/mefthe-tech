import { useEffect, useState } from 'react';
import {
  Laptop,
  Tablet,
  Smartphone,
  Columns3,
  Sun,
  Moon,
  Globe,
  PanelRight,
  RotateCw,
  Maximize2,
  Minimize2,
} from 'lucide-react';
import {
  DeviceMode,
  SITEMAP_PAGES,
  SiteLanguage,
  SitePageId,
  SiteTheme,
} from './data/meftheContent';
import { MeftheLogo } from './components/MeftheLogo';
import { DeviceStage } from './components/DeviceStage';
import { UiUxSpecsDrawer } from './components/UiUxSpecsDrawer';
import { applyImageOverrides, fetchImageOverrides } from './utils/siteImages';

export default function App() {
  const [deviceMode, setDeviceMode] = useState<DeviceMode>('laptop');
  const [tabletLandscape, setTabletLandscape] = useState(false);
  const [siteTheme, setSiteTheme] = useState<SiteTheme>('dark');
  const [siteLang, setSiteLang] = useState<SiteLanguage>('en');
  const [activePage, setActivePage] = useState<SitePageId>('home');
  const [specsOpen, setSpecsOpen] = useState(true);
  const [fullscreen, setFullscreen] = useState(false);
  const [scrollTargetSection, setScrollTargetSection] = useState<string | null>(null);
    const [imagesVersion, setImagesVersion] = useState(0);

  // Load the pictures saved from /admin, then re-render the site with them
  useEffect(() => {
    fetchImageOverrides().then((map) => {
      applyImageOverrides(map);
      setImagesVersion((v) => v + 1);
    });
  }, []);

  const handleNavigate = (page: SitePageId) => {
    setActivePage(page);
    setScrollTargetSection(null);
  };

  return (
    <div className="h-screen w-screen flex flex-col overflow-hidden bg-[#090B10] text-[#F4F6FA] select-none font-body">
      {/* Studio Control Bar */}
      <header className="h-12 shrink-0 flex items-center justify-between gap-4 px-4 border-b border-[#293142] bg-[#090B10] z-30">
        {/* Left: Brand & Page Switcher */}
        <div className="flex items-center gap-3 min-w-0">
          <MeftheLogo size="sm" lightText label="Mefthe Tech" />
          <span className="text-[#293142] hidden sm:inline" aria-hidden="true">/</span>
          <select
            value={activePage}
            onChange={(e) => handleNavigate(e.target.value as SitePageId)}
            aria-label="Select website page"
            className="hidden sm:block px-2.5 py-1 text-xs font-medium rounded-md bg-[#121722] border border-[#293142] text-[#F4F6FA] outline-none focus:border-[#6965FF]"
          >
            {SITEMAP_PAGES.map((pg) => (
              <option key={pg.id} value={pg.id}>
                {siteLang === 'en' ? pg.label : pg.amLabel}
              </option>
            ))}
          </select>
        </div>

        {/* Center: Device Viewport Switcher */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center gap-1 p-1 rounded-lg bg-[#121722] border border-[#293142]">
            {(
              [
                { id: 'laptop', label: 'Laptop', icon: Laptop },
                { id: 'tablet', label: 'Tablet', icon: Tablet },
                { id: 'smartphone', label: 'Phone', icon: Smartphone },
                { id: 'all', label: 'All 3', icon: Columns3 },
              ] as { id: DeviceMode; label: string; icon: typeof Laptop }[]
            ).map((item) => {
              const Icon = item.icon;
              const active = deviceMode === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDeviceMode(item.id)}
                  className={`flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#6965FF] text-white'
                      : 'text-[#A5ADBA] hover:text-[#F4F6FA] hover:bg-[#161C28]'
                  }`}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{item.label}</span>
                </button>
              );
            })}
          </div>

          {deviceMode === 'tablet' && (
            <button
              type="button"
              onClick={() => setTabletLandscape((v) => !v)}
              title="Rotate tablet orientation"
              className="p-1.5 rounded-md bg-[#121722] border border-[#293142] text-[#A5ADBA] hover:text-[#F4F6FA] hover:bg-[#161C28] transition-colors"
            >
              <RotateCw className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Right: Language, Website Theme, Specs & Fullscreen */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setSiteLang((l) => (l === 'en' ? 'am' : 'en'))}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md bg-[#121722] border border-[#293142] text-[#F4F6FA] hover:border-[#6965FF]/60 transition-colors whitespace-nowrap"
            title="Switch website language (English / Amharic)"
          >
            <Globe className="w-3.5 h-3.5 text-[#3987FF]" />
            <span>{siteLang === 'en' ? 'EN' : 'አማ'}</span>
          </button>

          <button
            type="button"
            onClick={() => setSiteTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md bg-[#121722] border border-[#293142] text-[#F4F6FA] hover:border-[#6965FF]/60 transition-colors whitespace-nowrap"
            title="Switch website Light / Dark theme"
          >
            {siteTheme === 'light' ? (
              <>
                <Sun className="w-3.5 h-3.5 text-amber-400" />
                <span className="hidden lg:inline">Light</span>
              </>
            ) : (
              <>
                <Moon className="w-3.5 h-3.5 text-[#6965FF]" />
                <span className="hidden lg:inline">Dark</span>
              </>
            )}
          </button>

          {!fullscreen && (
            <button
              type="button"
              onClick={() => setSpecsOpen((v) => !v)}
              className={`hidden sm:flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md border transition-colors whitespace-nowrap ${
                specsOpen
                  ? 'bg-[#6965FF]/15 border-[#6965FF]/50 text-[#F4F6FA]'
                  : 'bg-[#121722] border-[#293142] text-[#A5ADBA] hover:text-[#F4F6FA]'
              }`}
            >
              <PanelRight className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Design Specs</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setFullscreen((v) => !v)}
            title={fullscreen ? 'Exit presentation focus' : 'Presentation focus'}
            className="p-1.5 rounded-md bg-[#121722] border border-[#293142] text-[#A5ADBA] hover:text-[#F4F6FA] hover:bg-[#161C28] transition-colors"
          >
            {fullscreen ? (
              <Minimize2 className="w-3.5 h-3.5" />
            ) : (
              <Maximize2 className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </header>

      {/* Main Stage + Design System Specs Drawer */}
      <div className="flex-1 flex min-h-0 overflow-hidden relative">
        <div
          className="flex-1 flex min-w-0 h-full"
          style={{
            backgroundColor: '#0C0F17',
            backgroundImage:
              'radial-gradient(circle, rgba(165, 173, 186, 0.12) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        >
          <DeviceStage
            key={imagesversion}
            deviceMode={deviceMode}
            tabletLandscape={tabletLandscape}
            siteTheme={siteTheme}
            siteLang={siteLang}
            activePage={activePage}
            scrollTargetSection={scrollTargetSection}
            onNavigate={handleNavigate}
            onToggleTheme={() => setSiteTheme((t) => (t === 'light' ? 'dark' : 'light'))}
            onToggleLang={() => setSiteLang((l) => (l === 'en' ? 'am' : 'en'))}
          />
        </div>

        {!fullscreen && (
          <UiUxSpecsDrawer
            isOpen={specsOpen}
            onClose={() => setSpecsOpen(false)}
            activePage={activePage}
            lang={siteLang}
            onSelectPage={handleNavigate}
            onScrollToSection={(secId) => setScrollTargetSection(secId)}
          />
        )}
      </div>
    </div>
  );
}
