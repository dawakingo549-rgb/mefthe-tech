import homeCodeBgImg from '../assets/images/home_programmer_bg_1794750173955.jpg';
import sevenFoundersGroupImg from '../assets/images/mefthe_seven_1f_6m_1794746672850.jpg';
import projectEbnImg from '../assets/images/project_ebn_platform_1794606644079.jpg';
import projectAiImg from '../assets/images/project_ai_automation_1794606645197.jpg';

export type DeviceMode = 'laptop' | 'tablet' | 'smartphone' | 'all';
export type SiteLanguage = 'en' | 'am';
export type SiteTheme = 'light' | 'dark';

export type SitePageId =
  | 'home'
  | 'about'
  | 'services'
  | 'portfolio'
  | 'case-study'
  | 'team'
  | 'blog'
  | 'contact'
  | 'quote';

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

export interface ServiceItem {
  id: string;
  title: string;
  amTitle: string;
  shortDesc: string;
  amShortDesc: string;
  fullDesc: string;
  amFullDesc: string;
  importance: string;
  amImportance: string;
  workflow: string[];
  amWorkflow: string[];
  teamPerformance: string;
  amTeamPerformance: string;
  deliverables: string[];
  iconName: 'code' | 'smartphone' | 'terminal' | 'cpu' | 'palette' | 'compass';
}


