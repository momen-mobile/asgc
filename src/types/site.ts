export type Locale = "ar" | "en";

export interface NavItem {
  label: string;
  href: string;
}

export interface HeroContent {
  badge: string;
  title: string;
  titleHighlight: string;
  subtitle: string;
  primaryCta: string;
  primaryCtaHref: string;
  secondaryCta: string;
  secondaryCtaHref: string;
  statsStrip: {
    label: string;
    value: string;
  }[];
}

export interface MethodologyStep {
  number: string;
  title: string;
  description: string;
  icon: "users" | "sliders" | "shield" | "chart";
  image?: string;
}

export interface AboutSectionContent {
  eyebrow: string;
  title: string;
  description: string;
  pageHeading?: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  ctaLabel: string;
  ctaHref: string;
  steps: MethodologyStep[];
  extendedStory?: {
    missionTitle: string;
    missionText: string;
    visionTitle: string;
    visionText: string;
    valuesTitle: string;
    values: { title: string; description: string }[];
    qhseTitle?: string;
    qhseText?: string;
    commitmentTitle?: string;
    commitmentText?: string;
  };
}

export interface PartnerItem {
  name: string;
  category: string;
}

export interface PartnersSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: PartnerItem[];
}

export interface MetricItem {
  number: string;
  value: string;
  label: string;
  description: string;
}

export interface MetricsSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  items: MetricItem[];
}

export interface ServiceItem {
  number: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  icon:
    | "zap"
    | "cpu"
    | "sun"
    | "anchor"
    | "cog"
    | "activity"
    | "building"
    | "leaf"
    | "layers";
  image?: string;
  features: string[];
  deliverables: string[];
  standards: string[];
}

export interface ServicesSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  pageHeading?: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  viewAllLabel: string;
  learnMoreLabel: string;
  items: ServiceItem[];
}

export interface ProjectMedia {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  category: string;
  location: string;
  year: string;
  client: string;
  summary: string;
  challenge: string;
  solution: string;
  results: string[];
  specs: { label: string; value: string }[];
  accentColor: string;
  icon:
    | "zap"
    | "sun"
    | "anchor"
    | "cog"
    | "cpu"
    | "activity"
    | "building"
    | "leaf"
    | "layers";
  image?: string;
  imageAlt?: string;
  gallery?: ProjectMedia[];
  videos?: {
    src: string;
    poster: string;
    /** Rendered size of the file, so the slot keeps its ratio before it loads. */
    width: number;
    height: number;
    title: string;
    description: string;
    /** One line under the player, in the site's voice. */
    caption: string;
    /** Names the play button for a screen reader. */
    playLabel: string;
    /** Short label for the badge on the package card. */
    chipLabel: string;
    facts: { label: string; value: string }[];
  }[];
}

export interface ProjectsSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  pageHeading: {
    eyebrow: string;
    title: string;
    subtitle: string;
  };
  viewAllLabel: string;
  viewProjectLabel: string;
  viewGalleryLabel: string;
  photoCountLabel: string;
  otherPackagesLabel: string;
  openPhotoLabel: string;
  closeLabel: string;
  previousLabel: string;
  nextLabel: string;
  photoLabel: string;
  items: ProjectItem[];
}

export interface InsightItem {
  slug: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  author: string;
  authorRole: string;
  excerpt: string;
  image?: string;
  content: string[];
  keyTakeaways: string[];
}

export interface InsightsSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  viewAllLabel: string;
  readMoreLabel: string;
  items: InsightItem[];
}

export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  type: string;
  summary: string;
  requirements: string[];
}

export interface CareersContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  cultureTitle: string;
  culturePoints: { title: string; description: string }[];
  openingsTitle: string;
  applyLabel: string;
  openings: CareerOpening[];
}

export interface ProfileContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  viewerNote: string;
  downloadLabel: string;
  openLabel: string;
  shareLabel: string;
  copiedLabel: string;
  shareTitle: string;
  shareText: string;
  fileMeta: string;
  pageLabel: string;
  pages: string[];
  webFile: string;
  downloadFile: string;
  fileName: string;
}

export interface FooterContent {
  description: string;
  quickLinksTitle: string;
  servicesTitle: string;
  contactTitle: string;
  copyright: string;
  legalLinks: { label: string; href: string }[];
}

/** Per-page <title> and meta description (kept under 160 characters). */
export interface PageMeta {
  title: string;
  description: string;
}

export interface ContactLink {
  title: string;
  description: string;
  label: string;
  href: string;
}

export interface ContactFormContent {
  title: string;
  intro: string;
  nameLabel: string;
  namePlaceholder: string;
  phoneLabel: string;
  phonePlaceholder: string;
  emailLabel: string;
  emailOptional: string;
  emailPlaceholder: string;
  messageLabel: string;
  messagePlaceholder: string;
  submit: string;
  note: string;
  requiredNote: string;
  errors: { name: string; phone: string; email: string; message: string };
  sending: string;
  sentTitle: string;
  sentText: string;
  failedTitle: string;
  failedText: string;
  /** Kept for the mail fallback panel's wording. */
  successTitle: string;
  successText: string;
  openMail: string;
  orReach: string;
  again: string;
  mailSubject: string;
  mailGreeting: string;
  mailName: string;
  mailPhone: string;
  mailEmail: string;
  mailMessage: string;
}

export interface ContactContent {
  navLabel: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  emailLabel: string;
  emailNote: string;
  emailCta: string;
  phoneLabel: string;
  whatsappLabel: string;
  addressLabel: string;
  /** Site-wide band shown above the footer on every page. */
  band: { title: string; text: string; cta: string };
  directTitle: string;
  directIntro: string;
  callLabel: string;
  form: ContactFormContent;
  linksTitle: string;
  links: ContactLink[];
}

export interface NotFoundContent {
  eyebrow: string;
  title: string;
  text: string;
  homeLabel: string;
  links: NavItem[];
  switchLabel: string;
  switchHref: string;
}

export interface SiteContent {
  locale: Locale;
  dir: "rtl" | "ltr";
  brand: {
    name: string;
    shortName: string;
    tagline: string;
  };
  meta: {
    title: string;
    description: string;
  };
  header: {
    nav: NavItem[];
    switchLangLabel: string;
    switchThemeLabel: string;
    menuOpenLabel: string;
    menuCloseLabel: string;
  };
  hero: HeroContent;
  about: AboutSectionContent;
  partners: PartnersSectionContent;
  metrics: MetricsSectionContent;
  services: ServicesSectionContent;
  projects: ProjectsSectionContent;
  insights: InsightsSectionContent;
  careers: CareersContent;
  profile: ProfileContent;
  footer: FooterContent;
  /** Unique title and description for every static page of this locale. */
  pageMeta: {
    home: PageMeta;
    about: PageMeta;
    services: PageMeta;
    projects: PageMeta;
    profile: PageMeta;
    contact: PageMeta;
  };
  contact: ContactContent;
  notFound: NotFoundContent;
  common: {
    skipToContent: string;
    backToHome: string;
    backToServices: string;
    backToProjects: string;
    backToInsights: string;
    serviceScope: string;
    keyDeliverables: string;
    standardsCompliance: string;
    projectSpecs: string;
    projectChallenge: string;
    projectSolution: string;
    projectResults: string;
    keyTakeaways: string;
    relatedServices: string;
  };
}
