import React, { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  COMPANY_STATEMENTS,
  FOUNDERS,
  FounderProfile,
  SiteLanguage,
} from '../data/meftheContent';

interface RoleDiagramProps {
  device: 'laptop' | 'tablet' | 'smartphone';
  isDark: boolean;
  lang: SiteLanguage;
  onSelectFounder: (founder: FounderProfile) => void;
}

export const RoleDiagram: React.FC<RoleDiagramProps> = ({
  device,
  isDark,
  lang,
  onSelectFounder,
}) => {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const isPhone = device === 'smartphone';
  const isLaptop = device === 'laptop';
  const copy = COMPANY_STATEMENTS[lang];

  const radiusPct = isPhone ? 36 : 38;
  const nodes = FOUNDERS.map((founder, index) => {
    const angle = (index / FOUNDERS.length) * Math.PI * 2 - Math.PI / 2;
    const x = 50 + radiusPct * Math.cos(angle);
    const y = 50 + radiusPct * Math.sin(angle);
    return { founder, index, x, y };
  });

  const activeFounder = hoveredIdx !== null ? FOUNDERS[hoveredIdx] : null;

  return (
    <div
      className={`grid gap-8 items-center ${
        isLaptop ? 'grid-cols-12' : 'grid-cols-1'
      }`}
    >
      {/* Hub-and-Spoke Radial Diagram */}
      <div className={isLaptop ? 'col-span-6' : ''}>
        <div
          className={`relative mx-auto w-full aspect-square rounded-2xl border overflow-hidden ${
            isPhone ? 'max-w-[330px]' : 'max-w-[440px]'
          } ${
            isDark
              ? 'bg-[#090B10] border-[#293142]'
              : 'bg-slate-50 border-slate-200'
          }`}
          style={{
            backgroundImage: isDark
              ? 'radial-gradient(circle at 50% 50%, rgba(105, 101, 255, 0.12), transparent 65%)'
              : 'radial-gradient(circle at 50% 50%, rgba(57, 135, 255, 0.08), transparent 65%)',
          }}
        >
          {/* Subtle concentric orbit rings */}
          <svg
            viewBox="0 0 100 100"
            className="absolute inset-0 h-full w-full pointer-events-none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="mefthe-role-line" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#6965FF" stopOpacity="0.75" />
                <stop offset="50%" stopColor="#3987FF" stopOpacity="0.7" />
                <stop offset="100%" stopColor="#28C5D9" stopOpacity="0.75" />
              </linearGradient>
            </defs>

            <circle
              cx="50"
              cy="50"
              r={radiusPct}
              fill="none"
              stroke={isDark ? 'rgba(165, 173, 186, 0.12)' : 'rgba(15, 23, 42, 0.08)'}
              strokeWidth="0.35"
              strokeDasharray="1.2 1.2"
            />
            <circle
              cx="50"
              cy="50"
              r={radiusPct * 0.58}
              fill="none"
              stroke={isDark ? 'rgba(165, 173, 186, 0.08)' : 'rgba(15, 23, 42, 0.05)'}
              strokeWidth="0.25"
            />

            {nodes.map((node) => {
              const isHighlighted = hoveredIdx === null || hoveredIdx === node.index;
              return (
                <line
                  key={node.founder.slug}
                  x1="50"
                  y1="50"
                  x2={node.x}
                  y2={node.y}
                  stroke="url(#mefthe-role-line)"
                  strokeWidth={hoveredIdx === node.index ? '0.95' : '0.45'}
                  className="transition-all duration-300"
                  style={{ opacity: isHighlighted ? 1 : 0.22 }}
                />
              );
            })}
          </svg>

          {/* Center Core Hub */}
          <div
            className={`absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rounded-full flex flex-col items-center justify-center text-center border transition-all duration-300 ${
              isPhone ? 'w-20 h-20' : 'w-26 h-26'
            } ${
              isDark
                ? 'bg-gradient-to-br from-[#121722] to-[#090B10] border-[#6965FF]/50 shadow-[0_0_30px_rgba(105,101,255,0.22)]'
                : 'bg-slate-900 border-[#3987FF]/40 shadow-lg'
            }`}
          >
            <span className="font-display text-[10px] font-bold tracking-wider uppercase text-[#28C5D9]">
              {copy.name}
            </span>
            <span className="mt-0.5 px-2 text-[9px] leading-tight text-[#A5ADBA]">
              {activeFounder
                ? lang === 'en'
                  ? activeFounder.name
                  : activeFounder.amName
                : lang === 'en'
                  ? 'One Shared Mission'
                  : 'አንድ የጋራ ተልዕኮ'}
            </span>
          </div>

          {/* 7 Founder Orbit Nodes */}
          {nodes.map((node) => {
            const active = hoveredIdx === node.index;
            const roleShort = (lang === 'en' ? node.founder.role : node.founder.amRole)
              .split('&')[0]
              .split('/')[0]
              .trim();

            return (
              <button
                key={node.founder.slug}
                type="button"
                onMouseEnter={() => setHoveredIdx(node.index)}
                onMouseLeave={() => setHoveredIdx(null)}
                onFocus={() => setHoveredIdx(node.index)}
                onBlur={() => setHoveredIdx(null)}
                onClick={() => onSelectFounder(node.founder)}
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: `translate(-50%, -50%) scale(${active ? 1.07 : 1})`,
                }}
                className={`absolute z-20 flex flex-col items-center text-center transition-transform duration-200 focus-visible:outline-none ${
                  isPhone ? 'w-16' : 'w-24'
                }`}
              >
                <span
                  style={{
                    borderColor: active ? '#28C5D9' : isDark ? '#293142' : '#CBD5E1',
                  }}
                  className={`flex items-center justify-center overflow-hidden rounded-full border-2 shadow-md transition-colors duration-200 bg-[#161C28] ${
                    isPhone ? 'w-10 h-10' : 'w-12 h-12'
                  }`}
                >
                  <img
                    src={node.founder.photo}
                    alt={lang === 'en' ? node.founder.name : node.founder.amName}
                    loading="lazy"
                    className="h-full w-full object-cover object-top"
                  />
                </span>
                <span
                  className={`mt-1 font-display font-semibold leading-tight ${
                    isPhone ? 'text-[10px]' : 'text-[11px]'
                  } ${isDark ? 'text-[#F4F6FA]' : 'text-slate-900'}`}
                >
                  {lang === 'en' ? node.founder.name : node.founder.amName}
                </span>
                {!isPhone && (
                  <span
                    className={`text-[9px] leading-tight truncate max-w-[92px] ${
                      isDark ? 'text-[#A5ADBA]' : 'text-slate-500'
                    }`}
                  >
                    {roleShort}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Column: Seven Roles Alignment List */}
      <div className={`${isLaptop ? 'col-span-6' : ''} space-y-4`}>
        <div>
          <span className="font-code text-[11px] uppercase tracking-wider text-[#28C5D9] block mb-1.5">
            {lang === 'en' ? 'Interactive Role Map' : 'ተቀናጅቶ የሚሰራ ቡድን'}
          </span>
          <h3 className="font-display text-xl font-bold tracking-tight">
            {copy.diagramHeading}
          </h3>
          <p
            className={`mt-2 text-xs leading-relaxed ${
              isDark ? 'text-[#A5ADBA]' : 'text-slate-600'
            }`}
          >
            {copy.diagramDesc}
          </p>
        </div>

        <div className={`grid gap-2 ${isPhone ? 'grid-cols-1' : 'grid-cols-2'}`}>
          {FOUNDERS.map((founder, idx) => {
            const active = hoveredIdx === idx;
            return (
              <button
                key={founder.slug}
                type="button"
                onMouseEnter={() => setHoveredIdx(idx)}
                onMouseLeave={() => setHoveredIdx(null)}
                onClick={() => onSelectFounder(founder)}
                className={`group flex items-center justify-between gap-2.5 p-2.5 rounded-xl border text-left transition-all duration-200 ${
                  active
                    ? 'border-[#28C5D9]/70 bg-[#6965FF]/12'
                    : isDark
                      ? 'border-[#293142] bg-[#161C28] hover:border-[#6965FF]/50'
                      : 'border-slate-200 bg-white hover:border-[#3987FF]/50'
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="w-8 h-8 rounded-full overflow-hidden border border-[#293142] shrink-0 bg-[#121722]">
                    <img
                      src={founder.photo}
                      alt={lang === 'en' ? founder.name : founder.amName}
                      loading="lazy"
                      className="h-full w-full object-cover object-top"
                    />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs font-semibold truncate">
                      {lang === 'en' ? founder.name : founder.amName}
                    </div>
                    <div
                      className={`text-[10px] truncate ${
                        isDark ? 'text-[#A5ADBA]' : 'text-slate-500'
                      }`}
                    >
                      {lang === 'en' ? founder.role : founder.amRole}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#3987FF] opacity-60 group-hover:opacity-100 shrink-0" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};
