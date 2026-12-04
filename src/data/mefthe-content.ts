import { SITE_ASSETS } from "@/config/site-assets";
import type {
  BlogArticle,
  EngagementModelItem,
  FounderProfile,
  PortfolioCategory,
  PortfolioProject,
  ServiceCategory,
  ServiceFaqItem,
  ServiceItem,
  SitePageId,
} from "@/types";

export type {
  BlogArticle,
  DeviceMode,
  EngagementModelItem,
  FounderDuties,
  FounderProfile,
  PortfolioCategory,
  PortfolioProject,
  ServiceCategory,
  ServiceFaqItem,
  ServiceItem,
  SiteLanguage,
  SitePageId,
  SiteTheme,
} from "@/types";

export const HOME_HERO_BG = SITE_ASSETS.home.hero;

export const TEAM_PHOTOS = {
  heroGroup: SITE_ASSETS.team.group,
  cultureGroup: SITE_ASSETS.team.culture,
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
    photo: SITE_ASSETS.founders.fikadu,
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
    photo: SITE_ASSETS.founders.hayder,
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
    photo: SITE_ASSETS.founders.dawit,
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
    photo: SITE_ASSETS.founders.tesfaye,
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
    photo: SITE_ASSETS.founders.samuel,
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
    photo: SITE_ASSETS.founders.naoli,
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
    photo: SITE_ASSETS.founders.frihewot,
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
    category: 'engineering',
    title: 'Web Development',
    amTitle: 'የድረ-ገጽ ልማት',
    shortDesc: 'Professional, responsive, high-performance websites and web applications.',
    amShortDesc: 'ዘመናዊ፣ ፈጣን እና ምላሽ ሰጪ ድረ-ገጾች እና የዌብ መተግበሪያዎች።',
    fullDesc:
      'Production-grade public websites, client portals, and scalable React/TypeScript web applications engineered for speed, accessibility, and clean SEO structure.',
    amFullDesc:
      'በንጹህ ቴክኒካዊ መዋቅር እና ምላሽ ሰጪ ዲዛይን የተገነቡ ዘመናዊ የድርጅት ድረ-ገጾች እና የዌብ መተግበሪያዎች።',
    deliverables: ['Responsive Frontend Architecture', 'REST & API Integration', 'SEO & Performance Optimization'],
    amDeliverables: ['ምላሽ ሰጪ የፍሮንትኤንድ መዋቅር', 'የREST እና API ውህደት', 'የSEO እና ፍጥነት ማመቻቸት'],
    idealFor: 'Organizations launching customer portals, corporate platforms, or SaaS dashboards.',
    amIdealFor: 'የደንበኛ ፖርታሎችን፣ የድርጅት ድረ-ገጾችን ወይም SaaS ዳሽቦርዶችን ለሚገነቡ ድርጅቶች።',
    technologies: ['Next.js', 'TypeScript', 'React', 'Tailwind CSS'],
    timeline: '3–8 weeks',
    amTimeline: '3–8 ሳምንታት',
    iconName: 'code',
  },
  {
    id: 'mobile-apps',
    category: 'engineering',
    title: 'Mobile Application Development',
    amTitle: 'የሞባይል መተግበሪያ ልማት',
    shortDesc: 'Modern Android and iOS application development.',
    amShortDesc: 'ዘመናዊ የአንድሮይድ እና አይኦኤስ ሞባይል መተግበሪያዎች።',
    fullDesc:
      'Native-feel iOS and Android applications designed with ergonomic touch navigation, resilient offline caching, and dependable backend synchronization.',
    amFullDesc:
      'ለተጠቃሚዎች ቀላል፣ ፈጣን እና አስተማማኝ የሆኑ የአይኦኤስ እና አንድሮይድ ሞባይል መተግበሪያዎች።',
    deliverables: ['iOS & Android Delivery', 'Touch-First UX Flows', 'Offline-Resilient Sync'],
    amDeliverables: ['የአይኦኤስ እና አንድሮይድ አፕሊኬሽን', 'ለንክኪ የተመቸ የተጠቃሚ ፍሰት', 'ከመስመር ውጭ የሚሰራ የዳታ ማመሳሰል'],
    idealFor: 'Consumer services, field teams, and businesses extending workflows to mobile.',
    amIdealFor: 'ለተጠቃሚ አገልግሎቶች፣ የመስክ ቡድኖች እና የሞባይል ስራዎችን ለሚያስፋፉ ንግዶች።',
    technologies: ['React Native', 'Expo', 'TypeScript', 'REST APIs'],
    timeline: '6–12 weeks',
    amTimeline: '6–12 ሳምንታት',
    iconName: 'smartphone',
  },
  {
    id: 'custom-software',
    category: 'engineering',
    title: 'Custom Software Development',
    amTitle: 'ብጁ ሶፍትዌር ልማት',
    shortDesc: 'Tailored software solutions designed around business requirements.',
    amShortDesc: 'በንግድዎ ልዩ ፍላጎት መሠረት የሚዘጋጁ የሶፍትዌር መፍትሄዎች።',
    fullDesc:
      'End-to-end software systems modeled around your exact operational workflows, role permissions, data pipelines, and long-term maintainability.',
    amFullDesc:
      'ከድርጅትዎ የሥራ ፍሰት ጋር ሙሉ በሙሉ የሚጣጣሙ እና አስተማማኝ ብጁ ሶፍትዌሮች።',
    deliverables: ['Domain Data Modeling', 'Role-Based Access Control', 'Automated Testing & CI'],
    amDeliverables: ['የንግድ ዳታ ሞዴሊንግ', 'በሚና ላይ የተመሰረተ የመዳረሻ ቁጥጥር', 'አውቶሜትድ ሙከራ እና CI'],
    idealFor: 'Growing operations replacing spreadsheets or fragmented tools with one unified platform.',
    amIdealFor: 'በእጅ የሚሰሩ ሂደቶችን እና የተበታተኑ መሳሪያዎችን በአንድ ስርዓት ለመተካት ለሚፈልጉ ድርጅቶች።',
    technologies: ['Node.js', 'PostgreSQL', 'TypeScript', 'Docker'],
    timeline: '6–14 weeks',
    amTimeline: '6–14 ሳምንታት',
    iconName: 'terminal',
  },
  {
    id: 'ai-automation',
    category: 'ai',
    title: 'AI Integration and Automation',
    amTitle: 'የኤአይ ውህደት እና አውቶሜሽን',
    shortDesc: 'Intelligent AI-powered solutions and business process automation.',
    amShortDesc: 'ብልህ የኤአይ መፍትሄዎች እና የሥራ ሂደት አውቶሜሽን።',
    fullDesc:
      'Practical LLM pipelines, document extraction, semantic search, and automated operational workflows with strict server-side key governance.',
    amFullDesc:
      'የሥራ ቅልጥፍናን የሚጨምሩ የኤአይ ስርዓቶች እና አስተማማኝ የአውቶሜሽን መፍትሄዎች።',
    deliverables: ['AI Pipeline Architecture', 'Document & Workflow Automation', 'Guardrailed API Proxies'],
    amDeliverables: ['የኤአይ ፓይፕላይን አርክቴክቸር', 'የሰነድ እና የሥራ ፍሰት አውቶሜሽን', 'ደህንነቱ የተጠበቀ የAPI መገናኛ'],
    idealFor: 'Teams automating document processing, knowledge search, or repetitive back-office tasks.',
    amIdealFor: 'የሰነድ ማቀነባበሪያ፣ የመረጃ ፍለጋ እና ተደጋጋሚ የቢሮ ስራዎችን አውቶሜት ለማድረግ ለሚፈልጉ ቡድኖች።',
    technologies: ['LLM APIs', 'Vector Search', 'Node.js', 'Workflow Queues'],
    timeline: '3–8 weeks',
    amTimeline: '3–8 ሳምንታት',
    iconName: 'cpu',
  },
  {
    id: 'ui-ux',
    category: 'design',
    title: 'UI/UX Design',
    amTitle: 'የዩአይ/ዩኤክስ ዲዛይን',
    shortDesc: 'User-centered interfaces and professional digital experiences.',
    amShortDesc: 'ተጠቃሚን ማዕከል ያደረጉ ዲዛይኖች እና መስተጋብራዊ ተሞክሮዎች።',
    fullDesc:
      'User journey mapping, sitemaps, multi-device wireframes, bilingual English/Amharic design tokens, and developer-ready Figma systems.',
    amFullDesc:
      'ሙሉ የተጠቃሚ ጉዞ ካርታ፣ የብዙ-መሳሪያ ዲዛይን ስርዓት፣ የእንግሊዝኛና አማርኛ አቀማመጥ እና የፊግማ ርክክብ።',
    deliverables: ['Sitemaps & User Journeys', 'Multi-Device Design Systems', 'Interactive Prototypes'],
    amDeliverables: ['ሳይትማፕ እና የተጠቃሚ ጉዞ', 'የብዙ-መሳሪያ ዲዛይን ስርዓት', 'ተግባራዊ ፕሮቶታይፖች'],
    idealFor: 'Founders and product teams validating UX flows before engineering or refreshing legacy UI.',
    amIdealFor: 'ከግንባታ በፊት የተጠቃሚ ተሞክሮን ለማረጋገጥ ወይም ነባር ዲዛይንን ለማዘመን ለሚፈልጉ ቡድኖች።',
    technologies: ['Figma', 'Design Tokens', 'EN / አማ Typography', 'WCAG AA'],
    timeline: '2–5 weeks',
    amTimeline: '2–5 ሳምንታት',
    iconName: 'palette',
  },
  {
    id: 'tech-consulting',
    category: 'design',
    title: 'Technology Consulting',
    amTitle: 'የቴክኖሎጂ አማካሪነት',
    shortDesc: 'Helping businesses identify and implement suitable technology solutions.',
    amShortDesc: 'ንግዶች ትክክለኛውን የቴክኖሎጂ መፍትሄ እንዲመርጡ እና እንዲተገብሩ መርዳት።',
    fullDesc:
      'Pragmatic solutions architecture, stack audits, security readiness assessments, and phased implementation roadmaps.',
    amFullDesc:
      'ውስብስብ የቴክኒክ ውሳኔዎችን ለማቃለል የሚያግዝ የሲስተም አርክቴክቸር እና የደህንነት ምክር።',
    deliverables: ['Solutions Architecture Review', 'Build vs. Buy Strategy', 'Security & QA Readiness'],
    amDeliverables: ['የሲስተም አርክቴክቸር ግምገማ', 'የቴክኖሎጂ ምርጫ ስትራቴጂ', 'የደህንነት እና የጥራት ዝግጁነት'],
    idealFor: 'Leadership teams planning new digital initiatives, system migrations, or technical audits.',
    amIdealFor: 'አዲስ ዲጂታል ፕሮጀክቶችን ለመጀመር፣ ስርዓቶችን ለማሸጋገር ወይም የቴክኒክ ግምገማ ለሚፈልጉ አመራሮች።',
    technologies: ['System Audits', 'API Governance', 'QA Gates', 'Roadmapping'],
    timeline: '1–4 weeks',
    amTimeline: '1–4 ሳምንታት',
    iconName: 'compass',
  },
];

