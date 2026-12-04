export type DeviceMode = "laptop" | "tablet" | "smartphone" | "all";
export type SiteLanguage = "en" | "am";
export type SiteTheme = "light" | "dark";

export type SitePageId =
  | "home"
  | "about"
  | "services"
  | "portfolio"
  | "case-study"
  | "team"
  | "blog"
  | "contact"
  | "quote";

export interface FounderDuties {
  daily: string[];
  weekly: string[];
  monthly: string[];
}

export interface FounderProfile {
  id: string;
  slug: string;
  name: string;
  amName: string;
  role: string;
  amRole: string;
  photo: string;
  initials: string;
  accent: string;
  focus: string;
  amFocus: string;
  biography: string[];
  roleSummary: string;
  responsibilities: string[];
  duties: FounderDuties;
  decisionMaking: string[];
  deliverables: string[];
  skills: string[];
  philosophy: string;
}

export type ServiceCategory = "engineering" | "ai" | "design";

export interface ServiceItem {
  id: string;
  category: ServiceCategory;
  title: string;
  amTitle: string;
  shortDesc: string;
  amShortDesc: string;
  fullDesc: string;
  amFullDesc: string;
  deliverables: string[];
  amDeliverables: string[];
  idealFor: string;
  amIdealFor: string;
  technologies: string[];
  timeline: string;
  amTimeline: string;
  iconName: "code" | "smartphone" | "terminal" | "cpu" | "palette" | "compass";
}

export interface EngagementModelItem {
  id: string;
  title: string;
  amTitle: string;
  badge: string;
  amBadge: string;
  desc: string;
  amDesc: string;
  bestFor: string;
  amBestFor: string;
}

export interface ServiceFaqItem {
  id: string;
  question: string;
  amQuestion: string;
  answer: string;
  amAnswer: string;
}

export type PortfolioCategory =
  | "Web Apps"
  | "Mobile Apps"
  | "AI & Systems"
  | "UI/UX";

export interface PortfolioProject {
  id: string;
  title: string;
  amTitle: string;
  category: PortfolioCategory;
  amCategory: string;
  status: string;
  amStatus: string;
  year: string;
  clientOrContext: string;
  amClientOrContext: string;
  serviceId: string;
  summary: string;
  amSummary: string;
  challenge: string;
  amChallenge: string;
  solution: string;
  amSolution: string;
  architecture: string[];
  amArchitecture: string[];
  deliverables: string[];
  amDeliverables: string[];
  stack: string[];
  image: string;
  hasCaseStudy?: boolean;
}

export interface BlogArticle {
  id: string;
  title: string;
  amTitle: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  excerpt: string;
  amExcerpt: string;
  body: string[];
}
