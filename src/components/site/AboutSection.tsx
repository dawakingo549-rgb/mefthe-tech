import Image from "next/image";
import React from 'react';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Compass,
  Layers,
  Lightbulb,
  RefreshCw,
  Rocket,
  ShieldCheck,
  Sparkles,
  Target,
  Users,
} from 'lucide-react';
import {
  ABOUT_PROCESS_STEPS,
  COMPANY_PRINCIPLES,
  CORE_VALUES,
  FounderProfile,
  SiteLanguage,
  SitePageId,
  STORY_PILLARS,
} from '@/data/mefthe-content';
import { isRuntimeUploadUrl } from "@/lib/site-overrides";
import { useResolvedSiteData } from "@/lib/use-site-overrides";
import { RoleDiagram } from './RoleDiagram';

interface AboutSectionProps {
  mode: 'full' | 'home-preview';
  device: 'laptop' | 'tablet' | 'smartphone';
  isDark: boolean;
  lang: SiteLanguage;
  onSelectFounder: (founder: FounderProfile) => void;
  onNavigate?: (page: SitePageId) => void;
  onScrollWithinPage?: (id: string) => void;
}

function ValueIcon({
  name,
  className,
}: {
  name: (typeof CORE_VALUES)[number]['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'sparkles':
      return <Sparkles className={className} />;
    case 'shield':
      return <ShieldCheck className={className} />;
    case 'award':
      return <Award className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'check':
      return <CheckCircle2 className={className} />;
    case 'refresh':
      return <RefreshCw className={className} />;
  }
}

function PillarIcon({
  name,
  className,
}: {
  name: (typeof STORY_PILLARS)[number]['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'lightbulb':
      return <Lightbulb className={className} />;
    case 'users':
      return <Users className={className} />;
    case 'rocket':
      return <Rocket className={className} />;
  }
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  mode,
  device,
  isDark,
  lang,
  onSelectFounder,
  onNavigate,
  onScrollWithinPage,
}) => {
  const { founders, teamPhotos, getCompanyStatements } = useResolvedSiteData();
  const isPhone = device === 'smartphone';
  const isTablet = device === 'tablet';
  const isLaptop = device === 'laptop';
  const copy = getCompanyStatements(lang);

  const padX = isPhone ? 'px-4' : isTablet ? 'px-7' : 'px-12';
  const containerMax = isLaptop ? 'max-w-[1180px] mx-auto' : 'w-full';
  const bgCard = isDark
    ? 'bg-[#161C28] border-[#293142] text-[#F4F6FA]'
    : 'bg-white border-slate-200 text-slate-900';
  const bgSecondary = isDark ? 'bg-[#121722]' : 'bg-slate-100/80';
  const textSecondary = isDark ? 'text-[#A5ADBA]' : 'text-slate-600';
  const borderHairline = isDark ? 'border-[#293142]' : 'border-slate-200';

  const scrollToAnchor = (id: string) => {
    if (onScrollWithinPage) {
      onScrollWithinPage(id);
    }
  };

  const renderGroupPhotoShowcase = () => (
    <div className={`overflow-hidden rounded-2xl border ${bgCard}`}>
      <div className="w-full aspect-[3/2] overflow-hidden bg-[#090B10]">
        <Image
          src={teamPhotos.cultureGroup} width={1200} height={800} sizes="(max-width: 640px) 100vw, 50vw"
          unoptimized={isRuntimeUploadUrl(teamPhotos.cultureGroup)}
          alt="All seven Mefthe Tech founders collaborating around a meeting table"
          loading="lazy"
          className="h-full w-full object-cover object-center"
        />
      </div>
      <div
        className={`px-5 py-4 border-t ${borderHairline} flex flex-wrap items-center justify-between gap-3`}
      >
        <p className="font-display text-sm sm:text-base font-semibold">
          {copy.cultureBannerCaption}
        </p>
        <span className="font-code text-[11px] text-[#28C5D9] shrink-0">
          Mefthe Tech · 7 Founders
        </span>
      </div>
    </div>
  );

  const renderFounderPortraitCard = (founder: FounderProfile) => (
    <button
      key={founder.slug}
      type="button"
      onClick={() => onSelectFounder(founder)}
      className={`group flex h-full flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#3987FF]/70 hover:shadow-2xl ${bgCard}`}
      aria-label={`View full profile of ${founder.name}, ${founder.role}`}
    >
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#121722]">
        <Image
          src={founder.photo} width={1200} height={800} sizes="(max-width: 640px) 100vw, 50vw"
          unoptimized={isRuntimeUploadUrl(founder.photo)}
          alt={`Portrait of ${founder.name}, ${founder.role} at Mefthe Tech`}
          loading="lazy"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(180deg, rgba(9, 11, 16, 0) 42%, rgba(9, 11, 16, 0.88) 100%)',
          }}
        />
        <div className="absolute inset-x-0 bottom-0 p-4">
          <div className="font-code text-[10px] font-semibold uppercase tracking-[0.14em] text-[#28C5D9] truncate">
            {lang === 'en' ? founder.role : founder.amRole}
          </div>
          <h3 className="mt-0.5 font-display text-lg font-bold text-white">
            {lang === 'en' ? founder.name : founder.amName}
          </h3>
        </div>
      </div>

      <div className="flex flex-1 flex-col justify-between p-4 gap-3">
        <p className={`text-xs leading-relaxed line-clamp-3 ${textSecondary}`}>
          {lang === 'en' ? founder.focus : founder.amFocus}
        </p>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#3987FF] group-hover:text-[#28C5D9] transition-colors">
          <span>{lang === 'en' ? 'View Full Profile' : 'ሙሉ መገለጫ ይመልከቱ'}</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </button>
  );

  if (mode === 'home-preview') {
    return (
      <section id="sec-about" className={`${containerMax} ${padX} py-16 space-y-12`}>
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <span className="font-code text-[11px] tracking-wider uppercase text-[#28C5D9] block mb-2">
              {copy.storyEyebrow}
            </span>
            <h2
              className={`font-display font-bold tracking-tight ${
                isPhone ? 'text-2xl' : 'text-3xl'
              }`}
            >
              {copy.storyTitle}
            </h2>
            <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>
              {copy.storyBody}
            </p>
          </div>
          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('about')}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-lg bg-[#6965FF] hover:bg-[#5752F5] text-white transition-colors shrink-0"
            >
              <span>{lang === 'en' ? 'Full About & Culture' : 'ሙሉ ታሪክ እና ባህል'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* 3 Numbered Story Cards */}
        <div className={`grid gap-4 ${isPhone ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {STORY_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className={`relative overflow-hidden p-5 rounded-xl border transition-all duration-200 hover:border-[#6965FF]/60 ${bgCard}`}
            >
              <span
                className={`absolute right-4 top-3 font-display text-3xl font-extrabold select-none ${
                  isDark ? 'text-white/[0.05]' : 'text-slate-900/[0.06]'
                }`}
              >
                {pillar.number}
              </span>
              <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#6965FF] via-[#3987FF] to-[#28C5D9] text-white flex items-center justify-center mb-3.5">
                <PillarIcon name={pillar.iconName} className="w-4 h-4" />
              </div>
              <h3 className="font-display text-sm font-bold">
                {lang === 'en' ? pillar.title : pillar.amTitle}
              </h3>
              <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
                {lang === 'en' ? pillar.description : pillar.amDescription}
              </p>
            </div>
          ))}
        </div>

        {/* Mission & Vision Split */}
        <div className={`grid gap-4 ${isPhone ? 'grid-cols-1' : 'grid-cols-2'}`}>
          <div
            className={`p-6 rounded-xl border ${
              isDark
                ? 'bg-gradient-to-br from-[#121722] to-[#090B10] border-[#293142]'
                : 'bg-slate-900 border-slate-800 text-white'
            }`}
          >
            <div className="font-code text-[11px] uppercase tracking-wider text-[#28C5D9] mb-2">
              {lang === 'en' ? 'Our Mission' : 'ተልዕኳችን'}
            </div>
            <p className="font-display text-base font-semibold leading-snug text-[#F4F6FA]">
              {copy.mission}
            </p>
          </div>

          <div
            className={`p-6 rounded-xl border ${
              isDark
                ? 'bg-gradient-to-br from-[#161C28] to-[#121722] border-[#6965FF]/35'
                : 'bg-[#F0F6FF] border-[#3987FF]/25'
            }`}
          >
            <div className="font-code text-[11px] uppercase tracking-wider text-[#3987FF] mb-2">
              {lang === 'en' ? 'Our Vision' : 'ራዕያችን'}
            </div>
            <p className="font-display text-base font-semibold leading-snug">
              {copy.vision}
            </p>
          </div>
        </div>

        {/* Interactive Hub-and-Spoke RoleDiagram */}
        <div className={`p-6 rounded-2xl border ${bgCard}`}>
          <RoleDiagram
            device={device}
            isDark={isDark}
            lang={lang}
            onSelectFounder={onSelectFounder}
          />
        </div>
      </section>
    );
  }

  // ==================== FULL ABOUT PAGE (Arcada Blueprint + Linear/Vercel/Raycast/Stripe/Cursor) ====================
  return (
    <div>
      {/* 1. ABOUT HERO BANNER WITH REAL GROUP PHOTO */}
      <section className={`relative overflow-hidden border-b ${borderHairline} bg-[#090B10] text-[#F4F6FA]`}>
        <Image
          src={teamPhotos.heroGroup} width={1200} height={800} sizes="(max-width: 640px) 100vw, 50vw"
          unoptimized={isRuntimeUploadUrl(teamPhotos.heroGroup)}
          alt="Mefthe Tech team collaborating in a modern technology office"
          className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(125deg, rgba(9, 11, 16, 0.94) 0%, rgba(18, 23, 34, 0.85) 55%, rgba(9, 11, 16, 0.78) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 20% 25%, rgba(105, 101, 255, 0.22), transparent 65%), radial-gradient(ellipse 50% 50% at 85% 75%, rgba(40, 197, 217, 0.16), transparent 65%)',
          }}
        />

        <div
          className={`relative ${containerMax} ${padX} ${
            isPhone ? 'py-14' : isTablet ? 'py-20' : 'py-24'
          }`}
        >
          <div className="max-w-3xl space-y-5 animate-fade-up">
            <span className="font-code text-[11px] uppercase tracking-[0.18em] text-[#28C5D9] block">
              {copy.heroEyebrow}
            </span>
            <h1
              className={`font-display font-bold tracking-tight leading-[1.08] text-white ${
                isPhone ? 'text-3xl' : isTablet ? 'text-4xl' : 'text-[46px]'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {copy.heroTitlePrefix}{' '}
              <span
                className="bg-clip-text text-transparent"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, #6965FF 0%, #3987FF 52%, #28C5D9 100%)',
                }}
              >
                {copy.heroTitleAccent}
              </span>
            </h1>
            <p className="text-sm leading-relaxed max-w-2xl text-[#F4F6FA]/80">
              {copy.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => scrollToAnchor('about-story')}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-xs font-semibold rounded-lg text-white transition-all shadow-lg"
                style={{
                  backgroundImage:
                    'linear-gradient(135deg, #6965FF 0%, #3987FF 65%, #28C5D9 100%)',
                }}
              >
                <span>{lang === 'en' ? 'Discover Our Story' : 'ታሪካችንን ይመልከቱ'}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={() => scrollToAnchor('about-founders')}
                className="px-5 py-2.5 text-xs font-semibold rounded-lg border border-white/25 bg-white/8 hover:bg-white/15 text-white transition-colors"
              >
                {lang === 'en' ? 'Meet Our Founders' : 'መስራቾችን ይተዋወቁ'}
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BRAND STATEMENT BAR */}
      <section className={`border-b ${borderHairline} ${bgSecondary}`}>
        <div className={`${containerMax} ${padX} py-8 text-center space-y-1.5`}>
          <p className="font-display text-lg sm:text-xl font-bold tracking-tight">
            {copy.brandStatement}
          </p>
          <p className="font-code text-[11px] uppercase tracking-[0.2em] text-[#3987FF]">
            {copy.tagline}
          </p>
        </div>
      </section>

      {/* 3. OUR STORY + FULL-SPACE GROUP PHOTO + 3 PILLARS + MISSION & VISION + 6 VALUES */}
      <section id="about-story" className={`${containerMax} ${padX} py-16 space-y-16`}>
        <div className="max-w-3xl mx-auto text-center space-y-3">
          <span className="font-code text-[11px] uppercase tracking-wider text-[#6965FF] block">
            {copy.storyEyebrow}
          </span>
          <h2 className={`font-display font-bold tracking-tight ${isPhone ? 'text-2xl' : 'text-3xl'}`}>
            {copy.storyTitle}
          </h2>
          <p className={`text-sm font-medium ${isDark ? 'text-[#F4F6FA]/90' : 'text-slate-800'}`}>
            {copy.storySubtitle}
          </p>
          <p className={`text-xs leading-relaxed pt-2 ${textSecondary}`}>
            {copy.storyBody}
          </p>
        </div>

        {/* 01. The Idea | 02. The Team | 03. The Ambition */}
        <div className={`grid gap-5 ${isPhone ? 'grid-cols-1' : 'grid-cols-3'}`}>
          {STORY_PILLARS.map((pillar) => (
            <div
              key={pillar.number}
              className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6965FF]/60 ${bgCard}`}
            >
              <span
                className={`absolute right-5 top-4 font-display text-4xl font-extrabold select-none ${
                  isDark ? 'text-white/[0.05]' : 'text-slate-900/[0.06]'
                }`}
              >
                {pillar.number}
              </span>
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center text-white mb-4 shadow-md"
                style={{
                  backgroundImage: 'linear-gradient(135deg, #6965FF 0%, #3987FF 55%, #28C5D9 100%)',
                }}
              >
                <PillarIcon name={pillar.iconName} className="w-5 h-5" />
              </div>
              <h3 className="font-display text-lg font-bold">
                {lang === 'en' ? pillar.title : pillar.amTitle}
              </h3>
              <p className={`mt-2 text-xs leading-relaxed ${textSecondary}`}>
                {lang === 'en' ? pillar.description : pillar.amDescription}
              </p>
            </div>
          ))}
        </div>

        {/* Mission & Vision Split */}
        <div className={`grid gap-5 ${isPhone ? 'grid-cols-1' : 'grid-cols-2'}`}>
          <div
            className={`rounded-2xl border p-7 flex flex-col justify-between gap-3 ${
              isDark
                ? 'bg-gradient-to-br from-[#121722] to-[#090B10] border-[#293142]'
                : 'bg-slate-900 border-slate-800 text-white'
            }`}
          >
            <div className="inline-flex items-center gap-2 font-code text-[11px] uppercase tracking-[0.16em] text-[#28C5D9]">
              <Target className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Our Mission' : 'ተልዕኳችን'}</span>
            </div>
            <p className="font-display text-lg sm:text-xl font-semibold leading-snug text-[#F4F6FA]">
              {copy.mission}
            </p>
          </div>

          <div
            className={`rounded-2xl border p-7 flex flex-col justify-between gap-3 ${
              isDark
                ? 'bg-gradient-to-br from-[#161C28] to-[#121722] border-[#6965FF]/40'
                : 'bg-[#F0F6FF] border-[#3987FF]/25'
            }`}
          >
            <div className="inline-flex items-center gap-2 font-code text-[11px] uppercase tracking-[0.16em] text-[#3987FF]">
              <Compass className="w-3.5 h-3.5" />
              <span>{lang === 'en' ? 'Our Vision' : 'ራዕያችን'}</span>
            </div>
            <p className="font-display text-lg sm:text-xl font-semibold leading-snug">
              {copy.vision}
            </p>
          </div>
        </div>

        {/* What We Stand For: Six Values */}
        <div className="space-y-8 pt-2">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="font-code text-[11px] uppercase tracking-wider text-[#3987FF] block">
              {copy.valuesEyebrow}
            </span>
            <h2 className={`font-display font-bold tracking-tight ${isPhone ? 'text-2xl' : 'text-3xl'}`}>
              {copy.valuesTitle}
            </h2>
            <p className={`text-xs ${textSecondary}`}>{copy.valuesSubtitle}</p>
          </div>

          <div
            className={`grid gap-4 ${
              isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {CORE_VALUES.map((val) => (
              <div
                key={val.title}
                className={`p-5 rounded-xl border transition-colors hover:border-[#3987FF]/60 ${bgCard}`}
              >
                <div className="w-9 h-9 rounded-lg bg-[#3987FF]/12 border border-[#3987FF]/25 text-[#3987FF] flex items-center justify-center mb-3.5">
                  <ValueIcon name={val.iconName} className="w-4 h-4" />
                </div>
                <h3 className="font-display text-sm font-bold">
                  {lang === 'en' ? val.title : val.amTitle}
                </h3>
                <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
                  {lang === 'en' ? val.description : val.amDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. MEET OUR SEVEN FOUNDERS (INDIVIDUAL PORTRAITS) */}
      <section
        id="about-founders"
        className={`py-16 border-y ${borderHairline} ${bgSecondary}`}
      >
        <div className={`${containerMax} ${padX} space-y-10`}>
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="font-code text-[11px] uppercase tracking-wider text-[#6965FF] block">
              {copy.foundersEyebrow}
            </span>
            <h2 className={`font-display font-bold tracking-tight ${isPhone ? 'text-2xl' : 'text-3xl'}`}>
              {copy.foundersTitle}
            </h2>
            <p className={`text-xs ${textSecondary}`}>{copy.foundersSubtitle}</p>
          </div>

          <div
            className={`grid gap-5 ${
              isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {founders.map(renderFounderPortraitCard)}
          </div>
        </div>
      </section>

      {/* 5. TEAMWORK & COMPANY CULTURE + ROLE DIAGRAM + 7-STEP PROCESS + 6 PRINCIPLES */}
      <section id="about-culture" className={`${containerMax} ${padX} py-16 space-y-16`}>
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="font-code text-[11px] uppercase tracking-wider text-[#28C5D9] block">
            {copy.cultureEyebrow}
          </span>
          <h2 className={`font-display font-bold tracking-tight ${isPhone ? 'text-2xl' : 'text-3xl'}`}>
            {copy.cultureTitle}
          </h2>
          <p className={`text-xs ${textSecondary}`}>{copy.cultureSubtitle}</p>
        </div>

        {/* Full-Width 7-Founder Group Photo */}
        {renderGroupPhotoShowcase()}

        {/* Interactive Role Diagram */}
        <div className={`p-6 rounded-2xl border ${bgCard}`}>
          <RoleDiagram
            device={device}
            isDark={isDark}
            lang={lang}
            onSelectFounder={onSelectFounder}
          />
        </div>

        {/* 7-Step Development Process: From understanding to improvement */}
        <div className="space-y-8">
          <div>
            <span className="font-code text-[11px] uppercase tracking-wider text-[#6965FF] block mb-2">
              {copy.processEyebrow}
            </span>
            <h2 className={`font-display font-bold tracking-tight ${isPhone ? 'text-2xl' : 'text-3xl'}`}>
              {copy.processTitle}
            </h2>
          </div>

          <div
            className={`grid gap-3.5 ${
              isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-4'
            }`}
          >
            {ABOUT_PROCESS_STEPS.map((st) => (
              <div
                key={st.step}
                className={`p-4 rounded-xl border transition-colors hover:border-[#6965FF]/60 ${bgCard} flex flex-col gap-2`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="w-7 h-7 rounded-md bg-[#6965FF]/15 border border-[#6965FF]/40 text-[#6965FF] font-code text-xs font-semibold flex items-center justify-center shrink-0">
                    {st.step}
                  </span>
                  <h3 className="font-display text-sm font-bold">
                    {lang === 'en' ? st.title : st.amTitle}
                  </h3>
                </div>
                <p className={`text-xs leading-relaxed ${textSecondary}`}>
                  {lang === 'en' ? st.description : st.amDescription}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Six Company Principles */}
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="font-code text-[11px] uppercase tracking-wider text-[#3987FF] block mb-2">
              {copy.principlesEyebrow}
            </span>
            <h2 className={`font-display font-bold tracking-tight ${isPhone ? 'text-2xl' : 'text-3xl'}`}>
              {copy.principlesTitle}
            </h2>
          </div>

          <div
            className={`grid gap-4 ${
              isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {COMPANY_PRINCIPLES.map((p, idx) => (
              <div key={p.title} className={`p-5 rounded-xl border ${bgCard}`}>
                <div className="flex items-center gap-2 font-code text-[11px] text-[#28C5D9] mb-2">
                  <Layers className="w-3.5 h-3.5" />
                  <span>0{idx + 1}</span>
                </div>
                <h3 className="font-display text-sm font-bold">
                  {lang === 'en' ? p.title : p.amTitle}
                </h3>
                <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
                  {lang === 'en' ? p.description : p.amDescription}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CLOSING MISSION BANNER */}
      <section className={`relative overflow-hidden border-t ${borderHairline} bg-[#090B10] text-[#F4F6FA]`}>
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 60% at 50% 50%, rgba(105, 101, 255, 0.16), transparent 70%)',
          }}
        />
        <div className={`relative ${containerMax} ${padX} py-16 text-center max-w-3xl mx-auto space-y-5`}>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-md border border-[#293142] bg-[#161C28] font-code text-[11px] uppercase tracking-[0.14em] text-[#28C5D9]">
            <Users className="w-3.5 h-3.5" />
            <span>{copy.closingBadge}</span>
          </div>
          <h2
            className={`font-display font-bold tracking-tight leading-tight ${
              isPhone ? 'text-2xl' : 'text-3xl sm:text-4xl'
            }`}
          >
            {copy.closingTitlePrefix}{' '}
            <span
              className="bg-clip-text text-transparent"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, #6965FF 0%, #3987FF 52%, #28C5D9 100%)',
              }}
            >
              {copy.closingTitleAccent}
            </span>
          </h2>
          <p className="text-xs sm:text-sm text-[#A5ADBA] max-w-xl mx-auto leading-relaxed">
            {copy.closingSubtitle}
          </p>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => scrollToAnchor('about-founders')}
              className="inline-flex items-center gap-2 px-6 py-3 text-xs font-semibold rounded-lg text-white transition-all shadow-lg"
              style={{
                backgroundImage:
                  'linear-gradient(135deg, #6965FF 0%, #3987FF 60%, #28C5D9 100%)',
              }}
            >
              <span>{lang === 'en' ? 'Meet Our Founders' : 'መስራቾችን ይተዋወቁ'}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