export const SERVICE_CATEGORIES: { id: 'all' | ServiceCategory; label: string; amLabel: string }[] = [
  { id: 'all', label: 'All Services', amLabel: 'ሁሉም አገልግሎቶች' },
  { id: 'engineering', label: 'Software Engineering', amLabel: 'የሶፍትዌር ምህንድስና' },
  { id: 'ai', label: 'AI & Automation', amLabel: 'ኤአይ እና አውቶሜሽን' },
  { id: 'design', label: 'Design & Consulting', amLabel: 'ዲዛይን እና አማካሪነት' },
];

export const ENGAGEMENT_MODELS: EngagementModelItem[] = [
  {
    id: 'discovery-sprint',
    title: 'Discovery & Architecture Sprint',
    amTitle: 'የጥናት እና አርክቴክቸር ምዕራፍ',
    badge: '1–3 Weeks',
    amBadge: '1–3 ሳምንታት',
    desc: 'Clarify requirements, validate UX wireframes, and lock technical architecture and delivery milestones before full engineering.',
    amDesc: 'ከሙሉ ልማት በፊት መስፈርቶችን ማጥራት፣ የUX ዲዛይን ማረጋገጥ እና የቴክኒክ አርክቴክቸር መወሰን።',
    bestFor: 'New initiatives needing clear scope & estimates',
    amBestFor: 'ግልጽ ወሰን እና የጊዜ ግምት ለሚፈልጉ አዳዲስ ፕሮጀክቶች',
  },
  {
    id: 'end-to-end-build',
    title: 'End-to-End Product Delivery',
    amTitle: 'ሙሉ የምርት ግንባታ',
    badge: 'Milestone-Based',
    amBadge: 'በምዕራፍ የሚመራ',
    desc: 'Cross-functional execution across UI/UX, frontend, backend APIs, QA security gates, and production launch.',
    amDesc: 'ከUI/UX ዲዛይን እስከ ፍሮንትኤንድ፣ ባክኤንድ API፣ የጥራት ፍተሻ እና የምርት ማስጀመሪያ ሙሉ ግንባታ።',
    bestFor: 'Web platforms, mobile apps & custom systems',
    amBestFor: 'ለድረ-ገጽ መድረኮች፣ ሞባይል መተግበሪያዎች እና ብጁ ስርዓቶች',
  },
  {
    id: 'ai-advisory',
    title: 'AI & Technical Advisory',
    amTitle: 'የኤአይ እና የቴክኒክ አማካሪነት',
    badge: 'Flexible Cadence',
    amBadge: 'ተለዋዋጭ ድጋፍ',
    desc: 'Targeted AI workflow integration, architecture reviews, performance hardening, and ongoing engineering stewardship.',
    amDesc: 'የኤአይ ፍሰት ውህደት፣ የአርክቴክቸር ግምገማ፣ የአፈጻጸም ማሻሻያ እና ቀጣይነት ያለው የቴክኒክ ድጋፍ።',
    bestFor: 'Existing teams modernizing workflows or stacks',
    amBestFor: 'የሥራ ፍሰቶችን ወይም ቴክኖሎጂን ለማዘመን ለሚፈልጉ ቡድኖች',
  },
];