export interface PortfolioProject {
  id: string;
  title: string;
  amTitle: string;
  category: 'Web Apps' | 'Mobile Apps' | 'AI & Systems' | 'UI/UX';
  status: string;
  summary: string;
  amSummary: string;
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

export const HOME_HERO_BG = homeCodeBgImg;

export const TEAM_PHOTOS = {
  heroGroup: sevenFoundersGroupImg,
  cultureGroup: sevenFoundersGroupImg,
};

export const COMPANY_STATEMENTS = {
  en: {
    name: 'MEFTHE TECH',
    heroEyebrow: 'About Mefthe Tech',
    heroTitlePrefix: 'Engineering Ideas Into',
    heroTitleAccent: 'Meaningful Technology.',
    heroSubtitle:
      'At Mefthe Tech, we believe technology should solve real problems, simplify complex processes and create opportunities. We are seven founders combining different skills and responsibilities to engineer meaningful digital solutions.',
    brandStatement: 'We Build Technology That Solves Real Problems.',
    tagline: 'Engineering Solutions. Empowering Progress.',
    storyEyebrow: 'Our Story',
    storyTitle: 'Seven people. One ambition.',
    storySubtitle:
      'We came together around a simple belief — that combining engineering, creativity, business understanding and teamwork could produce technology that genuinely matters.',
    storyBody:
      'Mefthe Tech was founded on the idea that real problems deserve real solutions. Seven founders, each with a different responsibility, combined their skills to build useful technology — engineering, design, quality, operations and growth working as one coordinated effort toward a shared mission.',
    mission:
      'Build practical, reliable and innovative software solutions that solve real problems and create value.',
    vision:
      'Become a globally recognized technology company originating from Ethiopia.',
    valuesEyebrow: 'What We Stand For',
    valuesTitle: 'Six values that guide our work',
    valuesSubtitle:
      'The principles behind every decision we make and every solution we build.',
    foundersEyebrow: 'Meet Our Seven Founders',
    foundersTitle: 'The People Behind the Vision',
    foundersSubtitle:
      'Seven Founders. Different Responsibilities. One Shared Mission.',
    cultureEyebrow: 'Teamwork & Company Culture',
    cultureTitle: 'How the seven founders work together',
    cultureSubtitle:
      'Different minds connected by one process and a shared set of principles.',
    cultureBannerCaption:
      'Collaboration is how individual expertise becomes complete solutions.',
    diagramHeading: 'Seven roles, one coordinated effort',
    diagramDesc:
      'Each founder owns a distinct responsibility, but the work only succeeds when the roles connect. Strategy feeds engineering, engineering feeds quality, design shapes experience, operations keeps it sound, and growth brings it to the people who need it.',
    processEyebrow: 'Our Development Process',
    processTitle: 'From understanding to improvement',
    principlesEyebrow: 'Company Principles',
    principlesTitle: 'Six principles we live by',
    closingBadge: 'The Mefthe Tech Team',
    closingTitlePrefix: 'Different Minds. One Mission.',
    closingTitleAccent: 'Building What Matters.',
    closingSubtitle:
      'We bring together different skills and perspectives to engineer solutions that create meaningful value.',
  },
  am: {
    name: 'መፍትሄ ቴክ',
    heroEyebrow: 'ስለ መፍትሄ ቴክ',
    heroTitlePrefix: 'ሃሳቦችን ወደ',
    heroTitleAccent: 'ትርጉም ያለው ቴክኖሎጂ እንቀይራለን።',
    heroSubtitle:
      'በመፍትሄ ቴክ ቴክኖሎጂ እውነተኛ ችግሮችን መፍታት፣ ውስብስብ ሂደቶችን ማቃለል እና አዳዲስ እድሎችን መፍጠር አለበት ብለን እናምናለን። ሰባት መስራቾች በተለያዩ ክህሎቶች እና ኃላፊነቶች በአንድነት እንሰራለን።',
    brandStatement: 'እውነተኛ ችግሮችን የሚፈታ ቴክኖሎጂ እንገነባለን።',
    tagline: 'ምህንድስና መፍትሄዎች። እድገትን ማጎልበት።',
    storyEyebrow: 'ታሪካችን',
    storyTitle: 'ሰባት ሰዎች። አንድ ራዕይ።',
    storySubtitle:
      'ምህንድስናን፣ ፈጠራን፣ የንግድ እውቀትን እና የቡድን ስራን በማቀናጀት ትርጉም ያለው ቴክኖሎጂ መገንባት እንደሚቻል በማመን ተሰባሰብን።',
    storyBody:
      'መፍትሄ ቴክ እውነተኛ ችግሮች እውነተኛ መፍትሄ ይፈልጋሉ በሚል ሃሳብ ተመሰረተ። ሰባት መስራቾች — በምህንድስና፣ በዲዛይን፣ በጥራት ቁጥጥር፣ በኦፕሬሽንስ እና በእድገት — ለአንድ የጋራ ተልዕኮ ተቀናጅተው ይሰራሉ።',
    mission:
      'እውነተኛ ችግሮችን የሚፈቱ እና ተጨባጭ እሴት የሚፈጥሩ አስተማማኝ እና ፈጠራዊ የሶፍትዌር መፍትሄዎችን መገንባት።',
    vision:
      'ከኢትዮጵያ የወጣ በዓለም አቀፍ ደረጃ የሚታወቅ የቴክኖሎጂ ኩባንያ መሆን።',
    valuesEyebrow: 'የምንቆምለት',
    valuesTitle: 'ስራችንን የሚመሩ ስድስት እሴቶች',
    valuesSubtitle: 'በእያንዳንዱ ውሳኔ እና በምንገነባው መፍትሄ ሁሉ የምንከተላቸው መርሆዎች።',
    foundersEyebrow: 'ሰባቱን መስራቾች ይተዋወቁ',
    foundersTitle: 'ከራዕዩ በስተጀርባ ያሉት ሰዎች',
    foundersSubtitle: 'ሰባት መስራቾች። የተለያዩ ኃላፊነቶች። አንድ የጋራ ተልዕኮ።',
    cultureEyebrow: 'የቡድን ስራ እና የኩባንያ ባህል',
    cultureTitle: 'ሰባቱ መስራቾች እንዴት አብረው እንደሚሰሩ',
    cultureSubtitle: 'በአንድ ሂደት እና በጋራ መርሆዎች የተሳሰሩ የተለያዩ አእምሮዎች።',
    cultureBannerCaption: 'ትብብር የግል ክህሎትን ወደ ሙሉ መፍትሄ የሚቀይርበት መንገድ ነው።',
    diagramHeading: 'ሰባት ሚናዎች፣ አንድ የተቀናጀ ጥረት',
    diagramDesc:
      'እያንዳንዱ መስራች የራሱ ግልጽ ኃላፊነት አለው፤ ነገር ግን ስራው የሚሳካው ሚናዎቹ ሲገናኙ ብቻ ነው። ስትራቴጂ ምህንድስናን፣ ምህንድስና ጥራትን፣ ዲዛይን ተሞክሮን ይመራል።',
    processEyebrow: 'የልማት ሂደታችን',
    processTitle: 'ከመረዳት እስከ ቀጣይ መሻሻል',
    principlesEyebrow: 'የኩባንያ መርሆዎች',
    principlesTitle: 'የምንኖርባቸው ስድስት መርሆዎች',
    closingBadge: 'የመፍትሄ ቴክ ቡድን',
    closingTitlePrefix: 'የተለያዩ አእምሮዎች። አንድ ተልዕኮ።',
    closingTitleAccent: 'ዋጋ ያለውን መገንባት።',
    closingSubtitle:
      'ትርጉም ያለው እሴት የሚፈጥሩ መፍትሄዎችን ለመገንባት የተለያዩ ክህሎቶችን እና እይታዎችን አንድ ላይ እናመጣለን።',
  },
};

export const STORY_PILLARS = [
  {
    number: '01',
    title: 'The Idea',
    amTitle: '01. ሃሳቡ',
    description:
      'It started with recognizing real-world problems — processes that were slow, manual or simply unsolved — and a belief that practical technology could change them.',
    amDescription:
      'ቀርፋፋ፣ በእጅ የሚሰሩ ወይም ያልተፈቱ እውነተኛ ችግሮችን በመለየት እና ተግባራዊ ቴክኖሎጂ ሊለውጣቸው ይችላል በሚል እምነት ተጀመረ።',
    iconName: 'lightbulb' as const,
  },
  {
    number: '02',
    title: 'The Team',
    amTitle: '02. ቡድኑ',
    description:
      'Seven founders came together, each bringing a different responsibility — engineering, design, operations, quality and growth — combined into one coordinated effort.',
    amDescription:
      'ሰባት መስራቾች በምህንድስና፣ በዲዛይን፣ በኦፕሬሽንስ፣ በጥራት ቁጥጥር እና በእድገት ዘርፎች በአንድ የተቀናጀ ጥረት ተሰባሰቡ።',
    iconName: 'users' as const,
  },
  {
    number: '03',
    title: 'The Ambition',
    amTitle: '03. ራዕዩ',
    description:
      'The goal is clear: build valuable software, earn trust through reliability, and grow into a recognized technology company that creates lasting value.',
    amDescription:
      'ግቡ ግልጽ ነው፡ ዋጋ ያለው ሶፍትዌር መገንባት፣ በአስተማማኝነት እምነትን ማትረፍ እና ዘላቂ እሴት የሚፈጥር ታዋቂ የቴክኖሎጂ ኩባንያ መሆን።',
    iconName: 'rocket' as const,
  },
];

export const CORE_VALUES = [
  {
    title: 'Innovation',
    amTitle: 'ፈጠራ',
    description:
      'We explore new ideas and approaches to build solutions that stay ahead of real-world needs.',
    amDescription:
      'ከእውነተኛ ፍላጎቶች ቀድመው የሚሄዱ መፍትሄዎችን ለመገንባት አዳዲስ ሃሳቦችን እና አቀራረቦችን እንመረምራለን።',
    iconName: 'sparkles' as const,
  },
  {
    title: 'Integrity',
    amTitle: 'ታማኝነት',
    description:
      'We are honest, transparent and accountable in every commitment we make to clients and each other.',
    amDescription:
      'ለደንበኞቻችን እና እርስ በርሳችን በምንገባው እያንዳንዱ ቃል ታማኝ፣ ግልጽ እና ተጠያቂ ነን።',
    iconName: 'shield' as const,
  },
  {
    title: 'Excellence',
    amTitle: 'ልህቀት',
    description:
      'We hold our work to a high standard, refining every detail until it delivers real quality.',
    amDescription:
      'ስራችንን በከፍተኛ ደረጃ እንይዛለን፤ እውነተኛ ጥራት እስኪያመጣ ድረስ እያንዳንዱን ዝርዝር እናሻሽላለን።',
    iconName: 'award' as const,
  },
  {
    title: 'Collaboration',
    amTitle: 'ትብብር',
    description:
      'We combine different skills and perspectives, knowing shared effort produces stronger outcomes.',
    amDescription:
      'የጋራ ጥረት የተሻለ ውጤት እንደሚያመጣ በማወቅ የተለያዩ ክህሎቶችን እና እይታዎችን እናቀናጃለን።',
    iconName: 'users' as const,
  },
  {
    title: 'Ownership',
    amTitle: 'ባለቤትነት',
    description:
      'We take responsibility for our work end to end, from first idea to delivered result.',
    amDescription:
      'ከመጀመሪያው ሃሳብ እስከ መጨረሻው ውጤት ድረስ ለስራችን ሙሉ ኃላፊነት እንወስዳለን።',
    iconName: 'check' as const,
  },
  {
    title: 'Continuous Learning',
    amTitle: 'ቀጣይነት ያለው መማር',
    description:
      'We keep learning, improving and adapting so our solutions grow with the problems they solve.',
    amDescription:
      'መፍትሄዎቻችን ከሚፈቱት ችግር ጋር አብረው እንዲያድጉ ሁሌም እንማራለን እና እናሻሽላለን።',
    iconName: 'refresh' as const,
  },
];

export const ABOUT_PROCESS_STEPS = [
  {
    step: '01',
    title: 'Understand',
    amTitle: 'መረዳት',
    description: 'We listen to the real problem and define what success looks like.',
    amDescription: 'እውነተኛውን ችግር በጥልቀት እንሰማለን እና ስኬት ምን እንደሚመስል እንገልጻለን።',
  },
  {
    step: '02',
    title: 'Research',
    amTitle: 'ጥናት',
    description: 'We study the context, users and constraints before building anything.',
    amDescription: 'ማንኛውንም ነገር ከመገንባታችን በፊት አውዱን፣ ተጠቃሚዎችን እና ወሰኖችን እናጠናለን።',
  },
  {
    step: '03',
    title: 'Design',
    amTitle: 'ዲዛይን',
    description: 'We shape the experience through research, wireframes and prototypes.',
    amDescription: 'በጥናት፣ በዋየርፍሬም እና በፕሮቶታይፕ የተጠቃሚውን ተሞክሮ እንቀርጻለን።',
  },
  {
    step: '04',
    title: 'Engineer',
    amTitle: 'ምህንድስና',
    description: 'We build reliable systems with clean architecture and tested code.',
    amDescription: 'በንጹህ አርክቴክቸር እና በተፈተሸ ኮድ አስተማማኝ ስርዓቶችን እንገነባለን።',
  },
  {
    step: '05',
    title: 'Test',
    amTitle: 'ሙከራ',
    description: 'We verify quality, security and reliability before anything ships.',
    amDescription: 'ማንኛውም ስርዓት ከመለቀቁ በፊት ጥራቱን፣ ደህንነቱን እና አስተማማኝነቱን እናረጋግጣለን።',
  },
  {
    step: '06',
    title: 'Deliver',
    amTitle: 'ማቅረብ',
    description: 'We ship working solutions that create measurable value.',
    amDescription: 'ተጨባጭ እሴት የሚፈጥሩ የሚሰሩ መፍትሄዎችን እናቀርባለን።',
  },
  {
    step: '07',
    title: 'Improve',
    amTitle: 'ማሻሻል',
    description: 'We learn from each release and refine the solution over time.',
    amDescription: 'ከእያንዳንዱ ልቀት እንማራለን እና መፍትሄውን በጊዜ ሂደት እናዳብራለን።',
  },
];

export const COMPANY_PRINCIPLES = [
  {
    title: 'Ownership',
    amTitle: 'ባለቤትነት',
    description: 'Every founder owns their domain and the outcomes it produces.',
    amDescription: 'እያንዳንዱ መስራች የራሱን ዘርፍ እና የሚያመጣውን ውጤት በባለቤትነት ይይዛል።',
  },
  {
    title: 'Execution',
    amTitle: 'ተግባራዊነት',
    description: 'We turn plans into working software through disciplined delivery.',
    amDescription: 'በተደራጀ አፈጻጸም እቅዶችን ወደሚሰራ ሶፍትዌር እንቀይራለን።',
  },
  {
    title: 'Collaboration',
    amTitle: 'ትብብር',
    description: 'Seven roles align around one mission through clear communication.',
    amDescription: 'ሰባት ሚናዎች በግልጽ ግንኙነት በአንድ ተልዕኮ ዙሪያ ይሰለፋሉ።',
  },
  {
    title: 'Quality',
    amTitle: 'ጥራት',
    description: 'Reliability is built in, not bolted on, across every release.',
    amDescription: 'አስተማማኝነት በእያንዳንዱ ስሪት ውስጥ ከመሠረቱ አብሮ ይገነባል።',
  },
  {
    title: 'Accountability',
    amTitle: 'ተጠያቂነት',
    description: 'We measure progress honestly and stand behind what we ship.',
    amDescription: 'እድገታችንን በታማኝነት እንለካለን እና በምንሰራው ስራ እንቆማለን።',
  },
  {
    title: 'Continuous Learning',
    amTitle: 'ቀጣይ መማር',
    description: 'We treat every project as a chance to improve how we work.',
    amDescription: 'እያንዳንዱን ፕሮጀክት የአሰራር ጥራታችንን የምናሻሽልበት እድል አድርገን እንወስዳለን።',
  },
];

export const FOUNDERS: FounderProfile[] = [
  {
    id: 'fikadu',
    slug: 'fikadu',
    name: 'Fikadu',
    amName: 'ፍቃዱ',
    role: 'CEO & Solutions Architect',
    amRole: 'ዋና ሥራ አስፈጻሚ / ሶሉሽንስ አርክቴክት',
    photo: '/images/founders/fikadu.jpg',
    initials: 'FK',
    accent: '#6965FF',
    focus: 'Company strategy, founder leadership, business development, client requirements and solution planning.',
    amFocus: 'የኩባንያው አቅጣጫ፣ የመስራቾች አመራር፣ የቴክኒክ መስፈርቶች ማጽደቅ እና የመጨረሻ ውሳኔ።',
    biography: [
      'Fikadu serves as Chief Executive Officer and Solutions Architect at Mefthe Tech, bridging client needs with coherent software strategy and team execution.',
      'He coordinates the seven founders, oversees business development and partnerships, and ensures every technical commitment solves a real operational problem.',
    ],
    roleSummary:
      'Leads company strategy, coordinates founders, manages business development, identifies opportunities, understands client requirements and guides solution planning.',
    responsibilities: [
      'Lead company strategy and long-term direction',
      'Coordinate and align the seven founders',
      'Manage business development and partnerships',
      'Identify new opportunities and markets',
      'Understand and translate client requirements into solution plans',
    ],
    duties: {
      daily: [
        'Review priorities and progress with the founders',
        'Respond to client and partner communications',
        'Make quick strategic decisions on active work',
      ],
      weekly: [
        'Lead the founders coordination meeting',
        'Review the business development pipeline',
        'Assess new opportunities and align team priorities',
      ],
      monthly: [
        'Strategic planning and progress reviews against goals',
        'Develop partnerships and proposals',
        'Review company direction and resource allocation',
      ],
    },
    decisionMaking: [
      'Sets company strategy and long-term direction',
      'Decides which opportunities and partnerships to pursue',
      'Prioritizes initiatives and allocates resources',
      'Approves go/no-go on proposals and commitments',
    ],
    deliverables: ['Strategic plans', 'Client proposals & specs', 'Executive scope sign-off'],
    skills: [
      'Strategic Planning',
      'Business Development',
      'Solutions Architecture',
      'Client Requirements Analysis',
      'Team Leadership',
    ],
    philosophy:
      'Technology earns its place only when it solves a real problem. My role is to make sure every solution we build starts from a genuine need and ends with measurable value.',
  },
  {
    id: 'hayder',
    slug: 'hayder',
    name: 'Hayder',
    amName: 'ሃይደር',
    role: 'CTO & Backend Engineer',
    amRole: 'ሲቲኦ / ባክኤንድ ኢንጂነር',
    photo: '/images/founders/hayder.jpg',
    initials: 'HY',
    accent: '#3987FF',
    focus: 'Technical leadership, system architecture, backend development, APIs, databases and technical quality.',
    amFocus: 'የባክኤንድ መዋቅር፣ የዳታቤዝ እና API ውሎች፣ የቅጽ አያያዝ እና የሰርቨር ደህንነት።',
    biography: [
      'Hayder is the technical backbone of Mefthe Tech. As CTO & Backend Engineer, he leads system architecture and backend development, designing reliable, scalable systems and the APIs and databases that power them.',
      'He owns technical quality across the stack — from authentication and security to code reviews and scalability — ensuring every platform stays dependable as it grows.',
    ],
    roleSummary:
      'Leads architecture, backend systems, databases, APIs, authentication, code reviews, security and scalability.',
    responsibilities: [
      'Lead system architecture and technical direction',
      'Design and build backend systems and databases',
      'Develop APIs and authentication',
      'Conduct code reviews and uphold technical quality',
      'Ensure security and scalability across systems',
    ],
    duties: {
      daily: [
        'Review and merge code through pull requests',
        'Build and maintain backend services and APIs',
        'Investigate and resolve technical issues',
      ],
      weekly: [
        'Conduct architecture and code reviews',
        'Plan database and API design for upcoming features',
        'Review security and performance of systems',
      ],
      monthly: [
        'Evaluate architecture and scalability',
        'Update technical documentation',
        'Set technical standards and quality benchmarks',
      ],
    },
    decisionMaking: [
      'Sets technical architecture and standards',
      'Chooses technologies, tools and infrastructure',
      'Approves code through review before release',
      'Decides on security and scalability approaches',
    ],
    deliverables: ['Backend systems', 'REST APIs & schemas', 'Technical documentation'],
    skills: [
      'System Architecture',
      'Backend Development',
      'API Design',
      'Databases',
      'Authentication & Security',
      'Scalability',
    ],
    philosophy:
      'Reliable systems are built on clear architecture and disciplined review. I protect quality at the foundation so everything built on top can be trusted.',
  },
  {
    id: 'dawit',
    slug: 'dawit',
    name: 'Dawit',
    amName: 'ዳዊት',
    role: 'Frontend Engineer',
    amRole: 'ፍሮንትኤንድ ኢንጂነር',
    photo: '/images/founders/dawit.jpg',
    initials: 'DW',
    accent: '#28C5D9',
    focus: 'Responsive interfaces, frontend development, API integration and user-facing applications.',
    amFocus: 'የፍሮንትኤንድ ግንባታ፣ የሞባይልና ዴስክቶፕ ምላሽ ሰጪ ዲዛይን፣ የአማርኛ/እንግሊዝኛ ቋንቋ መቀየሪያ።',
    biography: [
      'Dawit turns designs and ideas into the interfaces people actually use. As Frontend Engineer, he builds responsive, accessible interfaces and reusable components, integrating APIs to bring user-facing applications to life.',
      'He focuses on performance, accessibility and clean interaction, making sure the experience is fast and usable across laptop, tablet, and smartphone viewports.',
    ],
    roleSummary:
      'Builds responsive interfaces, reusable components, API integrations and frontend features; improves performance and accessibility.',
    responsibilities: [
      'Build responsive, accessible user interfaces',
      'Develop reusable frontend components',
      'Integrate APIs and backend services',
      'Implement frontend features and interactions',
      'Improve frontend performance and accessibility',
    ],
    duties: {
      daily: [
        'Build and refine user interfaces and components',
        'Integrate APIs and resolve frontend issues',
        'Ensure interfaces work across devices',
      ],
      weekly: [
        'Implement planned frontend features',
        'Review interface performance and accessibility',
        'Coordinate with design on UI details',
      ],
      monthly: [
        'Refine the component library and patterns',
        'Audit performance and accessibility',
        'Plan frontend improvements with the team',
      ],
    },
    decisionMaking: [
      'Chooses frontend implementation approaches',
      'Decides component structure and reuse patterns',
      'Determines performance and accessibility trade-offs',
      'Selects frontend tooling within technical standards',
    ],
    deliverables: ['Working interfaces', 'Reusable UI components', 'EN/AM & theme engine'],
    skills: [
      'Responsive Interfaces',
      'Reusable Components',
      'API Integration',
      'Frontend Performance',
      'Accessibility',
    ],
    philosophy:
      'An interface should feel effortless. I build for the person using it — fast, clear and accessible on every device.',
  },
  {
    id: 'tesfaye',
    slug: 'tesfaye',
    name: 'Tesfaye',
    amName: 'ተስፋዬ',
    role: 'UI/UX & Product Designer',
    amRole: 'ዩአይ/ዩኤክስ እና ፕሮዳክት ዲዛይነር',
    photo: '/images/founders/tesfaye.jpg',
    initials: 'TS',
    accent: '#6965FF',
    focus: 'User research, wireframes, prototypes, interface design and usability.',
    amFocus: 'የዘጠኝ ገጽ ሳይትማፕ፣ የተጠቃሚ ጉዞ፣ የዲዛይን ስርዓት እና የፊግማ ርክክብ።',
    biography: [
      'Tesfaye shapes how every Mefthe Tech product feels. As UI/UX & Product Designer, he leads user research, wireframes and prototypes, translating insight into interfaces that are intuitive and usable.',
      'He owns interface design and usability, working closely with engineering to make sure what ships matches the precision of what was designed.',
    ],
    roleSummary:
      'Conducts user research, creates wireframes and prototypes, designs interfaces and improves usability.',
    responsibilities: [
      'Conduct user research and gather insights',
      'Create wireframes and interactive prototypes',
      'Design clean, usable interfaces',
      'Improve usability across products',
      'Define design specifications for engineering',
    ],
    duties: {
      daily: [
        'Design and refine interfaces and screens',
        'Create wireframes and prototypes',
        'Review usability with the team',
      ],
      weekly: [
        'Plan and conduct user research',
        'Produce design specifications for engineering',
        'Iterate on prototypes from feedback',
      ],
      monthly: [
        'Review design consistency across products',
        'Update design system and patterns',
        'Plan product design direction',
      ],
    },
    decisionMaking: [
      'Defines interface and experience direction',
      'Chooses design patterns and usability approaches',
      'Decides design specifications handed to engineering',
      'Prioritizes research and usability improvements',
    ],
    deliverables: ['UI/UX designs', 'Interactive prototypes', 'Design system specs'],
    skills: [
      'User Research',
      'Wireframing',
      'Prototyping',
      'Interface Design',
      'Usability',
      'Design Specifications',
    ],
    philosophy:
      'Good design is invisible — it just works. I start from real users and design experiences that feel obvious, clear and human.',
  },
  {
    id: 'samuel',
    slug: 'samuel',
    name: 'Samuel',
    amName: 'ሳሙኤል',
    role: 'Operations & Finance Manager',
    amRole: 'ኦፕሬሽንስ እና ፋይናንስ አስተዳዳሪ',
    photo: '/images/founders/samuel.jpg',
    initials: 'SM',
    accent: '#3987FF',
    focus: 'Budgets, financial records, expense tracking, reporting and company operations.',
    amFocus: 'የፕሮጀክት ክትትል፣ የመስራቾች ቅንጅት፣ የዶሜይንና ሆስቲንግ ግምገማ እና የጊዜ ሰሌዳ አስተዳደር።',
    biography: [
      'Samuel keeps Mefthe Tech running soundly. As Operations & Finance Manager, he oversees budgets, financial records and expense tracking, and produces the reporting that keeps the company accountable and on plan.',
      'He manages day-to-day operations and resources, ensuring the business foundation is as reliable as the engineering.',
    ],
    roleSummary:
      'Manages budgets, financial records, income, expenses, project costs, reporting and resources.',
    responsibilities: [
      'Manage budgets and financial records',
      'Track income, expenses and project costs',
      'Produce financial reporting',
      'Oversee company operations and resources',
      'Support operational planning',
    ],
    duties: {
      daily: [
        'Track expenses and update financial records',
        'Manage day-to-day operations and resources',
        'Process invoices and payments',
      ],
      weekly: [
        'Review income and expenses against budget',
        'Track project costs and resources',
        'Prepare operational updates',
      ],
      monthly: [
        'Produce financial reports and budgets',
        'Review project costs and profitability',
        'Plan operations and resource allocation',
      ],
    },
    decisionMaking: [
      'Sets and manages budgets',
      'Approves expenses and resource allocation',
      'Decides operational priorities',
      'Advises on financial feasibility of initiatives',
    ],
    deliverables: ['Budgets & trackers', 'Financial reports', 'Operational launch plans'],
    skills: [
      'Budget Management',
      'Financial Records',
      'Expense Tracking',
      'Financial Reporting',
      'Operations Management',
    ],
    philosophy:
      "Clarity in numbers creates confidence in decisions. I keep the company's foundations sound so the team can build with certainty.",
  },
  {
    id: 'naoli',
    slug: 'naoli',
    name: 'Naoli',
    amName: 'ናኦሊ',
    role: 'Quality Assurance & Cybersecurity',
    amRole: 'ጥራት ቁጥጥር እና ሳይበር ደህንነት',
    photo: '/images/founders/naoli.jpg',
    initials: 'NL',
    accent: '#28C5D9',
    focus: 'Software testing, bug tracking, security checks and product reliability.',
    amFocus: 'የመሳሪያዎች ጥራት ፍተሻ፣ የተደራሽነት እና ንፅፅር ማረጋገጫ፣ የደህንነት ፍተሻ እና የመልቀቂያ ፈቃድ።',
    biography: [
      'Naoli protects the quality and trustworthiness of everything Mefthe Tech ships. As Quality Assurance & Cybersecurity lead, he prepares test plans, tests features, tracks bugs and runs regression and security checks.',
      'He verifies fixes and assesses releases, making sure products are reliable, accessible, and secure before they reach users.',
    ],
    roleSummary:
      'Prepares test plans, tests features, identifies bugs, conducts regression and security checks, verifies fixes and assesses releases.',
    responsibilities: [
      'Prepare test plans and test cases',
      'Test features and identify bugs',
      'Conduct regression and security checks',
      'Verify fixes and assess release readiness',
      'Uphold product reliability',
    ],
    duties: {
      daily: [
        'Test new features and log bugs',
        'Verify fixes from engineering',
        'Run security checks on active work',
      ],
      weekly: [
        'Execute regression tests',
        'Update test plans and test cases',
        'Review security findings with the team',
      ],
      monthly: [
        'Assess release readiness and quality',
        'Produce quality reports',
        'Review and improve testing processes',
      ],
    },
    decisionMaking: [
      'Defines test plans and quality criteria',
      'Decides bug severity and priority',
      'Approves or blocks release readiness',
      'Sets security check requirements',
    ],
    deliverables: ['Test cases & QA matrix', 'Security audit checks', 'Quality reports'],
    skills: [
      'Software Testing',
      'Bug Tracking',
      'Regression Testing',
      'Security Checks',
      'Release Assessment',
    ],
    philosophy:
      'Trust is earned through reliability. I test not to find fault, but to make sure what we deliver is secure, stable and worthy of confidence.',
  },
  {
    id: 'frihewot',
    slug: 'frihewot',
    name: 'Frihewot',
    amName: 'ፍሬሕይወት',
    role: 'Sales & Digital Marketing',
    amRole: 'ሽያጭ እና ዲጂታል ማርኬቲንግ',
    photo: '/images/founders/frihewot.jpg',
    initials: 'FH',
    accent: '#6965FF',
    focus: 'Market research, lead generation, sales, marketing campaigns and customer relationships.',
    amFocus: 'የኩባንያው የሕዝብ ገጽታ፣ የድረ-ገጽ ጽሑፍ ዝግጅት፣ ማህበራዊ ሚዲያ እና የደንበኛ ጥያቄዎች ክትትል።',
    biography: [
      "Frihewot connects Mefthe Tech's solutions to the people who need them. As Sales & Digital Marketing lead, she drives market research, lead generation and sales, and runs the campaigns that tell the company's story.",
      'She manages customer relationships, ensuring clients are understood and supported from first inquiry to long-term partnership.',
    ],
    roleSummary:
      'Researches markets, generates leads, manages sales opportunities, campaigns, content and client relationships.',
    responsibilities: [
      'Conduct market research',
      'Generate and manage leads',
      'Manage sales opportunities',
      'Run marketing campaigns and content',
      'Build and maintain customer relationships',
    ],
    duties: {
      daily: [
        'Manage leads and sales conversations',
        'Create and schedule marketing content',
        'Respond to customer inquiries',
      ],
      weekly: [
        'Run marketing campaigns',
        'Review lead pipeline and sales progress',
        'Engage with customers and prospects',
      ],
      monthly: [
        'Conduct market research and analysis',
        'Produce sales reports',
        'Plan marketing and growth strategy',
      ],
    },
    decisionMaking: [
      'Defines marketing and campaign direction',
      'Prioritizes leads and sales opportunities',
      'Decides content and channel strategy',
      'Manages customer relationship approach',
    ],
    deliverables: ['Lead pipeline', 'Marketing campaigns', 'Sales & outreach reports'],
    skills: [
      'Market Research',
      'Lead Generation',
      'Sales Management',
      'Marketing Campaigns',
      'Customer Relationships',
    ],
    philosophy:
      'Great products deserve to be found. I connect real solutions to the people who need them, building relationships that last beyond the sale.',
  },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-dev',
    title: 'Web Development',
    amTitle: 'የድረ-ገጽ ልማት',
    shortDesc: 'Professional, responsive and high-performance websites and web applications.',
    amShortDesc: 'ዘመናዊ፣ ፈጣን እና ምላሽ ሰጪ ድረ-ገጾች እና የዌብ መተግበሪያዎች።',
    fullDesc: 'We design and develop modern websites, business platforms, portals and web applications that combine strong design, performance, accessibility and scalable architecture.',
    amFullDesc: 'ዘመናዊ ድረ-ገጾች፣ የንግድ መድረኮች፣ ፖርታሎች እና የዌብ መተግበሪያዎችን በጥራት፣ በፍጥነት እና በተጠቃሚ ተሞክሮ እንገነባለን።',
    importance: 'A professional website helps organizations build credibility, reach new customers, communicate effectively and deliver services digitally. It provides a central platform for information, business operations and customer interaction.',
    amImportance: 'ድረ-ገጽ ድርጅቶች ታማኝነትን እንዲገነቡ፣ አዲስ ደንበኞችን እንዲያገኙ፣ መረጃን እንዲያስተላልፉ እና አገልግሎቶቻቸውን በዲጂታል እንዲያቀርቡ ያግዛል።',
    workflow: [
      'Requirement discovery and audience analysis',
      'Information architecture and website planning',
      'UI/UX design and responsive layouts',
      'Frontend and backend development',
      'API integration and content implementation',
      'Testing, accessibility and performance optimization',
      'Deployment, documentation and support'
    ],
    amWorkflow: [
      'የፍላጎት ጥናት እና የተጠቃሚ ትንተና',
      'የድረ-ገጽ መዋቅር እና እቅድ',
      'UI/UX ዲዛይን እና ምላሽ ሰጪ አቀማመጥ',
      'Frontend እና Backend ልማት',
      'API ማገናኘት እና የይዘት ማስገባት',
      'ሙከራ፣ ተደራሽነት እና የፍጥነት ማሻሻያ',
      'ማስጀመር፣ ሰነድ እና ድጋፍ'
    ],
    teamPerformance: 'Our team combines design, frontend engineering, backend development and quality testing. We build structured, maintainable solutions, validate functionality across devices and browsers, and work through feedback to improve the final product.',
    amTeamPerformance: 'ቡድናችን ዲዛይን፣ Frontend፣ Backend እና የጥራት ሙከራን በማቀናጀት የተደራጀ ኮድ፣ በተለያዩ መሳሪያዎች ሙከራ እና በደንበኛ ግብረመልስ ላይ የተመሰረተ ማሻሻያ ያደርጋል።',
    deliverables: ['Responsive Website', 'Web Application', 'API Integrations', 'SEO and Performance Optimization', 'Deployment and Documentation'],
    iconName: 'code',
  },
  {
    id: 'mobile-apps',
    title: 'Mobile Application Development',
    amTitle: 'የሞባይል መተግበሪያ ልማት',
    shortDesc: 'Modern Android and iOS application development.',
    amShortDesc: 'ዘመናዊ የአንድሮይድ እና አይኦኤስ ሞባይል መተግበሪያዎች።',
    fullDesc: 'We create mobile applications that help businesses connect with customers, simplify operations and provide accessible digital services on mobile devices.',
    amFullDesc: 'ንግዶች ከደንበኞች ጋር እንዲገናኙ፣ የሥራ ሂደቶችን እንዲያቀልሉ እና ዲጂታል አገልግሎቶችን በሞባይል እንዲያቀርቡ የሚያግዙ መተግበሪያዎችን እንገነባለን።',
    importance: 'Mobile applications make services more accessible, enable timely communication, support digital transactions and help organizations serve users wherever they are.',
    amImportance: 'የሞባይል መተግበሪያዎች አገልግሎቶችን በቀላሉ ለመድረስ፣ ፈጣን ግንኙነት ለማድረግ፣ ዲጂታል ግብይቶችን ለማከናወን እና ተጠቃሚዎችን በተሻለ ሁኔታ ለማገልገል ያግዛሉ።',
    workflow: [
      'Mobile requirements and user research',
      'Platform and technology selection',
      'Mobile interface and navigation design',
      'Application development and API integration',
      'Device compatibility and usability testing',
      'Release preparation and deployment',
      'Maintenance and version updates'
    ],
    amWorkflow: [
      'የሞባይል ፍላጎት እና የተጠቃሚ ጥናት',
      'የመድረክ እና የቴክኖሎጂ ምርጫ',
      'የሞባይል አቀማመጥ እና አሰሳ ዲዛይን',
      'የመተግበሪያ ልማት እና API ማገናኘት',
      'የመሳሪያ ተስማሚነት እና የአጠቃቀም ሙከራ',
      'የማስጀመር ዝግጅት እና ማሰማራት',
      'ጥገና እና የስሪት ማሻሻያ'
    ],
    teamPerformance: 'Our developers and designers work together to deliver mobile-first experiences, practical navigation, reliable data handling and compatibility testing across supported devices.',
    amTeamPerformance: 'የልማት እና ዲዛይን ቡድናችን ለሞባይል የተመቻቸ አቀማመጥ፣ ቀላል አሰሳ፣ አስተማማኝ የዳታ አያያዝ እና በተለያዩ መሳሪያዎች ሙከራ ያደርጋል።',
    deliverables: ['Android and iOS Apps', 'Mobile UI/UX', 'API Integration', 'Device Testing', 'Release Support'],
    iconName: 'smartphone',
  },
  {
    id: 'custom-software',
    title: 'Custom Software Development',
    amTitle: 'ብጁ ሶፍትዌር ልማት',
    shortDesc: 'Tailored software solutions designed around business requirements.',
    amShortDesc: 'በንግድዎ ልዩ ፍላጎት መሠረት የሚዘጋጁ የሶፍትዌር መፍትሄዎች።',
    fullDesc: 'We develop tailored software platforms, management systems, internal tools and business applications that support unique operational requirements.',
    amFullDesc: 'ለድርጅቶች ልዩ የሥራ ፍላጎቶች የሚስማሙ የማኔጅመንት ሲስተሞች፣ የንግድ መተግበሪያዎች እና የሥራ መድረኮችን እንገነባለን።',
    importance: 'Off-the-shelf tools may not fit every organization. Custom software can organize complex processes, improve visibility, reduce repetitive tasks and support the way an organization actually works.',
    amImportance: 'የተዘጋጁ ሶፍትዌሮች ሁሉንም ድርጅቶች ላይስማሙ ይችላሉ። ብጁ ሶፍትዌር የሥራ ሂደቶችን ለማደራጀት፣ ቁጥጥርን ለማሻሻል እና ተደጋጋሚ ሥራዎችን ለማቀላጠፍ ያግዛል።',
    workflow: [
      'Business process assessment',
      'System requirements and role analysis',
      'Database and system architecture design',
      'Software module development',
      'Integration and automated testing',
      'User acceptance testing and training',
      'Deployment and technical support'
    ],
    amWorkflow: [
      'የንግድ ሂደት ግምገማ',
      'የሲስተም ፍላጎት እና የተጠቃሚ ሚና ትንተና',
      'የዳታቤዝ እና የሲስተም አርክቴክቸር ዲዛይን',
      'የሶፍትዌር ሞጁል ልማት',
      'ውህደት እና የራስ-ሰር ሙከራ',
      'የተጠቃሚ ማረጋገጫ ሙከራ እና ስልጠና',
      'ማስጀመር እና የቴክኒክ ድጋፍ'
    ],
    teamPerformance: 'We structure software into manageable modules, define user permissions, validate business rules and document important system decisions. Our team focuses on reliability, maintainability and alignment with business processes.',
    amTeamPerformance: 'ቡድናችን ሶፍትዌሩን በተደራጁ ሞጁሎች ይገነባል፣ የተጠቃሚ ፈቃዶችን ያዘጋጃል፣ የንግድ ደንቦችን ይፈትሻል እና የሲስተም ሰነድ ያዘጋጃል።',
    deliverables: ['Business Management Systems', 'Custom Dashboards', 'Database Architecture', 'Role-Based Access', 'Documentation and Training'],
    iconName: 'terminal',
  },
  {
    id: 'ai-automation',
    title: 'AI Integration and Automation',
    amTitle: 'የኤአይ ውህደት እና አውቶሜሽን',
    shortDesc: 'Intelligent AI-powered solutions and business process automation.',
    amShortDesc: 'ብልህ የኤአይ መፍትሄዎች እና የሥራ ሂደት አውቶሜሽን።',
    fullDesc: 'We integrate AI capabilities and automation into business workflows through intelligent assistants, document processing, information retrieval and task automation.',
    amFullDesc: 'ብልህ ረዳቶች፣ የሰነድ ማቀናበር፣ የመረጃ ፍለጋ እና የሥራ አውቶሜሽንን በማቀናጀት ዘመናዊ የኤአይ መፍትሄዎችን እንገነባለን።',
    importance: 'AI and automation can help organizations reduce repetitive work, organize information, improve service responsiveness and support informed decisions. Proper validation and human oversight remain essential.',
    amImportance: 'ኤአይ እና አውቶሜሽን ተደጋጋሚ ሥራዎችን ለመቀነስ፣ መረጃን ለማደራጀት፣ የአገልግሎት ፍጥነትን ለማሻሻል እና የተሻለ ውሳኔ ለመደገፍ ያግዛሉ።',
    workflow: [
      'Identify automation opportunities',
      'Analyze data and workflow requirements',
      'Design AI integration and safeguards',
      'Build assistants, pipelines or automations',
      'Validate outputs and test edge cases',
      'Integrate with existing business systems',
      'Monitor performance and refine'
    ],
    amWorkflow: [
      'የአውቶሜሽን ዕድሎችን መለየት',
      'የዳታ እና የሥራ ፍሰት ፍላጎት ትንተና',
      'የኤአይ ውህደት እና የደህንነት እቅድ',
      'ረዳቶችን፣ ፓይፕላይኖችን ወይም አውቶሜሽኖችን መገንባት',
      'ውጤቶችን ማረጋገጥ እና ሙከራ',
      'ከነባር ሲስተሞች ጋር ማገናኘት',
      'አፈጻጸምን መከታተል እና ማሻሻል'
    ],
    teamPerformance: 'Our team evaluates automation opportunities, selects appropriate tools, implements safeguards, validates AI outputs and keeps human review available for workflows where accuracy and accountability matter.',
    amTeamPerformance: 'ቡድናችን የአውቶሜሽን ዕድሎችን ይገመግማል፣ ተስማሚ ቴክኖሎጂን ይመርጣል፣ የደህንነት መከላከያዎችን ይገነባል እና የኤአይ ውጤቶችን ያረጋግጣል።',
    deliverables: ['AI Assistants', 'Document Automation', 'Workflow Automation', 'AI API Integration', 'Validation and Monitoring'],
    iconName: 'cpu',
  },
  {
    id: 'ui-ux',
    title: 'UI/UX Design',
    amTitle: 'የዩአይ/ዩኤክስ ዲዛይን',
    shortDesc: 'User-centered interfaces and professional digital experiences.',
    amShortDesc: 'ተጠቃሚን ማዕከል ያደረጉ ዲዛይኖች እና መስተጋብራዊ ተሞክሮዎች።',
    fullDesc: 'We create user-centered digital interfaces through research, journey mapping, wireframes, prototypes and reusable design systems.',
    amFullDesc: 'በተጠቃሚ ጥናት፣ የተጠቃሚ ጉዞ፣ Wireframes፣ Prototypes እና የዲዛይን ስርዓቶች ዘመናዊ ዲጂታል አቀማመጦችን እንፈጥራለን።',
    importance: 'Good design helps users understand systems, complete tasks with fewer obstacles, build trust and interact with products across different devices and abilities.',
    amImportance: 'ጥሩ ዲዛይን ተጠቃሚዎች ሲስተሞችን በቀላሉ እንዲረዱ፣ ሥራዎችን በቀላሉ እንዲያጠናቅቁ፣ ታማኝነትን እንዲገነቡ እና በተለያዩ መሳሪያዎች እንዲጠቀሙ ያግዛል።',
    workflow: [
      'User research and stakeholder interviews',
      'User personas and journey mapping',
      'Information architecture',
      'Wireframes and interaction design',
      'Visual design and design system',
      'Prototype usability evaluation',
      'Developer handoff and design validation'
    ],
    amWorkflow: [
      'የተጠቃሚ ጥናት እና የድርጅት ቃለ-መጠይቅ',
      'የተጠቃሚ ማንነት እና የጉዞ ካርታ',
      'የመረጃ መዋቅር',
      'Wireframe እና የመስተጋብር ዲዛይን',
      'የእይታ ዲዛይን እና የዲዛይን ስርዓት',
      'የPrototype የአጠቃቀም ግምገማ',
      'ለDeveloper ርክክብ እና የዲዛይን ማረጋገጫ'
    ],
    teamPerformance: 'Our designers work with developers and stakeholders to translate requirements into understandable, consistent interfaces. We validate layouts across screen sizes and refine designs through feedback.',
    amTeamPerformance: 'ዲዛይነሮቻችን ከDevelopers እና ከድርጅቱ ጋር በመስራት ፍላጎቶችን ወደ ግልጽ እና ተመሳሳይ ዲዛይኖች ይቀይራሉ። ዲዛይኖቹን በተለያዩ የስክሪን መጠኖች ይፈትሻሉ።',
    deliverables: ['User Journeys', 'Wireframes', 'UI Design', 'Interactive Prototypes', 'Design Systems'],
    iconName: 'palette',
  },
  {
    id: 'tech-consulting',
    title: 'Technology Consulting',
    amTitle: 'የቴክኖሎጂ አማካሪነት',
    shortDesc: 'Helping organizations choose, plan and implement suitable technology.',
    amShortDesc: 'ድርጅቶች ትክክለኛ ቴክኖሎጂን እንዲመርጡ፣ እንዲያቅዱ እና እንዲተገብሩ እንረዳለን።',
    fullDesc: 'We provide technical assessment, architecture guidance, technology selection and digital transformation planning aligned with organizational objectives.',
    amFullDesc: 'ከድርጅት ግቦች ጋር የሚስማሙ የቴክኒክ ግምገማ፣ የሲስተም አርክቴክቸር ምክር፣ የቴክኖሎጂ ምርጫ እና የዲጂታል ለውጥ እቅድ እናቀርባለን።',
    importance: 'Technology decisions affect cost, security, productivity and future growth. Expert guidance can help organizations avoid unsuitable investments and make clearer implementation decisions.',
    amImportance: 'የቴክኖሎጂ ውሳኔዎች ወጪን፣ ደህንነትን፣ ቅልጥፍናን እና የወደፊት እድገትን ይነካሉ። ተገቢ ምክር የተሳሳተ የቴክኖሎጂ ምርጫን ለመቀነስ ያግዛል።',
    workflow: [
      'Initial consultation and objectives',
      'Technical and operational assessment',
      'Risk and opportunity analysis',
      'Technology recommendations',
      'Implementation roadmap',
      'Implementation oversight',
      'Review and recommendations'
    ],
    amWorkflow: [
      'የመጀመሪያ ምክክር እና ግቦች',
      'የቴክኒክ እና የሥራ ግምገማ',
      'የአደጋ እና የዕድል ትንተና',
      'የቴክኖሎጂ ምክረ-ሀሳቦች',
      'የትግበራ እቅድ',
      'የትግበራ ክትትል',
      'ግምገማ እና ተጨማሪ ምክሮች'
    ],
    teamPerformance: 'Our team assesses practical constraints, compares technology options and presents recommendations with clear trade-offs. We focus on solutions that fit available resources, skills and organizational goals.',
    amTeamPerformance: 'ቡድናችን የቴክኒክ ወሰኖችን ይገመግማል፣ የቴክኖሎጂ ምርጫዎችን ያወዳድራል እና ከድርጅት ግቦች እና ከሀብቶች ጋር የሚስማሙ ምክሮችን ያቀርባል።',
    deliverables: ['Technology Assessment', 'Architecture Recommendations', 'Technology Roadmap', 'Risk Assessment', 'Implementation Guidance'],
    iconName: 'compass',
  },
  {
    id: 'cloud-devops',
    title: 'Cloud Solutions & DevOps',
    amTitle: 'የCloud መፍትሄዎች እና DevOps',
    shortDesc: 'Deployment, cloud infrastructure and modern development operations.',
    amShortDesc: 'ማሰማራት፣ የCloud መዋቅር እና ዘመናዊ የልማት ሂደቶች።',
    fullDesc: 'We help deploy and manage applications through cloud infrastructure, automated release workflows, environment configuration and operational monitoring.',
    amFullDesc: 'በCloud መዋቅር፣ በራስ-ሰር የRelease ሂደቶች፣ በEnvironment አያያዝ እና በክትትል ስርዓቶች መተግበሪያዎችን እንዲሰሩ እና እንዲተዳደሩ እንረዳለን።',
    importance: 'Reliable deployment and infrastructure management help applications remain available, easier to update and better prepared to handle growth.',
    amImportance: 'አስተማማኝ ማሰማራት እና የInfrastructure አያያዝ መተግበሪያዎች እንዲሰሩ፣ በቀላሉ እንዲሻሻሉ እና ለእድገት እንዲዘጋጁ ያግዛል።',
    workflow: [
      'Infrastructure and deployment assessment',
      'Environment and architecture planning',
      'Cloud resource configuration',
      'Deployment automation',
      'Monitoring and logging setup',
      'Reliability and recovery testing',
      'Operational documentation'
    ],
    amWorkflow: [
      'የInfrastructure እና ማሰማራት ግምገማ',
      'የEnvironment እና አርክቴክቸር እቅድ',
      'የCloud ሀብቶች ማዋቀር',
      'የማሰማራት አውቶሜሽን',
      'የክትትል እና Logging ማዋቀር',
      'የአስተማማኝነት እና Recovery ሙከራ',
      'የሥራ ሰነድ ማዘጋጀት'
    ],
    teamPerformance: 'Our team organizes deployment environments, uses version-controlled configurations, validates releases and provides operational documentation to help teams manage their systems.',
    amTeamPerformance: 'ቡድናችን የማሰማራት አካባቢዎችን ያደራጃል፣ የConfiguration ሰነዶችን ይጠቀማል፣ Releases ያረጋግጣል እና ለሲስተም አያያዝ ሰነዶችን ያዘጋጃል።',
    deliverables: ['Cloud Deployment', 'CI/CD Pipelines', 'Monitoring Setup', 'Infrastructure Configuration', 'Deployment Documentation'],
    iconName: 'terminal',
  },
  {
    id: 'cybersecurity',
    title: 'Cybersecurity & Digital Security',
    amTitle: 'የCybersecurity እና ዲጂታል ደህንነት',
    shortDesc: 'Security-conscious system reviews and protection strategies.',
    amShortDesc: 'የሲስተም ደህንነት ግምገማ እና የጥበቃ ስትራቴጂዎች።',
    fullDesc: 'We help organizations identify security weaknesses, improve access controls, review application security practices and strengthen digital protection.',
    amFullDesc: 'ድርጅቶች የደህንነት ድክመቶችን እንዲለዩ፣ የAccess Control እንዲያሻሽሉ፣ የመተግበሪያ ደህንነትን እንዲገመግሙ እና ዲጂታል ጥበቃን እንዲያጠናክሩ እንረዳለን።',
    importance: 'Security practices help protect sensitive information, reduce exposure to threats, improve trust and support business continuity.',
    amImportance: 'የደህንነት ልምዶች ሚስጥራዊ መረጃን ለመጠበቅ፣ ከአደጋዎች የሚመጣ ጉዳትን ለመቀነስ፣ ታማኝነትን ለማሻሻል እና የሥራ ቀጣይነትን ለመደገፍ ያግዛሉ።',
    workflow: [
      'Scope and security objectives',
      'Authorized system assessment',
      'Risk identification and prioritization',
      'Security recommendations',
      'Implementation of agreed improvements',
      'Validation and review',
      'Security documentation and guidance'
    ],
    amWorkflow: [
      'የሥራ ወሰን እና የደህንነት ግቦች',
      'በፈቃድ የሲስተም ግምገማ',
      'የአደጋ መለየት እና ቅድሚያ መስጠት',
      'የደህንነት ምክሮች',
      'የተስማሙ ማሻሻያዎችን መተግበር',
      'ማረጋገጥ እና ግምገማ',
      'የደህንነት ሰነድ እና መመሪያ'
    ],
    teamPerformance: 'We apply authorized, scope-based reviews, prioritize risks, document findings and recommend practical improvements. Security testing is performed only with appropriate permission.',
    amTeamPerformance: 'ቡድናችን በፈቃድ የተመሰረተ ግምገማ ያደርጋል፣ አደጋዎችን በቅድሚያ ያደራጃል፣ ግኝቶችን ይመዝግባል እና ተግባራዊ የደህንነት ማሻሻያዎችን ይመክራል።',
    deliverables: ['Security Review', 'Risk Report', 'Access Control Recommendations', 'Security Improvements', 'Guidance and Documentation'],
    iconName: 'compass',
  },
  {
    id: 'data-analytics',
    title: 'Data Analytics & Business Intelligence',
    amTitle: 'የዳታ ትንተና እና Business Intelligence',
    shortDesc: 'Dashboards, reporting and data-driven business insights.',
    amShortDesc: 'ዳሽቦርዶች፣ ሪፖርቶች እና በዳታ ላይ የተመሰረቱ የንግድ ግንዛቤዎች።',
    fullDesc: 'We organize business data into useful reports, dashboards, visualizations and analytical workflows that support decision-making.',
    amFullDesc: 'የንግድ ዳታን ወደ ጠቃሚ ሪፖርቶች፣ ዳሽቦርዶች፣ የዳታ ማሳያዎች እና የትንተና ሂደቶች እንቀይራለን።',
    importance: 'Well-organized data helps organizations identify patterns, monitor performance, understand operational trends and make decisions based on evidence rather than guesswork.',
    amImportance: 'የተደራጀ ዳታ ድርጅቶች አዝማሚያዎችን እንዲለዩ፣ አፈጻጸምን እንዲከታተሉ፣ የሥራ ሂደቶችን እንዲረዱ እና በማስረጃ ላይ የተመሰረቱ ውሳኔዎችን እንዲያደርጉ ያግዛል።',
    workflow: [
      'Business questions and KPI definition',
      'Data source assessment',
      'Data cleaning and preparation',
      'Data modeling and analysis',
      'Dashboard and report development',
      'Validation with stakeholders',
      'Documentation and refinement'
    ],
    amWorkflow: [
      'የንግድ ጥያቄዎች እና KPI መግለጫ',
      'የዳታ ምንጮች ግምገማ',
      'ዳታን ማጽዳት እና ማዘጋጀት',
      'የዳታ ሞዴሊንግ እና ትንተና',
      'ዳሽቦርድ እና ሪፖርት ልማት',
      'ከድርጅቱ ጋር ማረጋገጥ',
      'ሰነድ እና ማሻሻያ'
    ],
    teamPerformance: 'Our team works with stakeholders to define meaningful indicators, validate data quality, design understandable dashboards and document analytical assumptions.',
    amTeamPerformance: 'ቡድናችን ከድርጅቱ ጋር ጠቃሚ መለኪያዎችን ይወስናል፣ የዳታ ጥራትን ያረጋግጣል፣ ግልጽ ዳሽቦርዶችን ይገነባል እና የትንተና ሰነዶችን ያዘጋጃል።',
    deliverables: ['Business Dashboards', 'Data Reports', 'KPI Tracking', 'Data Visualization', 'Analytical Documentation'],
    iconName: 'cpu',
  },
  {
    id: 'it-support',
    title: 'IT Support & Maintenance',
    amTitle: 'የIT ድጋፍ እና ጥገና',
    shortDesc: 'Technical support, system maintenance and ongoing digital assistance.',
    amShortDesc: 'የቴክኒክ ድጋፍ፣ የሲስተም ጥገና እና ቀጣይ ዲጂታል እገዛ።',
    fullDesc: 'We provide ongoing technical support, application maintenance, troubleshooting, updates and system health reviews to help organizations maintain their digital services.',
    amFullDesc: 'ድርጅቶች ዲጂታል አገልግሎቶቻቸውን እንዲጠብቁ ቀጣይ የቴክኒክ ድጋፍ፣ ጥገና፣ Troubleshooting፣ ማሻሻያ እና የሲስተም ግምገማ እናቀርባለን።',
    importance: 'Regular maintenance and technical support can reduce avoidable downtime, help address issues early, keep software updated and support continuity of operations.',
    amImportance: 'ቀጣይ ጥገና እና የቴክኒክ ድጋፍ የሥራ መቋረጥን ለመቀነስ፣ ችግሮችን በቀድሞ ለመለየት፣ ሶፍትዌርን ለማሻሻል እና የሥራ ቀጣይነትን ለመደገፍ ያግዛል።',
    workflow: [
      'Support request and issue recording',
      'Initial diagnosis and prioritization',
      'Troubleshooting and resolution',
      'System updates and maintenance',
      'Validation and user confirmation',
      'Issue documentation',
      'Preventive recommendations'
    ],
    amWorkflow: [
      'የድጋፍ ጥያቄ እና ችግር መመዝገብ',
      'የመጀመሪያ ምርመራ እና ቅድሚያ መስጠት',
      'Troubleshooting እና መፍትሄ',
      'የሲስተም ማሻሻያ እና ጥገና',
      'ማረጋገጥ እና የተጠቃሚ ማረጋገጫ',
      'የችግር ሰነድ ማዘጋጀት',
      'የመከላከያ ምክሮች'
    ],
    teamPerformance: 'Our support team follows a structured approach to recording, prioritizing, investigating and resolving issues. We document recurring problems and recommend preventive improvements.',
    amTeamPerformance: 'የድጋፍ ቡድናችን ችግሮችን በተደራጀ ሁኔታ ይመዝግባል፣ ቅድሚያ ይሰጣል፣ ይመረምራል እና ይፈታል። ተደጋጋሚ ችግሮችን ይመዝግባል እና የመከላከያ ማሻሻያዎችን ይመክራል።',
    deliverables: ['Technical Support', 'System Updates', 'Troubleshooting', 'Maintenance Reports', 'Preventive Recommendations'],
    iconName: 'compass',
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ebn-platform',
    title: 'EBN Platform (Scope Preview)',
    amTitle: 'የኢቢኤን መድረክ (ቅድመ እይታ)',
    category: 'Web Apps',
    status: 'Placeholder · Pending EBN Sign-off',
    summary:
      'Enterprise web architecture and real-time operational console blueprint. Public case details remain subject to executive publication review.',
    amSummary:
      'የኢንተርፕራይዝ ድረ-ገጽ አርክቴክቸር እና የክትትል ዳሽቦርድ ንድፍ። የሕዝብ ዝርዝሮች በመስራቾች ፈቃድ ይረጋገጣሉ።',
    stack: ['TypeScript', 'React', 'Node.js', 'REST API'],
    image: projectEbnImg,
    hasCaseStudy: true,
  },
  {
    id: 'ai-workflow-orchestrator',
    title: 'AI Workflow Orchestrator (Concept)',
    amTitle: 'የኤአይ የሥራ ፍሰት አቀናባሪ (ንድፍ)',
    category: 'AI & Systems',
    status: 'Placeholder Showcase',
    summary:
      'Modular node-based data ingestion, embedding, and automated API routing workspace designed for internal engineering teams.',
    amSummary:
      'ለምህንድስና ቡድኖች የተዘጋጀ ሞዱላር የኤአይ ዳታ ማቀናበሪያ እና የAPI ፍሰት መድረክ ንድፍ።',
    stack: ['AI Pipelines', 'Express', 'Vector Indexing', 'Tailwind'],
    image: projectAiImg,
  },
  {
    id: 'mefthe-design-system',
    title: 'Mefthe Multi-Device UI System',
    amTitle: 'የመፍትሄ ቴክ የብዙ-መሳሪያ ዲዛይን ስርዓት',
    category: 'UI/UX',
    status: 'Approved Reference',
    summary:
      'Nine-page responsive web platform engineered across 1366px laptop, 768px tablet, and 390px smartphone breakpoints with EN/AM support.',
    amSummary:
      'በላፕቶፕ፣ ታብሌት እና ስማርት ስልክ መጠኖች በእንግሊዝኛና አማርኛ የተገነባ ባለ ዘጠኝ ገጽ ስርዓት።',
    stack: ['Figma Handoff', 'Design Tokens', 'EN / AM', 'WCAG AA'],
    image: '/assets/aistudio/portfoilo_project_7cb65c89.jpg',
  },
];

