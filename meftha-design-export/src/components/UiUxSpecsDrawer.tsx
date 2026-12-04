import React, { useState } from 'react';
import { Check, Copy, Maximize2, X } from 'lucide-react';
import {
  HOMEPAGE_SECTIONS,
  SITEMAP_PAGES,
  SiteLanguage,
  SitePageId,
} from '../data/meftheContent';

interface UiUxSpecsDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  activePage: SitePageId;
  lang: SiteLanguage;
  onSelectPage: (page: SitePageId) => void;
  onScrollToSection: (sectionId: string) => void;
}

const DESIGN_TOKENS = [
  { name: 'Primary BG', hex: '#090B10' },
  { name: 'Secondary BG', hex: '#121722' },
  { name: 'Card Surface', hex: '#161C28' },
  { name: 'Primary Accent', hex: '#6965FF' },
  { name: 'Electric Highlight', hex: '#3987FF' },
  { name: 'Cyan Rim Accent', hex: '#28C5D9' },
  { name: 'Border Hairline', hex: '#293142' },
  { name: 'Primary Text', hex: '#F4F6FA' },
  { name: 'Secondary Text', hex: '#A5ADBA' },
];

export const UiUxSpecsDrawer: React.FC<UiUxSpecsDrawerProps> = ({
  isOpen,
  onClose,
  activePage,
  lang,
  onSelectPage,
  onScrollToSection,
}) => {
  const [copiedHex, setCopiedHex] = useState<string | null>(null);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  if (!isOpen) return null;

  const copyToken = (hex: string) => {
    navigator.clipboard.writeText(hex);
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1400);
  };

  return (
    <>
      <aside className="w-80 shrink-0 h-full border-l border-[#293142] bg-[#090B10] text-[#F4F6FA] flex flex-col overflow-hidden z-20">
        <div className="h-11 shrink-0 px-4 border-b border-[#293142] flex items-center justify-between">
          <span className="font-display text-xs font-semibold">Design System & Specs</span>
          <button
            type="button"
            onClick={onClose}
            className="p-1 rounded hover:bg-[#161C28] text-[#A5ADBA]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto studio-scroll p-4 space-y-6">
          <div>
            <div className="flex items-center justify-between mb-2">
              <span className="font-code text-[11px] text-[#A5ADBA]">
                Reference Blueprint
              </span>
              <button
                type="button"
                onClick={() => setLightboxOpen(true)}
                className="text-[11px] text-[#6965FF] hover:underline inline-flex items-center gap-1"
              >
                <Maximize2 className="w-3 h-3" />
                Expand
              </button>
            </div>
            <button
              type="button"
              onClick={() => setLightboxOpen(true)}
              className="w-full rounded-lg overflow-hidden border border-[#293142] hover:border-[#6965FF] transition-colors"
            >
              <img
                src="/assets/aistudio/portfoilo_project_7cb65c89.jpg"
                alt="Mefthe Tech UI/UX Reference Mockup"
                className="w-full h-32 object-cover"
              />
            </button>
          </div>

          <div>
            <div className="font-code text-[11px] text-[#A5ADBA] mb-2">
              9-Page Public Sitemap
            </div>
            <div className="space-y-1">
              {SITEMAP_PAGES.map((pg) => (
                <button
                  key={pg.id}
                  type="button"
                  onClick={() => onSelectPage(pg.id)}
                  className={`w-full px-2.5 py-1.5 rounded-md text-xs text-left transition-colors ${
                    activePage === pg.id
                      ? 'bg-[#6965FF]/20 text-[#F4F6FA] font-semibold border border-[#6965FF]/40'
                      : 'text-[#A5ADBA] hover:bg-[#161C28] hover:text-[#F4F6FA]'
                  }`}
                >
                  {lang === 'en' ? pg.label : pg.amLabel}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-code text-[11px] text-[#A5ADBA] mb-2">
              Homepage Section Navigator
            </div>
            <div className="space-y-1">
              {HOMEPAGE_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() => {
                    onSelectPage('home');
                    setTimeout(() => onScrollToSection(sec.id), 60);
                  }}
                  className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-md text-xs text-left text-[#A5ADBA] hover:bg-[#161C28] hover:text-[#F4F6FA] transition-colors"
                >
                  <span className="font-code text-[11px] text-[#6965FF]">{sec.num}</span>
                  <span className="truncate">{lang === 'en' ? sec.label : sec.amLabel}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="font-code text-[11px] text-[#A5ADBA] mb-2">
              Color Palette Tokens
            </div>
            <div className="space-y-1.5">
              {DESIGN_TOKENS.map((tok) => (
                <button
                  key={tok.hex}
                  type="button"
                  onClick={() => copyToken(tok.hex)}
                  className="w-full flex items-center justify-between px-2.5 py-1.5 rounded-md border border-[#293142] bg-[#121722] hover:border-[#6965FF]/60 text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span
                      style={{ backgroundColor: tok.hex }}
                      className="w-4 h-4 rounded border border-[#293142]"
                    />
                    <span>{tok.name}</span>
                  </div>
                  <span className="font-code text-[11px] text-[#A5ADBA] flex items-center gap-1">
                    {copiedHex === tok.hex ? (
                      <Check className="w-3 h-3 text-emerald-400" />
                    ) : (
                      <Copy className="w-3 h-3" />
                    )}
                    {tok.hex}
                  </span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2 border-t border-[#293142] space-y-2 text-xs">
            <div className="font-code text-[11px] text-[#A5ADBA]">Typography System</div>
            <div className="flex justify-between">
              <span className="text-[#A5ADBA]">Headings</span>
              <span className="font-display font-semibold">Space Grotesk</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A5ADBA]">Body</span>
              <span className="font-body">Inter</span>
            </div>
            <div className="flex justify-between">
              <span className="text-[#A5ADBA]">Technical</span>
              <span className="font-code text-[11px]">JetBrains Mono</span>
            </div>
          </div>
        </div>
      </aside>

      {lightboxOpen && (
        <div
          onClick={() => setLightboxOpen(false)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-xs flex items-center justify-center p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-[#121722] rounded-xl overflow-hidden border border-[#293142] shadow-2xl"
          >
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-[#293142] text-xs text-[#F4F6FA]">
              <span>Mefthe Tech — Original UI/UX Reference Blueprint</span>
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                className="p-1 rounded hover:bg-[#161C28]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <img
              src="/assets/aistudio/portfoilo_project_7cb65c89.jpg"
              alt="Mefthe Tech UI/UX Reference Full View"
              className="w-full max-h-[82vh] object-contain bg-[#090B10]"
            />
          </div>
        </div>
      )}
    </>
  );
};