export const SERVICE_FAQS: ServiceFaqItem[] = [
  {
    id: 'faq-scoping',
    question: 'How do we start a project with Mefthe Tech?',
    amQuestion: 'ከመፍትሄ ቴክ ጋር ፕሮጀክት እንዴት እንጀምራለን?',
    answer:
      'Start by sharing your goals through our project scoping wizard or contact form. Our solutions architect reviews your requirements, proposes a clear milestone plan, and aligns on scope before development begins.',
    amAnswer:
      'ግብዎን በፕሮጀክት መጠየቂያ ቅጻችን በኩል ያጋሩን። የሶሉሽንስ አርክቴክታችን መስፈርቶችዎን ከገመገመ በኋላ ግልጽ የምዕራፍ እቅድ ያቀርባል።',
  },
  {
    id: 'faq-bilingual',
    question: 'Do you build bilingual English and Amharic interfaces?',
    amQuestion: 'በእንግሊዝኛ እና በአማርኛ የሚሰሩ ድረ-ገጾችን ትገነባላችሁ?',
    answer:
      'Yes. We design and engineer bilingual interfaces with calibrated Ethiopic and Latin typography, responsive breakpoints, and localized content models.',
    amAnswer:
      'አዎ። ለግዕዝ እና ለላቲን ፊደላት ተስማሚ የሆነ ታይፖግራፊ፣ ምላሽ ሰጪ አቀማመጥ እና የተሟላ የሁለት ቋንቋ ይዘት እንገነባለን።',
  },
  {
    id: 'faq-timeline',
    question: 'What does a typical delivery timeline look like?',
    amQuestion: 'የፕሮጀክት ማጠናቀቂያ ጊዜ ምን ያህል ይወስዳል?',
    answer:
      'Focused UI/UX engagements and technical audits typically run 1–4 weeks, production web applications take 3–8 weeks, and custom software or mobile platforms run 6–14 weeks depending on integrations.',
    amAnswer:
      'የUI/UX ዲዛይን እና የቴክኒክ ምክር ከ1–4 ሳምንታት፣ የድረ-ገጽ መተግበሪያዎች ከ3–8 ሳምንታት፣ እና ብጁ ሶፍትዌር ወይም ሞባይል መተግበሪያዎች ከ6–14 ሳምንታት ይወስዳሉ።',
  },
  {
    id: 'faq-qa',
    question: 'How do you verify quality and security before launch?',
    amQuestion: 'ከመለቀቁ በፊት ጥራትን እና ደህንነትን እንዴት ታረጋግጣላችሁ?',
    answer:
      'Every release goes through structured QA test plans, server-side input validation, accessibility and contrast checks, and cross-device verification across laptop, tablet, and smartphone viewports.',
    amAnswer:
      'እያንዳንዱ ልቀት በተደራጀ የQA ፍተሻ፣ የሰርቨር ዳታ ማረጋገጫ፣ የተደራሽነት እና ንፅፅር ፍተሻ እንዲሁም በላፕቶፕ፣ ታብሌት እና ስልክ መጠኖች ማረጋገጫ ያልፋል።',
  },
  {
    id: 'faq-support',
    question: 'Do you provide maintenance and iteration after launch?',
    amQuestion: 'ድረ-ገጹ ወይም መተግበሪያው ከተለቀቀ በኋላ ድጋፍ ትሰጣላችሁ?',
    answer:
      'Yes. We offer ongoing post-launch technical stewardship, dependency and security updates, performance monitoring, and phased feature expansion.',
    amAnswer:
      'አዎ። ከተለቀቀ በኋላ ቀጣይነት ያለው የቴክኒክ ክትትል፣ የደህንነት ማሻሻያዎች፣ የአፈጻጸም ቁጥጥር እና ተጨማሪ ባህሪያትን የማሳደግ አገልግሎት እንሰጣለን።',
  },
];

