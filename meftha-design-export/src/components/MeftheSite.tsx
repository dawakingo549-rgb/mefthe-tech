import React, { useEffect, useRef, useState } from 'react';
import {
  Code2,
  Smartphone,
  Terminal,
  Cpu,
  Palette,
  Compass,
  ArrowRight,
  Menu,
  X,
  Globe,
  Sun,
  Moon,
  MapPin,
  Mail,
  CheckCircle2,
  Home,
  Briefcase,
  MessageSquare,
  ChevronRight,
  ArrowLeft,
  Layers,
  ShieldCheck,
  Zap,
  Users,
  GitBranch,
  LifeBuoy,
  ExternalLink,
} from 'lucide-react';
import {
  BLOG_ARTICLES,
  BlogArticle,
  COPY,
  DEVELOPMENT_PROCESS,
  FOUNDERS,
  FounderProfile,
  HOME_HERO_BG,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  SERVICES,
  ServiceItem,
  SiteLanguage,
  SitePageId,
  SiteTheme,
  WHY_CHOOSE_US,
} from '../data/meftheContent';
import { MeftheLogo } from './MeftheLogo';
import { AboutSection } from './AboutSection';

interface MeftheSiteProps {
  device: 'laptop' | 'tablet' | 'smartphone';
  theme: SiteTheme;
  lang: SiteLanguage;
  activePage: SitePageId;
  scrollTargetSection?: string | null;
  onNavigate: (page: SitePageId) => void;
  onToggleTheme: () => void;
  onToggleLang: () => void;
}

function ServiceIcon({
  name,
  className,
}: {
  name: ServiceItem['iconName'];
  className?: string;
}) {
  switch (name) {
    case 'code':
      return <Code2 className={className} />;
    case 'smartphone':
      return <Smartphone className={className} />;
    case 'terminal':
      return <Terminal className={className} />;
    case 'cpu':
      return <Cpu className={className} />;
    case 'palette':
      return <Palette className={className} />;
    case 'compass':
      return <Compass className={className} />;
  }
}