export const DEVELOPMENT_PROCESS = [
  {
    step: '01',
    title: 'Discovery',
    amTitle: '01. ጥናት እና ፍላጎት',
    desc: 'Understand the client’s goals, technical constraints, and core requirements.',
    amDesc: 'የደንበኛውን ግቦች፣ የቴክኒክ ወሰኖች እና ዋና መስፈርቶች በጥልቀት መረዳት።',
  },
  {
    step: '02',
    title: 'Design',
    amTitle: '02. ዲዛይን',
    desc: 'Develop the visual direction, system tokens, and responsive user experience.',
    amDesc: 'የእይታ አቅጣጫን፣ የዲዛይን ስርዓትን እና የተጠቃሚ ተሞክሮን መንደፍ።',
  },
  {
    step: '03',
    title: 'Development',
    amTitle: '03. ልማት',
    desc: 'Build modular interfaces, integrate APIs, and run structured QA validation.',
    amDesc: 'ንጹህ ኮድ መገንባት፣ API ማገናኘት እና የጥራት ቁጥጥር ሙከራ ማድረግ።',
  },
  {
    step: '04',
    title: 'Deployment',
    amTitle: '04. ማሰማራት',
    desc: 'Launch securely, monitor performance, and support continuous iteration.',
    amDesc: 'በአስተማማኝ ሁኔታ ማስጀመር፣ አፈጻጸምን መከታተል እና ቀጣይነት ያለው ማሻሻያ ማድረግ።',
  },
];