export const SERVICES_PAGE_COPY = {
  en: {
    heroEyebrow: 'Services & Capabilities',
    heroTitle: 'Engineering Solutions Built Around Real Business Needs',
    heroSubtitle:
      'Seven founders combining solutions architecture, full-stack engineering, AI automation, UI/UX design, and QA security to deliver dependable digital products.',
    heroPrimaryCta: 'Start a Project',
    heroSecondaryCta: 'Browse Capabilities',
    highlights: [],
    gridEyebrow: 'Capabilities',
    gridTitle: 'What We Engineer',
    gridSubtitle:
      'Filter by discipline or open any service to inspect deliverables, target use cases, and technology stack.',
    deliverablesLabel: 'Key Deliverables',
    idealForLabel: 'Ideal For',
    stackLabel: 'Core Stack',
    timelineLabel: 'Typical Timeline',
    learnMore: 'View Details',
    requestService: 'Request Service',
    emptyFilter: 'No services match this filter.',
    workflowEyebrow: 'Delivery & Engagement',
    workflowTitle: 'How We Take Ideas to Production',
    workflowSubtitle:
      'Every engagement follows a transparent four-stage engineering workflow with clear founder ownership.',
    engagementTitle: 'Engagement Models',
    faqEyebrow: 'Questions & Answers',
    faqTitle: 'Frequently Asked Questions',
    ctaEyebrow: 'Ready to Scope Your Build?',
    ctaTitle: 'Turn complex requirements into reliable software.',
    ctaSubtitle:
      'Share your goals, timeline, and platform needs. Our team will respond with a structured architecture and delivery plan.',
    ctaPrimary: 'Launch Project Wizard',
    ctaSecondary: 'Contact Our Team',
    modalClose: 'Close',
    modalStartProject: 'Start a Project',
    modalCloseAria: 'Close service details',
  },
  am: {
    heroEyebrow: 'አገልግሎቶች እና ብቃቶች',
    heroTitle: 'በእውነተኛ የንግድ ፍላጎቶች ላይ የተገነቡ የምህንድስና መፍትሄዎች',
    heroSubtitle:
      'ሰባት መስራቾች የሶሉሽንስ አርክቴክቸርን፣ ሙሉ የሶፍትዌር ምህንድስናን፣ የኤአይ አውቶሜሽንን፣ UI/UX ዲዛይንን እና የጥራት ደህንነትን በማቀናጀት አስተማማኝ ዲጂታል ምርቶችን ያቀርባሉ።',
    heroPrimaryCta: 'ፕሮጀክት ይጀምሩ',
    heroSecondaryCta: 'አገልግሎቶችን ይመልከቱ',
    highlights: [],
    gridEyebrow: 'የምህንድስና ዘርፎች',
    gridTitle: 'የምንገነባቸው አገልግሎቶች',
    gridSubtitle:
      'በዘርፍ ይምረጡ ወይም የእያንዳንዱን አገልግሎት ውጤቶች፣ ተስማሚ አጠቃቀሞች እና ቴክኖሎጂዎች ለማየት ዝርዝሩን ይክፈቱ።',
    deliverablesLabel: 'ዋና ውጤቶች',
    idealForLabel: 'ተስማሚ ለ',
    stackLabel: 'ቴክኖሎጂዎች',
    timelineLabel: 'የሚፈጀው ጊዜ',
    learnMore: 'ዝርዝር ይመልከቱ',
    requestService: 'አገልግሎት ይጠይቁ',
    emptyFilter: 'ለዚህ ምድብ የተገኘ አገልግሎት የለም።',
    workflowEyebrow: 'አሰራር እና ትብብር',
    workflowTitle: 'ሃሳቦችን እንዴት ወደ ተግባራዊ ምርት እንደምንቀይር',
    workflowSubtitle:
      'እያንዳንዱ ስራ ግልጽ ባለቤትነት ባለው አራት-ደረጃ የምህንድስና ሂደት ይመራል።',
    engagementTitle: 'የሥራ ትብብር ሞዴሎች',
    faqEyebrow: 'ተደጋጋሚ ጥያቄዎች',
    faqTitle: 'በተደጋጋሚ የሚነሱ ጥያቄዎች',
    ctaEyebrow: 'ፕሮጀክትዎን ለመጀመር ዝግጁ ነዎት?',
    ctaTitle: 'ውስብስብ ፍላጎቶችን ወደ አስተማማኝ ሶፍትዌር እንቀይር።',
    ctaSubtitle:
      'ግብዎን፣ የጊዜ ሰሌዳዎን እና የመድረክ ፍላጎትዎን ያጋሩን። ቡድናችን የተደራጀ የቴክኒክ እቅድ ያቀርብልዎታል።',
    ctaPrimary: 'የፕሮጀክት መጠየቂያ ይክፈቱ',
    ctaSecondary: 'ቡድናችንን ያግኙ',
    modalClose: 'ዝጋ',
    modalStartProject: 'ፕሮጀክት ይጀምሩ',
    modalCloseAria: 'የአገልግሎት ዝርዝር ዝጋ',
  },
} as const;

export const FOOTER_COPY = {
  en: {
    navigation: 'Navigation',
    services: 'Services',
    contact: 'Contact',
    location: 'Addis Ababa, Ethiopia',
    rights: '© 2026 Mefthe Tech. All rights reserved.',
  },
  am: {
    navigation: 'አሰሳ',
    services: 'አገልግሎቶች',
    contact: 'አድራሻ',
    location: 'አዲስ አበባ፣ ኢትዮጵያ',
    rights: '© 2026 መፍትሄ ቴክ። መብቱ በህግ የተጠበቀ ነው።',
  },
} as const;

