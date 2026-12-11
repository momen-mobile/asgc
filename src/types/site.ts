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
  viewAllLabel: string;
  learnMoreLabel: string;
  items: ServiceItem[];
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
}

export interface ProjectsSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  viewAllLabel: string;
  viewProjectLabel: string;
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

export interface ContactFeature {
  title: string;
  description: string;
  icon: "clock" | "list" | "award";
}

export interface ContactSectionContent {
  eyebrow: string;
  title: string;
  subtitle: string;
  features: ContactFeature[];
  directInfo: {
    emailLabel: string;
    email: string;
    phoneLabel: string;
    phone: string;
    addressLabel: string;
    address: string;
    hoursLabel: string;
    hours: string;
  };
  form: {
    nameLabel: string;
    namePlaceholder: string;
    contactLabel: string;
    contactPlaceholder: string;
    serviceLabel: string;
    servicePlaceholder: string;
    detailsLabel: string;
    detailsPlaceholder: string;
    submitLabel: string;
    submittingLabel: string;
    successTitle: string;
    successMessage: string;
    resetLabel: string;
    errors: {
      nameRequired: string;
      contactRequired: string;
      contactInvalid: string;
      serviceRequired: string;
      detailsRequired: string;
    };
  };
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

export interface FooterContent {
  description: string;
  quickLinksTitle: string;
  servicesTitle: string;
  contactTitle: string;
  copyright: string;
  legalLinks: { label: string; href: string }[];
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
    quickContact: string;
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
  contact: ContactSectionContent;
  careers: CareersContent;
  footer: FooterContent;
  common: {
    backToHome: string;
    backToServices: string;
    backToProjects: string;
    backToInsights: string;
    requestQuote: string;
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