export const WHY_CHOOSE_US = [
  {
    title: 'User-Focused Development',
    amTitle: 'ተጠቃሚን ማዕከል ያደረገ ልማት',
    desc: 'Every screen and workflow is shaped around clarity, accessibility, and real user tasks.',
    amDesc: 'እያንዳንዱ ገጽ እና ፍሰት ለተጠቃሚ ግልጽነት እና ምቾት ታስቦ የተገነባ ነው።',
  },
  {
    title: 'Reliable Solutions',
    amTitle: 'አስተማማኝ መፍትሄዎች',
    desc: 'Validated API contracts, predictable error handling, and disciplined release checks.',
    amDesc: 'በተረጋገጡ የAPI ውሎች እና የጥራት ቁጥጥር ሂደቶች የተደገፉ መፍትሄዎች።',
  },
  {
    title: 'Modern Technologies',
    amTitle: 'ዘመናዊ ቴክኖሎጂዎች',
    desc: 'Proven TypeScript, React, Node.js, mobile, and AI architectures built for longevity.',
    amDesc: 'ለረጅም ጊዜ የሚያገለግሉ ዘመናዊ የሶፍትዌር እና የኤአይ ቴክኖሎጂዎች።',
  },
  {
    title: 'Clear Communication',
    amTitle: 'ግልጽ የሥራ ግንኙነት',
    desc: 'Structured milestones, transparent documentation, and direct founder accountability.',
    amDesc: 'ግልጽ የጊዜ ሰሌዳ፣ የተደራጀ ሰነድ እና ቀጥተኛ የቡድን ተጠያቂነት።',
  },
  {
    title: 'Scalable Architecture',
    amTitle: 'ሊያድግ የሚችል መዋቅር',
    desc: 'Modular codebases and clean data models engineered to grow alongside your operations.',
    amDesc: 'ከንግድዎ እድገት ጋር አብሮ የሚሰፋ ሞዱላር የሶፍትዌር መዋቅር።',
  },
  {
    title: 'Ongoing Support',
    amTitle: 'ቀጣይነት ያለው ድጋፍ',
    desc: 'Post-launch security updates, cross-browser audits, and responsive technical stewardship.',
    amDesc: 'ከተለቀቀ በኋላ የሚሰጥ የደህንነት ክትትል እና የቴክኒክ ድጋፍ።',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'bilingual-ux',
    title: 'Designing Bilingual Interfaces in English & Amharic',
    amTitle: 'የእንግሊዝኛ እና አማርኛ የድረ-ገጽ ዲዛይን መርሆዎች',
    category: 'UI/UX Engineering',
    date: 'November 2026',
    readTime: '4 min read',
    author: 'Tesfaye · Dawit',
    excerpt:
      'Calibrating Space Grotesk, Inter, and Noto Sans Ethiopic across laptop, tablet, and smartphone breakpoints.',
    amExcerpt:
      'የግዕዝ እና የላቲን ፊደላት በላፕቶፕ፣ ታብሌት እና ስልክ ላይ በሚገባ እንዲታዩ የሚያደርጉ የዲዛይን ዘዴዎች።',
    body: [
      'Supporting both English and Amharic inside one responsive website requires deliberate typographic pairing. Ethiopic glyphs carry distinct vertical proportions that directly affect navigation bars, card headers, and form buttons.',
      'By pairing Space Grotesk for display headings, Inter for dense body copy, JetBrains Mono for technical metadata, and Noto Sans Ethiopic for Amharic content, every breakpoint preserves crisp hierarchy.',
    ],
  },
  {
    id: 'api-contracts',
    title: 'API Contracts & Form Validation Before Launch',
    amTitle: 'ከመለቀቁ በፊት የAPI ውሎች እና የቅጽ ማረጋገጫ',
    category: 'Architecture',
    date: 'November 2026',
    readTime: '5 min read',
    author: 'Hayder · Fikadu',
    excerpt:
      'How explicit server-side validation, structured error payloads, and inquiry persistence eliminate silent form failures.',
    amExcerpt:
      'የቅጽ መረጃዎችን ደህንነት ለመጠበቅ እና የልማት ስራን ለማፋጠን የAPI መስፈርቶችን አስቀድሞ ማዘጋጀት።',
    body: [
      'Contact and project inquiry forms are often the primary bridge between prospective clients and an engineering team. Explicit request/response schemas keep frontend validation and server persistence aligned.',
      'Every submission is validated server-side, assigned a deterministic reference ID, and safely logged without exposing secrets or internal credentials.',
    ],
  },
  {
    id: 'qa-release-gates',
    title: 'Cross-Device QA Gates for Production Readiness',
    amTitle: 'የብዙ-መሳሪያ የጥራት ቁጥጥር እና ማረጋገጫ',
    category: 'QA & Security',
    date: 'November 2026',
    readTime: '3 min read',
    author: 'Naoli · Samuel',
    excerpt:
      'Validating keyboard navigation, contrast ratios, and reduced-motion compliance across every viewport.',
    amExcerpt:
      'ድረ-ገጹ ለሕዝብ ከመለቀቁ በፊት የሚከናወኑ የመሳሪያ ፍተሻዎች፣ የቀለም ንፅፅር እና የደህንነት ማረጋገጫዎች።',
    body: [
      'Before launch, our QA matrix validates all sitemap pages across 390px smartphone, 768px tablet, and 1366px laptop viewports while confirming accessibility focus states and zero fabricated claims.',
    ],
  },
];