export const CONTACT_COPY = {
  en: {
    eyebrow: 'Project Inquiry',
    title: "Let's Build Something Great",
    subtitle:
      'Share your project requirements below. Inquiries are validated and logged directly to our backend endpoint.',
    location: 'Addis Ababa, Ethiopia',
    email: 'info@mefthetech.com',
    endpointNote: 'POST /api/inquiries · Live validation enabled',
    fullNameLabel: 'Full Name',
    fullNamePlaceholder: 'Alex Mercer',
    emailLabel: 'Email Address',
    emailPlaceholder: 'name@company.com',
    companyLabel: 'Company',
    optionalLabel: '(optional)',
    companyPlaceholder: 'Organization',
    serviceLabel: 'Service Required',
    budgetLabel: 'Budget',
    budgetPlaceholder: 'Select range',
    budgetOptions: ['Under $10k', '$10k – $25k', '$25k – $50k', '$50k+'],
    descriptionLabel: 'Project Description',
    descriptionPlaceholder: 'Outline your scope, target users, and desired timeline...',
    submitButton: 'Submit Project Inquiry',
    submittingButton: 'Submitting to API...',
    receiptTitle: 'Inquiry Logged',
    receiptPrefix: 'Reference',
    receiptSuffix: 'Our engineering team has received your brief.',
    submitAnother: 'Submit Another Inquiry',
    errFullName: 'Please enter your full name (at least 2 characters).',
    errEmail: 'Please enter a valid email address.',
    errDescription: 'Please describe your project (at least 10 characters).',
    errReview: 'Please review the highlighted fields.',
    errFailed: 'Submission failed. Please try again.',
    errNetwork: 'Unable to reach the inquiry service. Please try again.',
  },
  am: {
    eyebrow: 'የፕሮጀክት ጥያቄ',
    title: 'አብረን ታላቅ ነገር እንገንባ',
    subtitle:
      'የፕሮጀክት ፍላጎትዎን ከዚህ በታች ያጋሩን። ጥያቄዎች በቀጥታ ወደ ሰርቨራችን ይመዘገባሉ።',
    location: 'አዲስ አበባ፣ ኢትዮጵያ',
    email: 'info@mefthetech.com',
    endpointNote: 'POST /api/inquiries · ቀጥታ የቅጽ ማረጋገጫ ነቅቷል',
    fullNameLabel: 'ሙሉ ስም',
    fullNamePlaceholder: 'ሙሉ ስምዎን ያስገቡ',
    emailLabel: 'ኢሜይል አድራሻ',
    emailPlaceholder: 'name@company.com',
    companyLabel: 'ድርጅት',
    optionalLabel: '(አማራጭ)',
    companyPlaceholder: 'የድርጅቱ ስም',
    serviceLabel: 'የሚፈለገው አገልግሎት',
    budgetLabel: 'በጀት',
    budgetPlaceholder: 'መጠን ይምረጡ',
    budgetOptions: ['ከ$10k በታች', '$10k – $25k', '$25k – $50k', '$50k+'],
    descriptionLabel: 'የፕሮጀክት ዝርዝር',
    descriptionPlaceholder: 'የፕሮጀክቱን ዓላማ፣ ተጠቃሚዎች እና የጊዜ ሰሌዳ ይግለጹ...',
    submitButton: 'የፕሮጀክት ጥያቄ ላክ',
    submittingButton: 'በመላክ ላይ...',
    receiptTitle: 'ጥያቄዎ ተመዝግቧል',
    receiptPrefix: 'መለያ ቁጥር',
    receiptSuffix: 'የምህንድስና ቡድናችን መረጃዎን ተቀብሏል።',
    submitAnother: 'ሌላ ጥያቄ ይላኩ',
    errFullName: 'እባክዎ ሙሉ ስምዎን ያስገቡ (ቢያንስ 2 ፊደላት)።',
    errEmail: 'እባክዎ ትክክለኛ ኢሜይል አድራሻ ያስገቡ።',
    errDescription: 'እባክዎ ስለ ፕሮጀክቱ ቢያንስ 10 ፊደላት ይግለጹ።',
    errReview: 'እባክዎ የተመለከቱትን ክፍሎች ያስተካክሉ።',
    errFailed: 'መላክ አልተሳካም። እባክዎ እንደገና ይሞክሩ።',
    errNetwork: 'ወደ ሰርቨሩ መገናኘት አልተቻለም። እባክዎ እንደገና ይሞክሩ።',
  },
} as const;