export const MeftheSite: React.FC<MeftheSiteProps> = ({
  device,
  theme,
  lang,
  activePage,
  scrollTargetSection,
  onNavigate,
  onToggleTheme,
  onToggleLang,
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [portfolioFilter, setPortfolioFilter] = useState<string>('All');
  const [activeServiceModal, setActiveServiceModal] = useState<ServiceItem | null>(null);
  const [activeProjectModal, setActiveProjectModal] = useState<PortfolioProject | null>(null);
  const [activeFounderModal, setActiveFounderModal] = useState<FounderProfile | null>(null);
  const [founderDutyTab, setFounderDutyTab] = useState<'daily' | 'weekly' | 'monthly'>('daily');
  const [activeArticle, setActiveArticle] = useState<BlogArticle | null>(null);

  // Real Contact Inquiry Form State (wired to POST /api/inquiries)
  const [contactForm, setContactForm] = useState({
    fullName: '',
    email: '',
    company: '',
    service: SERVICES[0].title,
    budget: '',
    description: '',
  });
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [contactError, setContactError] = useState('');
  const [contactSubmitting, setContactSubmitting] = useState(false);
  const [submittedReceipt, setSubmittedReceipt] = useState<{
    id: string;
    service: string;
    submittedAt: string;
  } | null>(null);

  // Get Started multi-step wizard
  const [quoteStep, setQuoteStep] = useState<1 | 2 | 3>(1);
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [quoteError, setQuoteError] = useState('');
  const [quoteReceiptId, setQuoteReceiptId] = useState<string | null>(null);
  const [quoteData, setQuoteData] = useState({
    service: SERVICES[0].title,
    platforms: ['Web Application', 'Mobile Responsive'],
    budget: '$10k – $25k',
    fullName: '',
    email: '',
    company: '',
    description: '',
  });

  const isPhone = device === 'smartphone';
  const isTablet = device === 'tablet';
  const isLaptop = device === 'laptop';
  const isDark = theme === 'dark';
  const t = COPY[lang];

  useEffect(() => {
    setMobileMenuOpen(false);
    setScrolled(false);
    if (scrollRef.current) {
      scrollRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [activePage]);

  useEffect(() => {
    if (!scrollTargetSection || activePage !== 'home' || !scrollRef.current) return;
    const el = scrollRef.current.querySelector(`#${scrollTargetSection}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [scrollTargetSection, activePage]);

  const handleScroll = () => {
    if (scrollRef.current) {
      setScrolled(scrollRef.current.scrollTop > 16);
    }
  };

  // Exact Visual Identity Tokens from Specification
  const bgPrimary = isDark ? 'bg-[#090B10] text-[#F4F6FA]' : 'bg-[#F8FAFC] text-slate-900';
  const bgSecondary = isDark ? 'bg-[#121722]' : 'bg-slate-100/80';
  const bgCard = isDark
    ? 'bg-[#161C28] border-[#293142] text-[#F4F6FA]'
    : 'bg-white border-slate-200 text-slate-900';
  const textSecondary = isDark ? 'text-[#A5ADBA]' : 'text-slate-600';
  const borderHairline = isDark ? 'border-[#293142]' : 'border-slate-200';

  const padX = isPhone ? 'px-4' : isTablet ? 'px-7' : 'px-12';
  const containerMax = isLaptop ? 'max-w-[1180px] mx-auto' : 'w-full';

  const navLinks: { id: SitePageId; label: string }[] = [
    { id: 'home', label: t.nav.home },
    { id: 'services', label: t.nav.services },
    { id: 'portfolio', label: t.nav.projects },
    { id: 'about', label: t.nav.about },
    { id: 'contact', label: t.nav.contact },
  ];

  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const errs: Record<string, string> = {};
    if (contactForm.fullName.trim().length < 2) {
      errs.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactForm.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (contactForm.description.trim().length < 10) {
      errs.description = 'Please describe your project (at least 10 characters).';
    }

    if (Object.keys(errs).length > 0) {
      setFieldErrors(errs);
      setContactError('Please review the highlighted fields.');
      return;
    }

    setFieldErrors({});
    setContactError('');
    setContactSubmitting(true);

    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(contactForm),
      });
      const data = await res.json();
      if (!res.ok) {
        setFieldErrors(data.fields || {});
        setContactError(data.error || 'Submission failed. Please try again.');
      } else {
        setSubmittedReceipt(data.inquiry);
      }
    } catch {
      setContactError('Unable to reach the inquiry service. Please try again.');
    } finally {
      setContactSubmitting(false);
    }
  };

  const handleQuoteSubmit = async () => {
    if (
      quoteData.fullName.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(quoteData.email.trim()) ||
      quoteData.description.trim().length < 10
    ) {
      setQuoteError('Please provide your name, a valid email, and a short project brief (10+ chars).');
      return;
    }
    setQuoteError('');
    setQuoteSubmitting(true);
    try {
      const res = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: quoteData.fullName,
          email: quoteData.email,
          company: quoteData.company,
          service: quoteData.service,
          budget: quoteData.budget,
          description: `[Platforms: ${quoteData.platforms.join(', ')}] ${quoteData.description}`,
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setQuoteError(data.error || 'Failed to submit request.');
      } else {
        setQuoteReceiptId(data.inquiry?.id || 'MFT-RECEIVED');
      }
    } catch {
      setQuoteError('Network error submitting request.');
    } finally {
      setQuoteSubmitting(false);
    }
  };

  // ==================== HEADER (Transparent initially -> Dark Glass on scroll) ====================
  const renderHeader = () => {
    const isTransparentTop =
      (activePage === 'home' || (activePage === 'about' && isDark)) &&
      !scrolled &&
      !mobileMenuOpen;

    return (
      <header
        id="sec-header"
        className={`sticky top-0 z-30 transition-all duration-200 ${
          isTransparentTop
            ? 'bg-transparent border-b border-transparent'
            : isDark
              ? 'bg-[#090B10]/85 backdrop-blur-md border-b border-[#293142]'
              : 'bg-white/90 backdrop-blur-md border-b border-slate-200'
        }`}
      >
        <div className={`${containerMax} ${padX} h-14 flex items-center justify-between gap-4`}>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="text-left focus-visible:outline-2 focus-visible:outline-[#6965FF] rounded"
          >
            <MeftheLogo size={isPhone ? 'sm' : 'md'} lightText={isDark} label={t.brand} />
          </button>

          {isLaptop && (
            <nav className="flex items-center gap-7" aria-label="Primary navigation">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`text-xs font-medium whitespace-nowrap shrink-0 transition-colors pb-0.5 border-b ${
                    activePage === item.id
                      ? 'border-[#6965FF] text-[#F4F6FA] dark:text-[#F4F6FA] font-semibold'
                      : `border-transparent ${textSecondary} hover:text-[#F4F6FA]`
                  } ${!isDark && activePage === item.id ? '!text-slate-950' : ''} ${
                    !isDark && activePage !== item.id ? 'hover:!text-slate-950' : ''
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-2 shrink-0">
            {!isPhone && (
              <>
                <button
                  type="button"
                  onClick={onToggleLang}
                  className={`px-2 py-1 text-[11px] font-code rounded border transition-colors whitespace-nowrap ${
                    isDark
                      ? 'border-[#293142] text-[#A5ADBA] hover:text-[#F4F6FA] hover:border-[#6965FF]/60'
                      : 'border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                  title="Switch English / Amharic"
                >
                  {lang === 'en' ? 'EN' : 'አማ'}
                </button>
                <button
                  type="button"
                  onClick={onToggleTheme}
                  className={`p-1.5 rounded border transition-colors ${
                    isDark
                      ? 'border-[#293142] text-[#A5ADBA] hover:text-[#F4F6FA] hover:border-[#6965FF]/60'
                      : 'border-slate-200 text-slate-600 hover:text-slate-900'
                  }`}
                  title="Toggle Light / Dark theme"
                >
                  {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                </button>
              </>
            )}

            {!isPhone && (
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#6965FF] hover:bg-[#5752F5] text-white transition-colors whitespace-nowrap shrink-0"
              >
                {t.nav.cta}
              </button>
            )}

            {!isLaptop && (
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                className={`p-1.5 rounded-md border ${borderHairline} ${textSecondary}`}
                aria-label="Toggle navigation menu"
              >
                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
              </button>
            )}
          </div>
        </div>

        {/* Tablet / Smartphone Responsive Navigation Drawer */}
        {!isLaptop && mobileMenuOpen && (
          <div
            className={`border-t px-4 py-3 space-y-2.5 ${
              isDark ? 'bg-[#090B10] border-[#293142]' : 'bg-white border-slate-200'
            }`}
          >
            <div className="grid grid-cols-2 gap-1.5">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-2 text-xs font-medium rounded-lg text-left transition-colors ${
                    activePage === item.id
                      ? 'bg-[#6965FF] text-white'
                      : isDark
                        ? 'bg-[#161C28] text-[#A5ADBA]'
                        : 'bg-slate-100 text-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="px-3 py-2 text-xs font-semibold rounded-lg bg-[#3987FF] text-white text-left"
              >
                {t.nav.cta}
              </button>
            </div>
            <div className={`flex items-center justify-between pt-2 border-t ${borderHairline}`}>
              <button
                type="button"
                onClick={onToggleLang}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs rounded border ${borderHairline}`}
              >
                <Globe className="w-3.5 h-3.5" />
                {lang === 'en' ? 'አማርኛ' : 'English'}
              </button>
              <button
                type="button"
                onClick={onToggleTheme}
                className={`flex items-center gap-1.5 px-2.5 py-1 text-xs rounded border ${borderHairline}`}
              >
                {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
                {isDark ? 'Light' : 'Dark'}
              </button>
            </div>
          </div>
        )}
      </header>
    );
  };

  // ==================== SHARED SECTIONS ====================
  const renderServicesGrid = () => (
    <section id="sec-services" className={`${containerMax} ${padX} py-14`}>
      <div className="flex flex-wrap items-end justify-between gap-4 mb-8">
        <div>
          <span className="font-code text-[11px] tracking-wider text-[#6965FF] uppercase block mb-2">
            Capabilities
          </span>
          <h2
            className={`font-display font-bold tracking-tight ${
              isPhone ? 'text-2xl' : 'text-3xl'
            }`}
          >
            {lang === 'en' ? 'Engineering Services' : 'የምህንድስና አገልግሎቶች'}
          </h2>
        </div>
        <p className={`text-xs max-w-md ${textSecondary}`}>
          {lang === 'en'
            ? 'End-to-end software design, engineering, AI automation, and advisory built around your business requirements.'
            : 'ከዲዛይን እና ፕሮቶታይፕ እስከ ሙሉ የሶፍትዌር ግንባታ እና አማካሪነት የሚደርሱ አገልግሎቶች።'}
        </p>
      </div>

      <div
        className={`grid gap-4 ${
          isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
        }`}
      >
        {SERVICES.map((srv) => (
          <div
            key={srv.id}
            className={`group p-5 rounded-xl border transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6965FF]/60 flex flex-col justify-between gap-4 ${bgCard}`}
          >
            <div>
              <div className="w-9 h-9 rounded-lg bg-[#6965FF]/12 border border-[#6965FF]/25 text-[#6965FF] flex items-center justify-center mb-4">
                <ServiceIcon name={srv.iconName} className="w-4 h-4" />
              </div>
              <h3 className="font-display text-base font-semibold tracking-tight">
                {lang === 'en' ? srv.title : srv.amTitle}
              </h3>
              <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
                {lang === 'en' ? srv.shortDesc : srv.amShortDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveServiceModal(srv)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#3987FF] hover:text-[#6965FF] transition-colors w-fit"
            >
              <span>{lang === 'en' ? 'Learn More' : 'ተጨማሪ ይመልከቱ'}</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
            </button>
          </div>
        ))}
      </div>
    </section>
  );
  const renderDedicatedServicesPage = () => (
    <div className={`${containerMax} ${padX} pb-16`}>
      {/* HERO */}
      <section className="relative overflow-hidden rounded-3xl border border-[#6965FF]/20 my-6">
        <div className={`absolute inset-0 ${isDark ? 'bg-[#101726]' : 'bg-slate-100'}`} />
        <div className="absolute -top-24 -right-20 w-72 h-72 rounded-full bg-[#6965FF]/20 blur-3xl" />
        <div className="absolute -bottom-20 -left-20 w-72 h-72 rounded-full bg-[#3987FF]/15 blur-3xl" />

        <div className={`relative grid ${isPhone ? 'grid-cols-1' : 'grid-cols-2'} gap-8 p-7 ${isPhone ? '' : 'md:p-12'} items-center`}>
          <div>
            <span className="inline-flex items-center gap-2 text-[#6965FF] text-xs font-semibold uppercase tracking-widest mb-4">
              <span className="w-2 h-2 rounded-full bg-[#6965FF]" />
              {lang === 'en' ? 'Our Expertise' : 'የእኛ ሙያ'}
            </span>

            <h1 className={`font-display font-bold tracking-tight leading-tight ${isPhone ? 'text-3xl' : 'text-4xl lg:text-5xl'}`}>
              {lang === 'en'
                ? 'Technology that moves your business forward.'
                : 'ንግድዎን ወደ ፊት የሚያራምድ ቴክኖሎጂ።'}
            </h1>

            <p className={`mt-5 leading-relaxed text-sm ${textSecondary}`}>
              {lang === 'en'
                ? 'From ideas and design to intelligent systems and digital products, we turn complex challenges into practical technology solutions.'
                : 'ከሀሳብ እና ዲዛይን እስከ ብልህ ሲስተሞች እና ዲጂታል ምርቶች፣ ውስብስብ ችግሮችን ወደ ተግባራዊ ቴክኖሎጂ መፍትሄዎች እንቀይራለን።'}
            </p>

            <div className="flex flex-wrap gap-3 mt-7">
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="px-5 py-3 rounded-xl bg-[#6965FF] hover:bg-[#5752e8] text-white text-sm font-semibold transition-all shadow-lg shadow-[#6965FF]/20"
              >
                {lang === 'en' ? 'Start a Project' : 'ፕሮጀክት ይጀምሩ'}
                <ArrowRight className="inline w-4 h-4 ml-2" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className={`px-5 py-3 rounded-xl border ${borderHairline} text-sm font-semibold hover:border-[#6965FF]/60 transition-colors`}
              >
                {lang === 'en' ? 'Explore Our Work' : 'ስራዎቻችንን ይመልከቱ'}
              </button>
            </div>
          </div>

          {/* VISUAL */}
          <div className="relative min-h-[250px] flex items-center justify-center">
            <div className="relative w-full max-w-sm aspect-square">
              <div className="absolute inset-4 rounded-[2rem] bg-gradient-to-br from-[#6965FF] via-[#3987FF] to-cyan-400 opacity-20 blur-2xl" />
              <div className={`absolute inset-5 rounded-3xl border ${borderHairline} ${bgCard} shadow-2xl p-5 rotate-3`}>
                <div className="flex items-center gap-2 mb-5">
                  <span className="w-3 h-3 rounded-full bg-red-400" />
                  <span className="w-3 h-3 rounded-full bg-yellow-400" />
                  <span className="w-3 h-3 rounded-full bg-green-400" />
                  <span className={`ml-auto text-xs ${textSecondary}`}>MEFTHA TECH</span>
                </div>

                <div className="rounded-2xl bg-gradient-to-br from-[#6965FF] to-[#3987FF] p-5 text-white">
                  <Cpu className="w-9 h-9 mb-4" />
                  <p className="font-bold text-lg">
                    {lang === 'en' ? 'Smart Solutions' : 'ብልህ መፍትሄዎች'}
                  </p>
                  <p className="text-xs opacity-80 mt-2">
                    {lang === 'en' ? 'Design · Develop · Innovate' : 'ዲዛይን · ግንባታ · ፈጠራ'}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 mt-4">
                  {[
                    { icon: Code2, label: 'Development' },
                    { icon: Palette, label: 'Design' },
                    { icon: Cpu, label: 'AI & Automation' },
                    { icon: Compass, label: 'Consulting' },
                  ].map((item, i) => (
                    <div key={i} className={`rounded-xl border ${borderHairline} p-3`}>
                      <item.icon className="w-5 h-5 text-[#6965FF] mb-2" />
                      <p className="text-xs font-semibold">{item.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute -bottom-1 -left-1 rounded-xl bg-[#6965FF] text-white px-4 py-3 shadow-lg">
                <p className="text-[10px] uppercase tracking-wider opacity-80">Innovation</p>
                <p className="font-semibold text-sm">Built for the future</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES INTRO */}
      <section className="py-12">
        <div className="mb-8">
          <span className="font-code text-xs tracking-widest text-[#6965FF] uppercase">
            {lang === 'en' ? 'What We Do' : 'የምንሰራው'}
          </span>
          <h2 className={`font-display font-bold mt-2 ${isPhone ? 'text-2xl' : 'text-3xl'}`}>
            {lang === 'en' ? 'Our Services' : 'አገልግሎቶቻችን'}
          </h2>
          <p className={`mt-3 max-w-2xl text-sm leading-relaxed ${textSecondary}`}>
            {lang === 'en'
              ? 'Explore our capabilities. Every solution is designed around your needs, your users and your goals.'
              : 'አገልግሎቶቻችንን ይመልከቱ። እያንዳንዱ መፍትሄ በፍላጎትዎ፣ በተጠቃሚዎችዎ እና በግቦችዎ ላይ የተመሰረተ ነው።'}
          </p>
        </div>

        <div className={`grid gap-5 ${isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'}`}>
          {SERVICES.map((srv, index) => (
            <div
              key={srv.id}
              className={`group relative overflow-hidden rounded-2xl border p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#6965FF]/60 hover:shadow-xl hover:shadow-[#6965FF]/5 ${bgCard}`}
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#6965FF]/5 rounded-full blur-2xl group-hover:bg-[#6965FF]/10 transition-colors" />

              <div className="relative">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-[#6965FF]/10 border border-[#6965FF]/20 text-[#6965FF] flex items-center justify-center">
                    <ServiceIcon name={srv.iconName} className="w-5 h-5" />
                  </div>
                  <span className="font-code text-xs text-[#6965FF]/60">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="font-display text-lg font-bold tracking-tight">
                  {lang === 'en' ? srv.title : srv.amTitle}
                </h3>

                <p className={`text-sm mt-3 leading-relaxed ${textSecondary}`}>
                  {lang === 'en' ? srv.shortDesc : srv.amShortDesc}
                </p>

                <button
                  type="button"
                  onClick={() => setActiveServiceModal(srv)}
                  className="inline-flex items-center gap-2 mt-6 text-sm font-semibold text-[#3987FF] hover:text-[#6965FF] transition-colors"
                >
                  {lang === 'en' ? 'Explore Service' : 'አገልግሎቱን ይመልከቱ'}
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* PROCESS */}
      <section className={`rounded-3xl border ${borderHairline} ${bgSecondary} p-7 md:p-10`}>
        <div className="mb-8">
          <span className="font-code text-xs tracking-widest text-[#3987FF] uppercase">
            {lang === 'en' ? 'How We Work' : 'እንዴት እንሰራለን'}
          </span>
          <h2 className={`font-display font-bold mt-2 ${isPhone ? 'text-2xl' : 'text-3xl'}`}>
            {lang === 'en' ? 'From Idea to Impact' : 'ከሀሳብ እስከ ውጤት'}
          </h2>
        </div>

        <div className={`grid gap-4 ${isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-4'}`}>
          {DEVELOPMENT_PROCESS.map((step, index) => (
            <div key={step.id} className={`rounded-xl border ${borderHairline} ${bgCard} p-5`}>
              <div className="text-[#6965FF] font-code text-xs font-bold mb-3">
                STEP 0{index + 1}
              </div>
              <h3 className="font-semibold text-sm">{lang === 'en' ? step.title : step.amTitle}</h3>
              <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>
                {lang === 'en' ? step.description : step.amDescription}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* WHY US */}
      <section className="py-14">
        <div className="mb-8">
          <span className="font-code text-xs tracking-widest text-[#6965FF] uppercase">
            {lang === 'en' ? 'Why Mefthe Tech' : 'ለምን መፍታ ቴክ'}
          </span>
          <h2 className={`font-display font-bold mt-2 ${isPhone ? 'text-2xl' : 'text-3xl'}`}>
            {lang === 'en' ? 'Built Around Your Success' : 'ለስኬትዎ የተዘጋጀ'}
          </h2>
        </div>

        <div className={`grid gap-4 ${isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'}`}>
          {WHY_CHOOSE_US.map((item, index) => (
            <div key={index} className={`flex gap-4 p-5 rounded-xl border ${bgCard}`}>
              <div className="shrink-0 w-10 h-10 rounded-lg bg-[#3987FF]/10 text-[#3987FF] flex items-center justify-center">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <h3 className="font-semibold text-sm">{lang === 'en' ? item.title : item.amTitle}</h3>
                <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>
                  {lang === 'en' ? item.description : item.amDescription}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#6965FF] to-[#3987FF] p-8 md:p-12 text-white">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-white/10 blur-3xl" />
        <div className="relative flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <h2 className={`font-display font-bold ${isPhone ? 'text-2xl' : 'text-3xl'}`}>
              {lang === 'en' ? 'Ready to build something great?' : 'ታላቅ ነገር ለመገንባት ዝግጁ ነዎት?'}
            </h2>
            <p className="text-sm mt-3 max-w-xl text-white/80">
              {lang === 'en'
                ? 'Let us discuss your idea and turn it into a practical digital solution.'
                : 'ሀሳብዎን እንወያይ እና ወደ ተግባራዊ ዲጂታል መፍትሄ እንቀይረው።'}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('quote')}
            className="shrink-0 px-6 py-3 rounded-xl bg-white text-[#6965FF] font-semibold text-sm hover:bg-white/90 transition-colors"
          >
            {lang === 'en' ? 'Request a Project' : 'ፕሮጀክት ይጠይቁ'}
            <ArrowRight className="inline w-4 h-4 ml-2" />
          </button>
        </div>
      </section>
    </div>
  );
  const renderPortfolioSection = (showFilter = false) => {
    const categories = ['All', 'Web Apps', 'AI & Systems', 'UI/UX'];
    const list =
      !showFilter || portfolioFilter === 'All'
        ? PORTFOLIO_PROJECTS
        : PORTFOLIO_PROJECTS.filter((p) => p.category === portfolioFilter);

    return (
      <section
        id="sec-portfolio"
        className={`py-14 border-y ${borderHairline} ${bgSecondary}`}
      >
        <div className={`${containerMax} ${padX}`}>
          <div className="flex flex-wrap items-end justify-between gap-4 mb-7">
            <div>
              <span className="font-code text-[11px] tracking-wider text-[#3987FF] uppercase block mb-2">
                Selected Work & Placeholders
              </span>
              <h2
                className={`font-display font-bold tracking-tight ${
                  isPhone ? 'text-2xl' : 'text-3xl'
                }`}
              >
                {lang === 'en' ? 'Featured Projects' : 'ተመራጭ ፕሮጀክቶች'}
              </h2>
            </div>

            {showFilter ? (
              <div className="flex flex-wrap gap-1.5">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setPortfolioFilter(cat)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors ${
                      portfolioFilter === cat
                        ? 'bg-[#6965FF] border-[#6965FF] text-white'
                        : `${bgCard} ${textSecondary} hover:border-[#6965FF]/50`
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onNavigate('portfolio')}
                className={`px-3.5 py-1.5 text-xs font-medium rounded-lg border transition-colors ${bgCard} hover:border-[#6965FF]`}
              >
                All Projects →
              </button>
            )}
          </div>

          <div
            className={`grid gap-5 ${
              isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {list.map((proj) => (
              <article
                key={proj.id}
                className={`group rounded-xl border overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#6965FF]/60 ${bgCard}`}
              >
                <div className="aspect-video w-full overflow-hidden bg-[#090B10] border-b border-[#293142]">
                  <img
                    src={proj.image}
                    alt={proj.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                  <div>
                    <div className="font-code text-[11px] text-[#A5ADBA] mb-1.5">
                      {proj.category} · {proj.status}
                    </div>
                    <h3 className="font-display text-base font-semibold">
                      {lang === 'en' ? proj.title : proj.amTitle}
                    </h3>
                    <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
                      {lang === 'en' ? proj.summary : proj.amSummary}
                    </p>
                  </div>

                  <div className={`pt-3 border-t ${borderHairline} flex items-center justify-between gap-2`}>
                    <span className="font-code text-[11px] text-[#A5ADBA] truncate">
                      {proj.stack.join(' · ')}
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        proj.hasCaseStudy
                          ? onNavigate('case-study')
                          : setActiveProjectModal(proj)
                      }
                      className="text-xs font-semibold text-[#6965FF] hover:text-[#3987FF] transition-colors shrink-0 inline-flex items-center gap-1"
                    >
                      View Project
                      <ExternalLink className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  };

  const renderProcessSection = () => (
    <section id="sec-process" className={`${containerMax} ${padX} py-14`}>
      <div className="mb-8">
        <span className="font-code text-[11px] tracking-wider text-[#6965FF] uppercase block mb-2">
          Workflow
        </span>
        <h2
          className={`font-display font-bold tracking-tight ${
            isPhone ? 'text-2xl' : 'text-3xl'
          }`}
        >
          {lang === 'en' ? 'Development Process' : 'የሶፍትዌር ልማት ሂደት'}
        </h2>
      </div>

      <div
        className={`relative grid gap-4 ${
          isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-4'
        }`}
      >
        {isLaptop && (
          <div
            className="absolute top-7 left-6 right-6 h-px bg-[#293142] pointer-events-none"
            aria-hidden="true"
          />
        )}
        {DEVELOPMENT_PROCESS.map((stage) => (
          <div
            key={stage.step}
            className={`relative p-5 rounded-xl border ${bgCard} flex flex-col gap-2.5`}
          >
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 rounded-md bg-[#6965FF]/15 border border-[#6965FF]/40 text-[#6965FF] font-code text-xs font-semibold flex items-center justify-center shrink-0">
                {stage.step}
              </span>
              <h3 className="font-display text-sm font-bold">
                {lang === 'en' ? stage.title : stage.amTitle}
              </h3>
            </div>
            <p className={`text-xs leading-relaxed ${textSecondary}`}>
              {lang === 'en' ? stage.desc : stage.amDesc}
            </p>
          </div>
        ))}
      </div>
    </section>
  );

  const renderWhyChooseUsSection = () => {
    const icons = [Users, ShieldCheck, Cpu, MessageSquare, GitBranch, LifeBuoy];
    return (
      <section
        id="sec-why"
        className={`py-14 border-t ${borderHairline} ${bgSecondary}`}
      >
        <div className={`${containerMax} ${padX}`}>
          <div className="mb-8">
            <span className="font-code text-[11px] tracking-wider text-[#3987FF] uppercase block mb-2">
              Engineering Standards
            </span>
            <h2
              className={`font-display font-bold tracking-tight ${
                isPhone ? 'text-2xl' : 'text-3xl'
              }`}
            >
              {lang === 'en' ? 'Why Choose Us' : 'ለምን መፍትሄ ቴክን ይመርጣሉ'}
            </h2>
          </div>

          <div
            className={`grid gap-4 ${
              isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
            }`}
          >
            {WHY_CHOOSE_US.map((item, idx) => {
              const Icon = icons[idx % icons.length];
              return (
                <div key={item.title} className={`p-5 rounded-xl border ${bgCard}`}>
                  <Icon className="w-4 h-4 text-[#3987FF] mb-3" />
                  <h3 className="font-display text-sm font-semibold">
                    {lang === 'en' ? item.title : item.amTitle}
                  </h3>
                  <p className={`text-xs mt-1.5 leading-relaxed ${textSecondary}`}>
                    {lang === 'en' ? item.desc : item.amDesc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    );
  };

  const scrollWithinDevice = (targetId: string) => {
    if (!scrollRef.current) return;
    const el = scrollRef.current.querySelector(`#${targetId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const openFounderProfile = (founder: FounderProfile) => {
    setFounderDutyTab('daily');
    setActiveFounderModal(founder);
  };

  const renderAboutAndTeamBlock = () => (
    <AboutSection
      mode="home-preview"
      device={device}
      isDark={isDark}
      lang={lang}
      onSelectFounder={openFounderProfile}
      onNavigate={onNavigate}
      onScrollWithinPage={scrollWithinDevice}
    />
  );

  const renderContactFormSection = () => (
    <section
      id="sec-contact"
      className={`py-14 border-t ${borderHairline} ${bgSecondary}`}
    >
      <div className={`${containerMax} ${padX}`}>
        <div
          className={`grid gap-8 items-start ${
            isLaptop ? 'grid-cols-12' : 'grid-cols-1'
          }`}
        >
          <div className={isLaptop ? 'col-span-5 space-y-4' : 'space-y-4'}>
            <span className="font-code text-[11px] tracking-wider text-[#6965FF] uppercase block">
              Project Inquiry
            </span>
            <h2
              className={`font-display font-bold tracking-tight ${
                isPhone ? 'text-2xl' : 'text-3xl'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {lang === 'en' ? "Let's Build Something Great" : 'አብረን ታላቅ ነገር እንገንባ'}
            </h2>
            <p className={`text-xs leading-relaxed ${textSecondary}`}>
              {lang === 'en'
                ? 'Share your project requirements below. Inquiries are validated and logged directly to our backend endpoint.'
                : 'የፕሮጀክት ፍላጎትዎን ከዚህ በታች ያጋሩን። ጥያቄዎች በቀጥታ ወደ ሰርቨራችን ይመዘገባሉ።'}
            </p>

            <div className={`p-4 rounded-xl border space-y-3 ${bgCard}`}>
              <div className="flex items-center gap-2.5 text-xs">
                <MapPin className="w-4 h-4 text-[#6965FF] shrink-0" />
                <span>Addis Ababa, Ethiopia</span>
              </div>
              <div className="flex items-center gap-2.5 text-xs">
                <Mail className="w-4 h-4 text-[#3987FF] shrink-0" />
                <span>info@mefthetech.com</span>
              </div>
              <div className="font-code text-[11px] text-[#A5ADBA] pt-1 border-t border-[#293142]/60">
                POST /api/inquiries · Live validation enabled
              </div>
            </div>
          </div>

          <div className={`${isLaptop ? 'col-span-7' : ''} p-6 rounded-xl border ${bgCard}`}>
            {submittedReceipt ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h3 className="font-display text-lg font-bold">Inquiry Logged</h3>
                <p className={`text-xs max-w-sm mx-auto ${textSecondary}`}>
                  Reference <span className="font-code text-[#F4F6FA]">{submittedReceipt.id}</span> ·{' '}
                  {submittedReceipt.service}. Our engineering team has received your brief.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedReceipt(null);
                    setContactForm({
                      fullName: '',
                      email: '',
                      company: '',
                      service: SERVICES[0].title,
                      budget: '',
                      description: '',
                    });
                  }}
                  className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#6965FF] hover:bg-[#5752F5] text-white"
                >
                  Submit Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleContactSubmit} className="space-y-3.5" noValidate>
                {contactError && (
                  <div className="p-3 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-400">
                    {contactError}
                  </div>
                )}

                <div className={`grid gap-3.5 ${isPhone ? 'grid-cols-1' : 'grid-cols-2'}`}>
                  <div>
                    <label className="text-xs font-medium block mb-1">
                      Full Name <span className="text-[#6965FF]">*</span>
                    </label>
                    <input
                      type="text"
                      value={contactForm.fullName}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, fullName: e.target.value }))
                      }
                      placeholder="Alex Mercer"
                      className={`w-full px-3 py-2 text-xs rounded-lg border outline-none transition-colors focus:border-[#6965FF] ${
                        isDark
                          ? 'bg-[#090B10] border-[#293142] text-[#F4F6FA]'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                    {fieldErrors.fullName && (
                      <p className="text-[11px] text-red-400 mt-1">{fieldErrors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label className="text-xs font-medium block mb-1">
                      Email Address <span className="text-[#6965FF]">*</span>
                    </label>
                    <input
                      type="email"
                      value={contactForm.email}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, email: e.target.value }))
                      }
                      placeholder="name@company.com"
                      className={`w-full px-3 py-2 text-xs rounded-lg border outline-none transition-colors focus:border-[#6965FF] ${
                        isDark
                          ? 'bg-[#090B10] border-[#293142] text-[#F4F6FA]'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                    {fieldErrors.email && (
                      <p className="text-[11px] text-red-400 mt-1">{fieldErrors.email}</p>
                    )}
                  </div>
                </div>

                <div className={`grid gap-3.5 ${isPhone ? 'grid-cols-1' : 'grid-cols-3'}`}>
                  <div>
                    <label className="text-xs font-medium block mb-1">
                      Company <span className={`text-[10px] ${textSecondary}`}>(optional)</span>
                    </label>
                    <input
                      type="text"
                      value={contactForm.company}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, company: e.target.value }))
                      }
                      placeholder="Organization"
                      className={`w-full px-3 py-2 text-xs rounded-lg border outline-none focus:border-[#6965FF] ${
                        isDark
                          ? 'bg-[#090B10] border-[#293142] text-[#F4F6FA]'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    />
                  </div>

                  <div>
                    <label className="text-xs font-medium block mb-1">
                      Service Required <span className="text-[#6965FF]">*</span>
                    </label>
                    <select
                      value={contactForm.service}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, service: e.target.value }))
                      }
                      className={`w-full px-3 py-2 text-xs rounded-lg border outline-none focus:border-[#6965FF] ${
                        isDark
                          ? 'bg-[#090B10] border-[#293142] text-[#F4F6FA]'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title}>
                          {s.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-xs font-medium block mb-1">
                      Budget <span className={`text-[10px] ${textSecondary}`}>(optional)</span>
                    </label>
                    <select
                      value={contactForm.budget}
                      onChange={(e) =>
                        setContactForm((f) => ({ ...f, budget: e.target.value }))
                      }
                      className={`w-full px-3 py-2 text-xs rounded-lg border outline-none focus:border-[#6965FF] ${
                        isDark
                          ? 'bg-[#090B10] border-[#293142] text-[#F4F6FA]'
                          : 'bg-slate-50 border-slate-200 text-slate-900'
                      }`}
                    >
                      <option value="">Select range</option>
                      <option value="Under $10k">Under $10k</option>
                      <option value="$10k – $25k">$10k – $25k</option>
                      <option value="$25k – $50k">$25k – $50k</option>
                      <option value="$50k+">$50k+</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs font-medium block mb-1">
                    Project Description <span className="text-[#6965FF]">*</span>
                  </label>
                  <textarea
                    rows={3}
                    value={contactForm.description}
                    onChange={(e) =>
                      setContactForm((f) => ({ ...f, description: e.target.value }))
                    }
                    placeholder="Outline your scope, target users, and desired timeline..."
                    className={`w-full px-3 py-2 text-xs rounded-lg border outline-none focus:border-[#6965FF] resize-none ${
                      isDark
                        ? 'bg-[#090B10] border-[#293142] text-[#F4F6FA]'
                        : 'bg-slate-50 border-slate-200 text-slate-900'
                    }`}
                  />
                  {fieldErrors.description && (
                    <p className="text-[11px] text-red-400 mt-1">{fieldErrors.description}</p>
                  )}
                </div>

                <button
                  type="submit"
                  disabled={contactSubmitting}
                  className="w-full py-2.5 text-xs font-semibold rounded-lg bg-[#6965FF] hover:bg-[#5752F5] text-white transition-colors disabled:opacity-60"
                >
                  {contactSubmitting ? 'Submitting to API...' : 'Submit Project Inquiry'}
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );

  // ==================== HOMEPAGE ====================
  const renderHomePage = () => (
    <div className="relative">
      {/* Sticky full-page subtle backdrop so the background image carries across Home */}
      <div className="sticky top-0 h-0 overflow-visible pointer-events-none z-0" aria-hidden="true">
        <div className="relative w-full h-[840px] overflow-hidden">
          <img
            src={HOME_HERO_BG}
            alt=""
            className={`w-full h-full object-cover object-center ${
              isDark ? 'opacity-20' : 'opacity-10'
            }`}
          />
          <div
            className="absolute inset-0"
            style={{
              background: isDark
                ? 'linear-gradient(180deg, rgba(9, 11, 16, 0.55) 0%, rgba(9, 11, 16, 0.92) 70%, #090B10 100%)'
                : 'linear-gradient(180deg, rgba(248, 250, 252, 0.72) 0%, rgba(248, 250, 252, 0.94) 70%, #F8FAFC 100%)',
            }}
          />
        </div>
      </div>

      {/* 02. HERO SECTION */}
      <section
        id="sec-hero"
        className={`relative z-10 overflow-hidden border-b ${borderHairline} bg-[#090B10] text-[#F4F6FA]`}
      >
        {/* Full-bleed Home Hero background image */}
        <img
          src={HOME_HERO_BG}
          alt="Software programmer workstation with code editor and mechanical keyboard"
          className="absolute inset-0 w-full h-full object-cover object-center opacity-75 pointer-events-none"
        />

        {/* Directional readability scrim preserving the illuminated interface & hand on the right */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(100deg, rgba(9, 11, 16, 0.92) 0%, rgba(9, 11, 16, 0.76) 48%, rgba(9, 11, 16, 0.35) 100%)',
          }}
        />
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 60% 55% at 20% 35%, rgba(105, 101, 255, 0.16), transparent 65%)',
          }}
        />

        <div
          className={`relative ${containerMax} ${padX} ${
            isPhone ? 'py-12' : isTablet ? 'py-16' : 'py-24'
          }`}
        >
          <div className="max-w-2xl space-y-5 animate-fade-up">
            <div className="font-code text-[11px] tracking-wider text-[#28C5D9]">
              {t.hero.kicker}
            </div>
            <h1
              className={`font-display font-bold tracking-tight leading-[1.08] text-white ${
                isPhone ? 'text-3xl' : isTablet ? 'text-4xl' : 'text-[48px]'
              }`}
              style={{ textWrap: 'balance' }}
            >
              {t.hero.title}
            </h1>
            <p className="text-sm leading-relaxed max-w-xl text-[#F4F6FA]/82">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('quote')}
                className="px-5 py-2.5 text-xs font-semibold rounded-lg bg-[#6965FF] hover:bg-[#5752F5] text-white transition-colors shadow-lg"
              >
                {t.hero.ctaPrimary}
              </button>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="px-5 py-2.5 text-xs font-semibold rounded-lg border border-white/25 bg-[#090B10]/60 backdrop-blur-sm hover:border-[#3987FF] text-white transition-colors"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
            <div className="pt-3 flex flex-wrap items-center gap-x-4 gap-y-1 font-code text-[11px] text-[#A5ADBA]">
              <span>TypeScript · React · Node</span>
              <span>·</span>
              <span className="text-[#28C5D9]">EN / አማ · Responsive</span>
            </div>
          </div>
        </div>
      </section>

      <div className="relative z-10">
        {renderServicesGrid()}
        {renderPortfolioSection(false)}
        {renderProcessSection()}
        {renderWhyChooseUsSection()}
        {renderAboutAndTeamBlock()}
        {renderContactFormSection()}
      </div>
    </div>
  );

  // ==================== FOOTER ====================
  const renderFooter = () => (
    <footer
      id="sec-footer"
      className={`border-t ${borderHairline} ${
        isDark ? 'bg-[#090B10] text-[#A5ADBA]' : 'bg-slate-950 text-slate-400'
      } ${isPhone ? 'pt-10 pb-20' : 'py-12'}`}
    >
      <div className={`${containerMax} ${padX}`}>
        <div
          className={`grid gap-8 ${
            isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-4'
          }`}
        >
          <div className="space-y-3">
            <MeftheLogo size="md" lightText label={t.brand} />
            <p className="text-xs leading-relaxed max-w-xs">{t.slogan}</p>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold text-[#F4F6FA] mb-3">
              Navigation
            </h4>
            <ul className="space-y-2 text-xs">
              {navLinks.map((n) => (
                <li key={n.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(n.id)}
                    className="hover:text-[#F4F6FA] transition-colors"
                  >
                    {n.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-xs font-semibold text-[#F4F6FA] mb-3">
              Services
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES.slice(0, 4).map((s) => (
                <li key={s.id}>
                  <button
                    type="button"
                    onClick={() => setActiveServiceModal(s)}
                    className="hover:text-[#F4F6FA] transition-colors text-left"
                  >
                    {lang === 'en' ? s.title : s.amTitle}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-2 text-xs">
            <h4 className="font-display text-xs font-semibold text-[#F4F6FA] mb-3">
              Contact
            </h4>
            <div>info@mefthetech.com</div>
            <div>Addis Ababa, Ethiopia</div>
            <div className="pt-2 flex items-center gap-3 font-code text-[11px]">
              <a
                href="#sec-contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="hover:text-[#F4F6FA]"
              >
                GitHub
              </a>
              <span>·</span>
              <a
                href="#sec-contact"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('contact');
                }}
                className="hover:text-[#F4F6FA]"
              >
                LinkedIn
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 pt-5 border-t border-[#293142] flex flex-wrap items-center justify-between gap-4 text-[11px] font-code">
          <span>© 2026 Mefthe Tech. All rights reserved.</span>
          <span>From Complex Problems to Smart Solutions.</span>
        </div>
      </div>
    </footer>
  );

  // ==================== DEDICATED PAGES ====================
  const renderCaseStudyPage = () => (
    <div className={`${containerMax} ${padX} py-12 space-y-6`}>
      <button
        type="button"
        onClick={() => onNavigate('portfolio')}
        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6965FF] hover:text-[#3987FF]"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        Back to Projects
      </button>

      <div className={`rounded-2xl border overflow-hidden ${bgCard}`}>
        <img
          src={PORTFOLIO_PROJECTS[0].image}
          alt="EBN Platform architecture preview"
          className="w-full max-h-72 object-cover border-b border-[#293142]"
        />
        <div className="p-6 space-y-2">
          <div className="font-code text-[11px] text-[#3987FF]">
            Case Study · Placeholder / Publication Governance
          </div>
          <h1 className="font-display text-2xl font-bold">EBN Platform (Scope Preview)</h1>
          <p className={`text-xs leading-relaxed max-w-2xl ${textSecondary}`}>
            System architecture and interface design overview. Confidential repository details, client metrics, and production artifacts remain unpublished pending executive sign-off.
          </p>
        </div>
      </div>

      <div className={`grid gap-4 ${isPhone ? 'grid-cols-1' : 'grid-cols-3'}`}>
        {[
          {
            title: 'Approved Public Scope',
            items: ['Platform Role & Overview', 'High-Level UI/UX Blueprint', 'API Contract Governance'],
          },
          {
            title: 'Pending Publication Review',
            items: ['Repository Access', 'Client Outcome Figures', 'Production Telemetry'],
          },
          {
            title: 'Workstream Owners',
            items: ['Fikadu — Executive Approval', 'Hayder & Dawit — Architecture', 'Tesfye — Figma Handoff'],
          },
        ].map((col) => (
          <div key={col.title} className={`p-5 rounded-xl border ${bgCard}`}>
            <h2 className="font-display text-sm font-bold mb-2.5">{col.title}</h2>
            <ul className={`space-y-1.5 text-xs ${textSecondary}`}>
              {col.items.map((i) => (
                <li key={i} className="flex items-center gap-2">
                  <ChevronRight className="w-3.5 h-3.5 text-[#6965FF] shrink-0" />
                  <span>{i}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );

  const renderTeamPage = () => (
    <div className={`${containerMax} ${padX} py-12 space-y-6`}>
      <div>
        <span className="font-code text-[11px] text-[#6965FF] uppercase block mb-2">
          Seven Founders
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">
          Engineering & Product Leadership
        </h1>
      </div>
      <div
        className={`grid gap-5 ${
          isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
        }`}
      >
        {FOUNDERS.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => openFounderProfile(f)}
            className={`group flex flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 hover:-translate-y-1 hover:border-[#6965FF]/70 ${bgCard}`}
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#121722]">
              <img
                src={f.photo}
                alt={`Portrait of ${f.name}, ${f.role}`}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
              />
              <div
                className="absolute inset-0"
                style={{
                  background:
                    'linear-gradient(180deg, rgba(9, 11, 16, 0) 45%, rgba(9, 11, 16, 0.88) 100%)',
                }}
              />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <div className="font-code text-[10px] font-semibold uppercase tracking-[0.14em] text-[#28C5D9] truncate">
                  {lang === 'en' ? f.role : f.amRole}
                </div>
                <h2 className="mt-0.5 font-display text-lg font-bold text-white">
                  {lang === 'en' ? f.name : f.amName}
                </h2>
              </div>
            </div>
            <div className="p-4 flex-1 flex flex-col justify-between gap-3">
              <p className={`text-xs leading-relaxed ${textSecondary}`}>
                {lang === 'en' ? f.focus : f.amFocus}
              </p>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#6965FF] group-hover:text-[#28C5D9] transition-colors">
                <span>View Full Profile</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </button>
        ))}
      </div>
    </div>
  );

  const renderBlogPage = () => (
    <div className={`${containerMax} ${padX} py-12 space-y-6`}>
      <div>
        <span className="font-code text-[11px] text-[#6965FF] uppercase block mb-2">
          Engineering Notes
        </span>
        <h1 className="font-display text-2xl sm:text-3xl font-bold">Insights & Standards</h1>
      </div>
      <div
        className={`grid gap-4 ${
          isPhone ? 'grid-cols-1' : isTablet ? 'grid-cols-2' : 'grid-cols-3'
        }`}
      >
        {BLOG_ARTICLES.map((art) => (
          <div
            key={art.id}
            className={`p-5 rounded-xl border flex flex-col justify-between gap-4 ${bgCard}`}
          >
            <div>
              <div className="font-code text-[11px] text-[#3987FF]">
                {art.category} · {art.readTime}
              </div>
              <h2 className="font-display text-base font-bold mt-2">
                {lang === 'en' ? art.title : art.amTitle}
              </h2>
              <p className={`text-xs mt-2 leading-relaxed ${textSecondary}`}>
                {lang === 'en' ? art.excerpt : art.amExcerpt}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setActiveArticle(art)}
              className="text-xs font-semibold text-[#6965FF] hover:text-[#3987FF] text-left"
            >
              Read Note →
            </button>
          </div>
        ))}
      </div>
    </div>
  );

  const renderQuotePage = () => (
    <div className={`${containerMax} ${padX} py-12 max-w-2xl mx-auto space-y-6`}>
      <div>
        <div className="font-code text-[11px] text-[#6965FF] mb-1">
          Step {quoteStep} of 3 · Project Scoping
        </div>
        <h1 className="font-display text-2xl font-bold">Start a Project</h1>
      </div>

      <div className={`p-6 rounded-xl border ${bgCard}`}>
        {quoteReceiptId ? (
          <div className="py-6 text-center space-y-3">
            <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
            <h2 className="font-display text-lg font-bold">Project Brief Logged</h2>
            <p className={`text-xs ${textSecondary}`}>
              Reference <span className="font-code text-[#F4F6FA]">{quoteReceiptId}</span> ·{' '}
              {quoteData.service}
            </p>
            <button
              type="button"
              onClick={() => {
                setQuoteReceiptId(null);
                setQuoteStep(1);
                onNavigate('home');
              }}
              className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#6965FF] text-white"
            >
              Return Home
            </button>
          </div>
        ) : quoteStep === 1 ? (
          <div className="space-y-4">
            <h2 className="font-display text-sm font-bold">1. Select Service</h2>
            <div className={`grid gap-2.5 ${isPhone ? 'grid-cols-1' : 'grid-cols-2'}`}>
              {SERVICES.map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => setQuoteData((q) => ({ ...q, service: s.title }))}
                  className={`p-3 rounded-lg border text-left text-xs font-semibold transition-colors ${
                    quoteData.service === s.title
                      ? 'border-[#6965FF] bg-[#6965FF]/15 text-[#F4F6FA]'
                      : `${borderHairline} ${textSecondary} hover:border-[#6965FF]/40`
                  }`}
                >
                  {lang === 'en' ? s.title : s.amTitle}
                </button>
              ))}
            </div>
            <div className="flex justify-end">
              <button
                type="button"
                onClick={() => setQuoteStep(2)}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#6965FF] text-white"
              >
                Continue →
              </button>
            </div>
          </div>
        ) : quoteStep === 2 ? (
          <div className="space-y-4">
            <h2 className="font-display text-sm font-bold">2. Platforms & Budget</h2>
            <div className="flex flex-wrap gap-2">
              {['Web Application', 'Mobile Responsive', 'iOS / Android App', 'AI Integration'].map(
                (plat) => {
                  const selected = quoteData.platforms.includes(plat);
                  return (
                    <button
                      key={plat}
                      type="button"
                      onClick={() =>
                        setQuoteData((q) => ({
                          ...q,
                          platforms: selected
                            ? q.platforms.filter((p) => p !== plat)
                            : [...q.platforms, plat],
                        }))
                      }
                      className={`px-3 py-1.5 text-xs rounded-lg border ${
                        selected
                          ? 'bg-[#6965FF] border-[#6965FF] text-white'
                          : `${borderHairline} ${textSecondary}`
                      }`}
                    >
                      {plat}
                    </button>
                  );
                }
              )}
            </div>
            <select
              value={quoteData.budget}
              onChange={(e) => setQuoteData((q) => ({ ...q, budget: e.target.value }))}
              className={`w-full px-3 py-2 text-xs rounded-lg border outline-none ${
                isDark
                  ? 'bg-[#090B10] border-[#293142] text-[#F4F6FA]'
                  : 'bg-slate-50 border-slate-200'
              }`}
            >
              <option value="Under $10k">Under $10k</option>
              <option value="$10k – $25k">$10k – $25k</option>
              <option value="$25k – $50k">$25k – $50k</option>
              <option value="$50k+">$50k+</option>
            </select>
            <div className="flex justify-between">
              <button
                type="button"
                onClick={() => setQuoteStep(1)}
                className={`px-4 py-2 text-xs rounded-lg border ${borderHairline}`}
              >
                ← Back
              </button>
              <button
                type="button"
                onClick={() => setQuoteStep(3)}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#6965FF] text-white"
              >
                Continue →
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <h2 className="font-display text-sm font-bold">3. Contact & Brief</h2>
            {quoteError && (
              <div className="p-2.5 rounded-lg bg-red-500/10 border border-red-500/30 text-xs text-red-400">
                {quoteError}
              </div>
            )}
            <input
              type="text"
              placeholder="Full Name *"
              value={quoteData.fullName}
              onChange={(e) => setQuoteData((q) => ({ ...q, fullName: e.target.value }))}
              className={`w-full px-3 py-2 text-xs rounded-lg border outline-none ${
                isDark ? 'bg-[#090B10] border-[#293142]' : 'bg-slate-50 border-slate-200'
              }`}
            />
            <input
              type="email"
              placeholder="Work Email *"
              value={quoteData.email}
              onChange={(e) => setQuoteData((q) => ({ ...q, email: e.target.value }))}
              className={`w-full px-3 py-2 text-xs rounded-lg border outline-none ${
                isDark ? 'bg-[#090B10] border-[#293142]' : 'bg-slate-50 border-slate-200'
              }`}
            />
            <textarea
              rows={3}
              placeholder="Describe your project goals (10+ characters) *"
              value={quoteData.description}
              onChange={(e) => setQuoteData((q) => ({ ...q, description: e.target.value }))}
              className={`w-full px-3 py-2 text-xs rounded-lg border outline-none resize-none ${
                isDark ? 'bg-[#090B10] border-[#293142]' : 'bg-slate-50 border-slate-200'
              }`}
            />
            <div className="flex justify-between pt-1">
              <button
                type="button"
                onClick={() => setQuoteStep(2)}
                className={`px-4 py-2 text-xs rounded-lg border ${borderHairline}`}
              >
                ← Back
              </button>
              <button
                type="button"
                disabled={quoteSubmitting}
                onClick={handleQuoteSubmit}
                className="px-4 py-2 text-xs font-semibold rounded-lg bg-[#6965FF] text-white disabled:opacity-60"
              >
                {quoteSubmitting ? 'Submitting...' : 'Submit Brief'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <div className={`relative w-full h-full flex flex-col overflow-hidden font-body ${bgPrimary}`}>
      {renderHeader()}

      <main
        ref={scrollRef}
        onScroll={handleScroll}
        className="flex-1 overflow-y-auto studio-scroll"
      >
        {activePage === 'home' && renderHomePage()}
        {activePage === 'services' && renderDedicatedServicespage()}
        {activePage === 'portfolio' && renderPortfolioSection(true)}
        {activePage === 'case-study' && renderCaseStudyPage()}
        {activePage === 'about' && (
          <AboutSection
            mode="full"
            device={device}
            isDark={isDark}
            lang={lang}
            onSelectFounder={openFounderProfile}
            onNavigate={onNavigate}
            onScrollWithinPage={scrollWithinDevice}
          />
        )}
        {activePage === 'team' && renderTeamPage()}
        {activePage === 'blog' && renderBlogPage()}
        {activePage === 'contact' && renderContactFormSection()}
        {activePage === 'quote' && renderQuotePage()}
        {renderFooter()}
      </main>

      {/* Smartphone Fixed Bottom Tab Bar */}
      {isPhone && (
        <nav
          className={`shrink-0 h-14 border-t grid grid-cols-5 items-center px-1 ${
            isDark
              ? 'bg-[#090B10] border-[#293142] text-[#A5ADBA]'
              : 'bg-white border-slate-200 text-slate-500'
          }`}
        >
          {[
            { id: 'home' as SitePageId, label: t.nav.home, icon: Home },
            { id: 'services' as SitePageId, label: t.nav.services, icon: Layers },
            { id: 'portfolio' as SitePageId, label: t.nav.projects, icon: Briefcase },
            { id: 'about' as SitePageId, label: t.nav.about, icon: Zap },
            { id: 'contact' as SitePageId, label: t.nav.contact, icon: MessageSquare },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activePage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.id)}
                className={`flex flex-col items-center justify-center gap-0.5 py-1 text-[10px] font-medium ${
                  active ? 'text-[#6965FF] font-semibold' : ''
                }`}
              >
                <Icon className="w-4 h-4" />
                <span className="truncate max-w-[60px]">{tab.label}</span>
              </button>
            );
          })}
        </nav>
      )}

      {/* Modals */}
      {activeServiceModal && (
        <div
          onClick={() => setActiveServiceModal(null)}
          className="absolute inset-0 z-40 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-xl border p-5 shadow-2xl space-y-4 ${bgCard}`}
          >
            <div className="flex items-start justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-lg bg-[#6965FF]/15 text-[#6965FF] flex items-center justify-center">
                  <ServiceIcon name={activeServiceModal.iconName} className="w-4 h-4" />
                </div>
                <h3 className="font-display text-sm font-bold">
                  {lang === 'en' ? activeServiceModal.title : activeServiceModal.amTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveServiceModal(null)}
                className={`p-1 rounded ${textSecondary}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className={`text-xs leading-relaxed ${textSecondary}`}>
              {lang === 'en' ? activeServiceModal.fullDesc : activeServiceModal.amFullDesc}
            </p>
            <ul className="space-y-1.5">
              {activeServiceModal.deliverables.map((d) => (
                <li key={d} className={`text-xs flex items-center gap-2 ${textSecondary}`}>
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#3987FF] shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setActiveServiceModal(null)}
                className={`px-3 py-1.5 text-xs rounded-lg border ${borderHairline}`}
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setQuoteData((q) => ({ ...q, service: activeServiceModal.title }));
                  setActiveServiceModal(null);
                  onNavigate('quote');
                }}
                className="px-3.5 py-1.5 text-xs font-semibold rounded-lg bg-[#6965FF] text-white"
              >
                Start a Project
              </button>
            </div>
          </div>
        </div>
      )}

      {activeProjectModal && (
        <div
          onClick={() => setActiveProjectModal(null)}
          className="absolute inset-0 z-40 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg rounded-xl border overflow-hidden shadow-2xl ${bgCard}`}
          >
            <img
              src={activeProjectModal.image}
              alt={activeProjectModal.title}
              className="w-full aspect-video object-cover border-b border-[#293142]"
            />
            <div className="p-5 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="font-code text-[11px] text-[#3987FF]">
                    {activeProjectModal.category} · {activeProjectModal.status}
                  </div>
                  <h3 className="font-display text-base font-bold mt-1">
                    {lang === 'en' ? activeProjectModal.title : activeProjectModal.amTitle}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveProjectModal(null)}
                  className={`p-1 rounded ${textSecondary}`}
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className={`text-xs leading-relaxed ${textSecondary}`}>
                {lang === 'en' ? activeProjectModal.summary : activeProjectModal.amSummary}
              </p>
              <div className="font-code text-[11px] text-[#A5ADBA]">
                Stack: {activeProjectModal.stack.join(' · ')}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeFounderModal && (
        <div
          onClick={() => setActiveFounderModal(null)}
          className="absolute inset-0 z-40 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-xl max-h-[88%] overflow-y-auto studio-scroll rounded-2xl border p-5 sm:p-6 shadow-2xl space-y-5 ${bgCard}`}
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3.5">
                <div className="w-14 h-14 rounded-xl overflow-hidden border border-[#293142] shrink-0 bg-[#121722]">
                  <img
                    src={activeFounderModal.photo}
                    alt={lang === 'en' ? activeFounderModal.name : activeFounderModal.amName}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold">
                    {lang === 'en' ? activeFounderModal.name : activeFounderModal.amName}
                  </h3>
                  <div className="text-xs font-medium text-[#3987FF]">
                    {lang === 'en' ? activeFounderModal.role : activeFounderModal.amRole}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setActiveFounderModal(null)}
                className={`p-1.5 rounded-lg border ${borderHairline} ${textSecondary} hover:text-[#F4F6FA]`}
                aria-label="Close founder profile"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Philosophy Quote */}
            <div
              className={`p-3.5 rounded-xl border text-xs italic leading-relaxed ${
                isDark
                  ? 'bg-[#121722] border-[#293142] text-[#F4F6FA]/90'
                  : 'bg-slate-50 border-slate-200 text-slate-700'
              }`}
            >
              “{activeFounderModal.philosophy}”
            </div>

            {/* Biography */}
            <div className="space-y-2">
              <div className="font-code text-[11px] uppercase tracking-wider text-[#28C5D9]">
                Biography
              </div>
              {activeFounderModal.biography.map((para, idx) => (
                <p key={idx} className={`text-xs leading-relaxed ${textSecondary}`}>
                  {para}
                </p>
              ))}
            </div>

            {/* Responsibilities & Decision Making */}
            <div className={`grid gap-4 ${isPhone ? 'grid-cols-1' : 'grid-cols-2'}`}>
              <div className="space-y-2">
                <div className="font-code text-[11px] uppercase tracking-wider text-[#6965FF]">
                  Core Responsibilities
                </div>
                <ul className="space-y-1.5">
                  {activeFounderModal.responsibilities.map((item) => (
                    <li key={item} className={`text-xs flex items-start gap-2 ${textSecondary}`}>
                      <ChevronRight className="w-3.5 h-3.5 text-[#6965FF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-2">
                <div className="font-code text-[11px] uppercase tracking-wider text-[#3987FF]">
                  Decision Authority
                </div>
                <ul className="space-y-1.5">
                  {activeFounderModal.decisionMaking.map((item) => (
                    <li key={item} className={`text-xs flex items-start gap-2 ${textSecondary}`}>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#3987FF] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Operating Cadence Tabs (Daily / Weekly / Monthly) */}
            <div className={`p-3.5 rounded-xl border space-y-3 ${borderHairline} ${bgSecondary}`}>
              <div className="flex items-center justify-between gap-2 flex-wrap">
                <span className="font-code text-[11px] uppercase tracking-wider text-[#A5ADBA]">
                  Operating Cadence
                </span>
                <div className="flex items-center gap-1">
                  {(['daily', 'weekly', 'monthly'] as const).map((tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setFounderDutyTab(tab)}
                      className={`px-2.5 py-1 rounded text-[11px] font-medium capitalize transition-colors ${
                        founderDutyTab === tab
                          ? 'bg-[#6965FF] text-white'
                          : `${textSecondary} hover:text-[#F4F6FA]`
                      }`}
                    >
                      {tab}
                    </button>
                  ))}
                </div>
              </div>
              <ul className="space-y-1.5">
                {activeFounderModal.duties[founderDutyTab].map((duty) => (
                  <li key={duty} className={`text-xs flex items-start gap-2 ${textSecondary}`}>
                    <ChevronRight className="w-3.5 h-3.5 text-[#28C5D9] shrink-0 mt-0.5" />
                    <span>{duty}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Deliverables & Skills */}
            <div className={`pt-3 border-t ${borderHairline} grid gap-3 ${isPhone ? 'grid-cols-1' : 'grid-cols-2'}`}>
              <div>
                <div className="font-code text-[11px] text-[#A5ADBA] mb-1.5">Key Deliverables</div>
                <div className="text-xs font-medium">
                  {activeFounderModal.deliverables.join(' · ')}
                </div>
              </div>
              <div>
                <div className="font-code text-[11px] text-[#A5ADBA] mb-1.5">Core Capabilities</div>
                <div className="text-xs text-[#3987FF]">
                  {activeFounderModal.skills.join(' · ')}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeArticle && (
        <div
          onClick={() => setActiveArticle(null)}
          className="absolute inset-0 z-40 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-lg max-h-[85%] overflow-y-auto studio-scroll rounded-xl border p-5 shadow-2xl space-y-3 ${bgCard}`}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="font-code text-[11px] text-[#3987FF]">
                  {activeArticle.category} · {activeArticle.date}
                </div>
                <h3 className="font-display text-base font-bold mt-1">
                  {lang === 'en' ? activeArticle.title : activeArticle.amTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className={`p-1 rounded ${textSecondary}`}
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className={`space-y-2.5 pt-2 border-t ${borderHairline}`}>
              {activeArticle.body.map((para, i) => (
                <p key={i} className={`text-xs leading-relaxed ${textSecondary}`}>
                  {para}
                </p>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