export const HOMEPAGE_SECTIONS = [
  { num: '01', id: 'sec-header', label: 'Glass Header Navigation', amLabel: 'የላይኛው አሰሳ' },
  { num: '02', id: 'sec-hero', label: 'Hero Banner & Architecture', amLabel: 'ዋና መግቢያ' },
  { num: '03', id: 'sec-services', label: '6 Core Services Grid', amLabel: 'ዋና አገልግሎቶች' },
  { num: '04', id: 'sec-portfolio', label: 'Featured Projects', amLabel: 'ተመራጭ ፕሮጀክቶች' },
  { num: '05', id: 'sec-process', label: '4-Stage Dev Process', amLabel: 'የልማት ሂደት' },
  { num: '06', id: 'sec-why', label: 'Why Choose Us', amLabel: 'ለምን እኛን' },
  { num: '07', id: 'sec-about', label: 'About, Role Diagram & 7 Founders', amLabel: 'ስለ እኛ እና መስራቾች' },
  { num: '08', id: 'sec-contact', label: 'Contact & API Form', amLabel: 'የፕሮጀክት ጥያቄ ቅጽ' },
  { num: '09', id: 'sec-footer', label: 'Minimal Dark Footer', amLabel: 'የግርጌ ክፍል' },
];

export const SITEMAP_PAGES: { id: SitePageId; label: string; amLabel: string }[] = [
  { id: 'home', label: '01. Home', amLabel: '01. መነሻ' },
  { id: 'services', label: '02. Services', amLabel: '02. አገልግሎቶች' },
  { id: 'portfolio', label: '03. Projects', amLabel: '03. ፕሮጀክቶች' },
  { id: 'case-study', label: '04. Project Detail (EBN)', amLabel: '04. የፕሮጀክት ዝርዝር' },
  { id: 'about', label: '05. About Us', amLabel: '05. ስለ እኛ' },
  { id: 'team', label: '06. Team (7 Founders)', amLabel: '06. ቡድናችን' },
  { id: 'blog', label: '07. Insights', amLabel: '07. ጽሑፎች' },
  { id: 'contact', label: '08. Contact', amLabel: '08. ያግኙን' },
  { id: 'quote', label: '09. Get Started', amLabel: '09. ፕሮጀክት ይጀምሩ' },
];