export const QUOTE_COPY = {
  en: {
    stepPrefix: 'Step',
    stepMiddle: 'of 3 · Project Scoping',
    title: 'Start a Project',
    subtitle: 'Scope your service, target platforms, and timeline in three quick steps.',
    step1Title: '1. Select Service',
    step2Title: '2. Platforms & Budget',
    step3Title: '3. Contact & Brief',
    platforms: ['Web Application', 'Mobile Responsive', 'iOS / Android App', 'AI Integration'],
    budgetOptions: ['Under $10k', '$10k – $25k', '$25k – $50k', '$50k+'],
    continueBtn: 'Continue →',
    backBtn: '← Back',
    fullNamePlaceholder: 'Full Name *',
    emailPlaceholder: 'Work Email *',
    companyPlaceholder: 'Company / Organization (optional)',
    descriptionPlaceholder: 'Describe your project goals (10+ characters) *',
    submitBtn: 'Submit Brief',
    submittingBtn: 'Submitting...',
    receiptTitle: 'Project Brief Logged',
    receiptPrefix: 'Reference',
    returnHome: 'Return Home',
    errValidation: 'Please provide your name, a valid email, and a short project brief (10+ chars).',
    errFailed: 'Failed to submit request.',
    errNetwork: 'Network error submitting request.',
  },
  am: {
    stepPrefix: 'ደረጃ',
    stepMiddle: 'ከ 3 · የፕሮጀክት መጠየቂያ',
    title: 'ፕሮጀክት ይጀምሩ',
    subtitle: 'በሶስት ቀላል ደረጃዎች የሚፈልጉትን አገልግሎት፣ መድረክ እና በጀት ይምረጡ።',
    step1Title: '1. አገልግሎት ይምረጡ',
    step2Title: '2. መድረኮች እና በጀት',
    step3Title: '3. አድራሻ እና አጭር መግለጫ',
    platforms: ['የዌብ መተግበሪያ', 'ለሞባይል ምላሽ ሰጪ', 'የአይኦኤስ / አንድሮይድ መተግበሪያ', 'የኤአይ ውህደት'],
    budgetOptions: ['ከ$10k በታች', '$10k – $25k', '$25k – $50k', '$50k+'],
    continueBtn: 'ቀጥል →',
    backBtn: '← ተመለስ',
    fullNamePlaceholder: 'ሙሉ ስም *',
    emailPlaceholder: 'የሥራ ኢሜይል *',
    companyPlaceholder: 'ድርጅት (አማራጭ)',
    descriptionPlaceholder: 'የፕሮጀክቱን ግብ ይግለጹ (ቢያንስ 10 ፊደላት) *',
    submitBtn: 'ጥያቄውን ላክ',
    submittingBtn: 'በመላክ ላይ...',
    receiptTitle: 'የፕሮጀክት መግለጫው ተመዝግቧል',
    receiptPrefix: 'መለያ ቁጥር',
    returnHome: 'ወደ መነሻ ይመለሱ',
    errValidation: 'እባክዎ ስምዎን፣ ትክክለኛ ኢሜይል እና አጭር መግለጫ (ቢያንስ 10 ፊደላት) ያስገቡ።',
    errFailed: 'ጥያቄውን መላክ አልተቻለም።',
    errNetwork: 'የኔትወርክ ስህተት ተከስቷል። እባክዎ እንደገና ይሞክሩ።',
  },
} as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'ebn-platform',
    title: 'EBN Platform (Scope Preview)',
    amTitle: 'የኢቢኤን መድረክ (ቅድመ እይታ)',
    category: 'Web Apps',
    amCategory: 'የዌብ መተግበሪያዎች',
    status: 'Scope Preview · Pending Sign-off',
    amStatus: 'ቅድመ እይታ · በማጽደቅ ሂደት ላይ',
    year: '2026',
    clientOrContext: 'Enterprise Operations Blueprint',
    amClientOrContext: 'የኢንተርፕራይዝ ኦፕሬሽንስ ንድፍ',
    serviceId: 'web-dev',
    summary:
      'Enterprise web architecture and real-time operational console blueprint. Public case details remain subject to executive publication review.',
    amSummary:
      'የኢንተርፕራይዝ ድረ-ገጽ አርክቴክቸር እና የክትትል ዳሽቦርድ ንድፍ። የሕዝብ ዝርዝሮች በመስራቾች ፈቃድ ይረጋገጣሉ።',
    challenge:
      'Unify fragmented operational workflows, role permissions, and reporting views into a single fast web console without sacrificing strict API contract governance.',
    amChallenge:
      'የተበታተኑ የሥራ ሂደቶችን፣ የተጠቃሚ ፈቃዶችን እና የሪፖርት እይታዎችን በጠንካራ የAPI ቁጥጥር ወደ አንድ ፈጣን የዌብ መድረክ ማዋሃድ።',
    solution:
      'Engineered a modular React and TypeScript interface backed by typed REST endpoints, structured validation layers, and high-contrast executive dashboards.',
    amSolution:
      'በReact እና TypeScript የተገነባ ሞዱላር መገናኛ እና በተረጋገጡ REST APIs የተደገፈ ግልጽ የአስተዳደር ዳሽቦርድ ተዘጋጅቷል።',
    architecture: [
      'Typed Next.js & React modular workspace views',
      'Role-based access boundaries & API contract validation',
      'Responsive dashboard tables across desktop and tablet',
    ],
    amArchitecture: [
      'በNext.js እና React የተገነቡ ሞዱላር የሥራ ገጾች',
      'በሚና ላይ የተመሰረተ መዳረሻ እና የAPI ማረጋገጫ',
      'ለዴስክቶፕ እና ታብሌት ምላሽ ሰጪ ዳሽቦርድ ሰንጠረዦች',
    ],
    deliverables: [
      'Platform Role & Architecture Overview',
      'High-Level UI/UX Blueprint',
      'API Contract & QA Governance',
    ],
    amDeliverables: [
      'የመድረክ ሚና እና አርክቴክቸር መግለጫ',
      'ከፍተኛ ደረጃ UI/UX ንድፍ',
      'የAPI ውል እና የጥራት ቁጥጥር',
    ],
    stack: ['TypeScript', 'React', 'Node.js', 'REST API'],
    image: SITE_ASSETS.projects.ebn,
    hasCaseStudy: true,
  },
  {
    id: 'fieldops-mobile',
    title: 'FieldOps Mobile Companion',
    amTitle: 'ፊልድኦፕስ የሞባይል መተግበሪያ',
    category: 'Mobile Apps',
    amCategory: 'የሞባይል መተግበሪያዎች',
    status: 'Architecture Showcase',
    amStatus: 'የአርክቴክቸር ማሳያ',
    year: '2026',
    clientOrContext: 'Offline-First Mobile Concept',
    amClientOrContext: 'ከመስመር ውጭ የሚሰራ የሞባይል ንድፍ',
    serviceId: 'mobile-apps',
    summary:
      'Cross-platform iOS and Android field operations app built for low-connectivity environments with local caching and background sync.',
    amSummary:
      'ደካማ ኢንተርኔት ባለባቸው አካባቢዎች የሚሰራ፣ ዳታ በስልክ ላይ አስቀምጦ በኋላ የሚያመሳስል የአይኦኤስ እና አንድሮይድ መተግበሪያ።',
    challenge:
      'Field teams frequently lose connectivity mid-task, causing lost inspection forms, duplicate submissions, and stalled reporting.',
    amChallenge:
      'የመስክ ቡድኖች በስራ መካከል የኢንተርኔት ግንኙነት ሲቋረጥባቸው የመረጃ መጥፋት እና ተደጋጋሚ መመዝገብ ያጋጥማቸው ነበር።',
    solution:
      'Designed a touch-first mobile workflow with deterministic local queue persistence, conflict-safe sync retries, and clear connection status indicators.',
    amSolution:
      'መረጃን በስልክ ላይ ደህንነቱ በተጠበቀ ሁኔታ የሚይዝ እና ግንኙነት ሲመለስ በራሱ የሚያመሳስል ቀላል የሞባይል ፍሰት ተገንብቷል።',
    architecture: [
      'Local-first storage queue with idempotent sync payloads',
      'Ergonomic bottom-sheet navigation for one-handed use',
      'Automated retry & conflict state reconciliation',
    ],
    amArchitecture: [
      'ዳታን በመሳሪያ ላይ አቆይቶ በአስተማማኝ ሁኔታ የሚልክ ስርዓት',
      'በአንድ እጅ ለመጠቀም ምቹ የሆነ የሞባይል አሰሳ',
      'የግንኙነት መመለስን የሚከታተል አውቶሜትድ ማመሳሰያ',
    ],
    deliverables: [
      'iOS & Android Prototype Flows',
      'Offline Sync Architecture',
      'Field Inspection Form System',
    ],
    amDeliverables: [
      'የአይኦኤስ እና አንድሮይድ ፕሮቶታይፕ ፍሰቶች',
      'ከመስመር ውጭ ማመሳሰያ አርክቴክቸር',
      'የመስክ መረጃ መሰብሰቢያ ቅጽ ስርዓት',
    ],
    stack: ['React Native', 'Expo', 'TypeScript', 'Offline Sync'],
    image: SITE_ASSETS.projects.mobileOps,
    hasCaseStudy: true,
  },
  {
    id: 'ai-workflow-orchestrator',
    title: 'AI Workflow Orchestrator (Concept)',
    amTitle: 'የኤአይ የሥራ ፍሰት አቀናባሪ (ንድፍ)',
    category: 'AI & Systems',
    amCategory: 'ኤአይ እና ስርዓቶች',
    status: 'Concept Showcase',
    amStatus: 'የንድፍ ማሳያ',
    year: '2026',
    clientOrContext: 'Internal Engineering R&D',
    amClientOrContext: 'የውስጥ ምህንድስና ጥናት',
    serviceId: 'ai-automation',
    summary:
      'Modular node-based data ingestion, embedding, and automated API routing workspace designed for internal engineering teams.',
    amSummary:
      'ለምህንድስና ቡድኖች የተዘጋጀ ሞዱላር የኤአይ ዳታ ማቀናበሪያ እና የAPI ፍሰት መድረክ ንድፍ።',
    challenge:
      'Teams integrating LLMs into business processes need predictable routing, strict server-side secret governance, and traceable outputs.',
    amChallenge:
      'ኤአይን ወደ ሥራ ሂደት የሚያስገቡ ቡድኖች አስተማማኝ የAPI ቁልፍ ጥበቃ እና የሚታይ የሥራ ፍሰት ቁጥጥር ይፈልጋሉ።',
    solution:
      'Architected a visual pipeline builder paired with server-side proxy boundaries, vector indexing hooks, and structured JSON output validation.',
    amSolution:
      'በሰርቨር ደረጃ የተጠበቀ የAPI መገናኛ፣ የቬክተር ፍለጋ እና የተረጋገጠ ውጤት የሚሰጥ ምስላዊ የኤአይ ፍሰት ገንብተናል።',
    architecture: [
      'Server-side LLM proxy with strict credential isolation',
      'Document chunking & vector indexing pipeline stages',
      'Schema-validated JSON extraction & fallback handling',
    ],
    amArchitecture: [
      'ሚስጥራዊ ቁልፎችን በሰርቨር ላይ ብቻ የሚጠብቅ የኤአይ መገናኛ',
      'የሰነድ መከፋፈያ እና የቬክተር ፍለጋ ደረጃዎች',
      'በስኪማ የተረጋገጠ የውጤት ማውጫ እና የስህተት አያያዝ',
    ],
    deliverables: [
      'Pipeline Orchestration UI',
      'Guardrailed AI API Proxy Pattern',
      'Semantic Search Blueprint',
    ],
    amDeliverables: [
      'የኤአይ ፍሰት ማቀናበሪያ መገናኛ',
      'ደህንነቱ የተጠበቀ የኤአይ API ንድፍ',
      'የትርጉም ፍለጋ (Semantic Search) መዋቅር',
    ],
    stack: ['AI Pipelines', 'Node.js', 'Vector Indexing', 'Tailwind'],
    image: SITE_ASSETS.projects.aiAutomation,
    hasCaseStudy: true,
  },
  {
    id: 'mefthe-design-system',
    title: 'Mefthe Multi-Device UI System',
    amTitle: 'የመፍትሄ ቴክ የብዙ-መሳሪያ ዲዛይን ስርዓት',
    category: 'UI/UX',
    amCategory: 'ዩአይ/ዩኤክስ ዲዛይን',
    status: 'Approved Reference',
    amStatus: 'የጸደቀ መደበኛ ንድፍ',
    year: '2026',
    clientOrContext: 'Mefthe Tech Brand & Web System',
    amClientOrContext: 'የመፍትሄ ቴክ የዲዛይን ስርዓት',
    serviceId: 'ui-ux',
    summary:
      'Responsive multi-device web platform engineered across laptop, tablet, and smartphone breakpoints with bilingual EN/AM support and dual themes.',
    amSummary:
      'በላፕቶፕ፣ ታብሌት እና ስማርት ስልክ መጠኖች በእንግሊዝኛና አማርኛ እንዲሁም በጨለማና ብርሃን ገጽታ የተገነባ ስርዓት።',
    challenge:
      'Maintain crisp typographic hierarchy, color contrast, and zero layout shifts across both Latin and Ethiopic scripts on every screen size.',
    amChallenge:
      'በእንግሊዝኛ እና በግዕዝ ፊደላት መካከል በሁሉም የስክሪን መጠኖች ላይ ግልጽ የዲዛይን ሚዛን እና የንፅፅር ጥራትን መጠበቅ።',
    solution:
      'Combined Space Grotesk, Inter, JetBrains Mono, and Noto Sans Ethiopic with tokenized dark/light surfaces and accessible focus states.',
    amSolution:
      'Space Grotesk፣ Inter፣ JetBrains Mono እና Noto Sans Ethiopic ፊደላትን ከተደራጀ የጨለማና ብርሃን ቀለም ስርዓት ጋር አጣምረናል።',
    architecture: [
      'Calibrated Latin + Ethiopic typography scale',
      'Dark & Light theme tokens with WCAG AA contrast',
      'Reusable component primitives & accessible dialogs',
    ],
    amArchitecture: [
      'ለላቲን እና ግዕዝ ፊደላት የተስተካከለ የጽሑፍ መጠን',
      'የጨለማ እና ብርሃን ገጽታ ቀለም ቶከኖች',
      'እንደገና ጥቅም ላይ የሚውሉ የUI አካላት እና ሞዳሎች',
    ],
    deliverables: [
      'Multi-Device Design Tokens',
      'Bilingual EN / አማ Component Kit',
      'Production Next.js Implementation',
    ],
    amDeliverables: [
      'የብዙ-መሳሪያ ዲዛይን ቶከኖች',
      'የEN / አማ የUI አካላት ስብስብ',
      'የNext.js ትግበራ',
    ],
    stack: ['Figma Handoff', 'Design Tokens', 'EN / AM', 'WCAG AA'],
    image: SITE_ASSETS.projects.uiUxReference,
    hasCaseStudy: true,
  },
];