export const COPY = {
  en: {
    brand: 'Mefthe Tech',
    slogan: 'From Complex Problems to Smart Solutions.',
    nav: {
      home: 'Home',
      services: 'Services',
      projects: 'Projects',
      about: 'About Us',
      contact: 'Contact',
      cta: 'Get Started',
    },
    hero: {
      kicker: 'MEFTHE TECH · SOFTWARE ENGINEERING STUDIO',
      title: 'We Build Technology That Moves Businesses Forward.',
      subtitle:
        'From powerful websites to intelligent software solutions, we transform ambitious ideas into reliable digital products.',
      ctaPrimary: 'Start a Project',
      ctaSecondary: 'Explore Our Services',
    },
  },
  am: {
    brand: 'መፍትሄ ቴክ',
    slogan: 'ከውስብስብ ችግሮች ወደ ብልህ መፍትሄዎች።',
    nav: {
      home: 'መነሻ',
      services: 'አገልግሎቶች',
      projects: 'ፕሮጀክቶች',
      about: 'ስለ እኛ',
      contact: 'ያግኙን',
      cta: 'ይጀምሩ',
    },
    hero: {
      kicker: 'መፍትሄ ቴክ · የሶፍትዌር ምህንድስና ስቱዲዮ',
      title: 'ንግዶችን ወደፊት የሚያራምድ ቴክኖሎጂ እንገነባለን።',
      subtitle:
        'ከኃይለኛ ድረ-ገጾች እስከ ብልህ የሶፍትዌር መፍትሄዎች፣ ታላላቅ ሃሳቦችን ወደ አስተማማኝ ዲጂታል ምርቶች እንቀይራለን።',
      ctaPrimary: 'ፕሮጀክት ይጀምሩ',
      ctaSecondary: 'አገልግሎቶችን ይመልከቱ',
    },
  },
};