export const PORTFOLIO_CATEGORIES: { id: 'All' | PortfolioCategory; label: string; amLabel: string }[] = [
  { id: 'All', label: 'All Projects', amLabel: 'ሁሉም ፕሮጀክቶች' },
  { id: 'Web Apps', label: 'Web Apps', amLabel: 'የዌብ መተግበሪያዎች' },
  { id: 'Mobile Apps', label: 'Mobile Apps', amLabel: 'የሞባይል መተግበሪያዎች' },
  { id: 'AI & Systems', label: 'AI & Systems', amLabel: 'ኤአይ እና ስርዓቶች' },
  { id: 'UI/UX', label: 'UI/UX', amLabel: 'ዩአይ/ዩኤክስ' },
];

export const PORTFOLIO_PAGE_COPY = {
  en: {
    heroEyebrow: 'Selected Work & Blueprints',
    heroTitle: 'Projects Engineered for Clarity, Speed & Reliability',
    heroSubtitle:
      'Explore how our seven founders combine architecture, UI/UX design, mobile engineering, and AI automation to solve practical operational problems.',
    heroPrimaryCta: 'Start a Project',
    heroSecondaryCta: 'Explore Services',
    searchPlaceholder: 'Search by project or tech stack...',
    allProjectsLabel: 'All Projects',
    viewCaseStudy: 'View Case Study',
    viewProject: 'View Project',
    relatedService: 'Capability',
    requestSimilar: 'Build Similar',
    emptyFilter: 'No projects match your current filter or search.',
    ctaEyebrow: 'Have a Similar Challenge?',
    ctaTitle: 'Let’s architect your next product together.',
    ctaSubtitle:
      'Tell us about your users, integrations, and timeline. We will prepare a clear milestone and architecture plan.',
    ctaPrimary: 'Start a Project',
    ctaSecondary: 'View Capabilities',
    backToProjects: 'Back to Projects',
    caseEyebrow: 'Case Study & Technical Overview',
    challengeHeading: 'The Challenge',
    solutionHeading: 'Engineering & Design Approach',
    architectureHeading: 'Architecture Highlights',
    deliverablesHeading: 'Key Deliverables',
    stackHeading: 'Technology Stack',
    relatedServiceHeading: 'Core Capability Used',
    moreProjectsHeading: 'More Projects',
    buildSimilarCta: 'Start a Similar Project',
    exploreServiceCta: 'View Service Details',
  },
  am: {
    heroEyebrow: 'የተመረጡ ስራዎች እና ንድፎች',
    heroTitle: 'ለግልጽነት፣ ፍጥነት እና አስተማማኝነት የተገነቡ ፕሮጀክቶች',
    heroSubtitle:
      'ሰባቱ መስራቾቻችን አርክቴክቸርን፣ UI/UX ዲዛይንን፣ የሞባይል ልማትን እና የኤአይ አውቶሜሽንን በማቀናጀት እውነተኛ ችግሮችን እንዴት እንደሚፈቱ ይመልከቱ።',
    heroPrimaryCta: 'ፕሮጀክት ይጀምሩ',
    heroSecondaryCta: 'አገልግሎቶችን ይመልከቱ',
    searchPlaceholder: 'በፕሮጀክት ወይም በቴክኖሎጂ ይፈልጉ...',
    allProjectsLabel: 'ሁሉም ፕሮጀክቶች',
    viewCaseStudy: 'ዝርዝር ጥናት ይመልከቱ',
    viewProject: 'ፕሮጀክቱን ይመልከቱ',
    relatedService: 'ዘርፍ',
    requestSimilar: 'ተመሳሳይ ይጠይቁ',
    emptyFilter: 'ከፍለጋዎ ወይም ከምድብዎ ጋር የሚዛመድ ፕሮጀክት አልተገኘም።',
    ctaEyebrow: 'ተመሳሳይ ፕሮጀክት አለዎት?',
    ctaTitle: 'ቀጣዩን ዲጂታል ምርትዎን አብረን እንገንባ።',
    ctaSubtitle:
      'ስለ ተጠቃሚዎችዎ፣ ስርዓቶችዎ እና የጊዜ ሰሌዳዎ ይንገሩን። ግልጽ የልማት እና አርክቴክቸር እቅድ እናቀርባለን።',
    ctaPrimary: 'ፕሮጀክት ይጀምሩ',
    ctaSecondary: 'አገልግሎቶችን ይመልከቱ',
    backToProjects: 'ወደ ፕሮጀክቶች ይመለሱ',
    caseEyebrow: 'የፕሮጀክት ዝርዝር ጥናት',
    challengeHeading: 'ችግሩ እና ፍላጎቱ',
    solutionHeading: 'የምህንድስና እና ዲዛይን መፍትሄ',
    architectureHeading: 'ዋና የአርክቴክቸር ነጥቦች',
    deliverablesHeading: 'ቁልፍ ውጤቶች',
    stackHeading: 'ጥቅም ላይ የዋሉ ቴክኖሎጂዎች',
    relatedServiceHeading: 'ተዛማጅ አገልግሎት',
    moreProjectsHeading: 'ተጨማሪ ፕሮጀክቶች',
    buildSimilarCta: 'ተመሳሳይ ፕሮጀክት ይጀምሩ',
    exploreServiceCta: 'የአገልግሎቱን ዝርዝር ይመልከቱ',
  },
} as const;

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
