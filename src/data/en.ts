import type { SiteContent } from "@/types/site";
import { getProjects } from "./projects";

export const enContent: SiteContent = {
  locale: "en",
  dir: "ltr",
  brand: {
    name: "ASGC Construction & General Supplies",
    shortName: "ASGC",
    tagline: "Engineering | Contracting | Supplies",
  },
  meta: {
    title: "ASGC | Integrated Engineering, Contracting & Supplies",
    description:
      "A multidisciplinary construction and general supplies company delivering integrated engineering, contracting and supply, with core expertise in Mechanical, Electrical and Plumbing (MEP) works alongside solar energy, landscaping, site development and general contracting.",
  },
  pageMeta: {
    home: {
      title: "ASGC | Integrated Engineering, Contracting & Supplies",
      description:
        "ASGC is a multidisciplinary construction and general supplies company: MEP works, solar energy, landscaping, general contracting and supplies.",
    },
    about: {
      title: "About us | ASGC",
      description:
        "ASGC is a multidisciplinary construction and general supplies company: our mission, vision, values and the way we deliver projects.",
    },
    services: {
      title: "Our services | ASGC",
      description:
        "Seven integrated services: electrical, mechanical, plumbing and MEP coordination, solar energy, landscaping, general contracting and supplies.",
    },
    projects: {
      title: "Our work | ASGC",
      description:
        "Site photographs from ASGC's work, grouped by trade: switchgear and control panels, mechanical and power works, drainage, chlorine pipeline rerouting, landscaping and low current.",
    },
    profile: {
      title: "Company profile | ASGC",
      description:
        "The official ASGC profile: who we are, our vision and mission, our values, the seven services, our approach and our commitment.",
    },
    contact: {
      title: "Contact us | ASGC",
      description:
        "Talk to ASGC about your project: e-mail us, or jump straight to our services, our work and the company profile.",
    },
  },
  contact: {
    navLabel: "Contact us",
    eyebrow: "Contact us",
    title: "Let's talk about your project",
    subtitle:
      "Send us the scope and the site, and we will get back to you to discuss the details.",
    emailLabel: "E-mail",
    emailNote: "Send the project details to this address.",
    emailCta: "Send an e-mail",
    phoneLabel: "Phone",
    whatsappLabel: "WhatsApp",
    addressLabel: "Address",
    directTitle: "Talk to us directly",
    directIntro: "On a phone, a call or WhatsApp is faster than e-mail.",
    callLabel: "Call now",
    form: {
      title: "Send a message",
      intro: "Tell us your name, your number and what you need.",
      nameLabel: "Name",
      namePlaceholder: "Full name",
      phoneLabel: "Phone number",
      phonePlaceholder: "01012345678",
      emailLabel: "Email",
      emailOptional: "(optional)",
      emailPlaceholder: "name@example.com",
      messageLabel: "Message",
      messagePlaceholder: "Describe the project or your question.",
      submit: "Send the message",
      note: "The message goes to the company inbox straight from this page, and we reply on the number you leave.",
      sending: "Sending…",
      sentTitle: "Message received",
      sentText:
        "Thank you, your message reached us. We will reply on the number you left.",
      failedTitle: "The message did not send",
      failedText:
        "We could not send your message from the site just now. Send it from your mail app, or write to us at",
      requiredNote: "Name, phone and message are required.",
      errors: {
        name: "Enter your name (at least two letters).",
        phone: "Enter a valid phone number.",
        message: "Write at least 10 characters.",
        email: "Check the email address, or leave it empty.",
      },
      successTitle: "Your message is ready in your mail app",
      successText: "If your mail app did not open, write to us at",
      openMail: "Open your mail app",
      orReach: "Or reach us directly",
      again: "Send another message",
      mailSubject: "Enquiry from the ASGC website",
      mailGreeting: "Message from the ASGC website",
      mailName: "Name",
      mailPhone: "Phone",
      mailEmail: "Email",
      mailMessage: "Message",
    },
    band: {
      title: "Have a project to deliver?",
      text: "Send us the scope and the site, and we will get back to you.",
      cta: "Contact us",
    },
    linksTitle: "You may also find these useful",
    links: [
      {
        title: "Our services",
        description: "Seven integrated services under one roof.",
        label: "View the services",
        href: "/en/services/",
      },
      {
        title: "Our work",
        description: "Site photographs grouped by trade.",
        label: "View the work",
        href: "/en/projects/",
      },
      {
        title: "Company profile",
        description: "The official company profile file.",
        label: "Open the profile",
        href: "/en/profile/",
      },
    ],
  },
  notFound: {
    eyebrow: "Error 404",
    title: "Page not found",
    text: "The page you are looking for does not exist or has moved. Go back to the home page or pick one of the links below.",
    homeLabel: "Back to home",
    links: [
      { label: "Services", href: "/en/services/" },
      { label: "Our work", href: "/en/projects/" },
      { label: "Profile", href: "/en/profile/" },
    ],
    switchLabel: "العربية",
    switchHref: "/",
  },
  header: {
    nav: [
      { label: "Home", href: "/en" },
      { label: "About", href: "/en/about" },
      { label: "Services", href: "/en/services" },
      { label: "Our work", href: "/en/projects" },
      { label: "Profile", href: "/en/profile" },
    ],
    switchLangLabel: "AR",
    switchThemeLabel: "Toggle theme",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
  },
  hero: {
    badge: "Engineering • Contracting • Supplies",
    title: "Integrated engineering",
    titleHighlight: "and contracting, from planning to handover",
    subtitle:
      "ASGC is a multidisciplinary construction and general supplies company delivering integrated engineering, contracting and supply. Our core expertise lies in Mechanical, Electrical and Plumbing (MEP) works, alongside solar energy, landscaping, site development and general contracting.",
    primaryCta: "See our work",
    primaryCtaHref: "/en/projects",
    secondaryCta: "Our services",
    secondaryCtaHref: "/en/services",
    statsStrip: [
      { label: "Integrated services", value: "07" },
      { label: "Core expertise", value: "MEP" },
      { label: "Quality & safety", value: "QHSE" },
      { label: "Engineering, contracting & supplies", value: "ASGC" },
    ],
  },
  about: {
    eyebrow: "Our approach",
    title: "A clear method from planning to handover",
    description:
      "We follow a structured approach on every project, from understanding the client's requirements to handover, so delivery stays accurate, on schedule and to standard.",
    pageHeading: {
      eyebrow: "About us",
      title: "A multidisciplinary construction and general supplies company",
      subtitle:
        "ASGC delivers integrated engineering, contracting and supply, and is committed to efficient, reliable, high-quality solutions through technical expertise, teamwork and lasting client partnerships.",
    },
    ctaLabel: "More about the company",
    ctaHref: "/en/about",
    steps: [
      {
        number: "01",
        title: "Understanding project requirements",
        description:
          "Reviewing the client's needs, scope of work and technical specifications before any execution step.",
        icon: "users",
        image: "/assets/approach-requirements.jpg",
      },
      {
        number: "02",
        title: "Planning and technical coordination",
        description:
          "Setting the execution plan and coordinating mechanical, electrical and plumbing works with the other disciplines.",
        icon: "sliders",
        image: "/assets/approach-planning.jpg",
      },
      {
        number: "03",
        title: "Quality control and assurance",
        description:
          "Checking and reviewing the works against the approved quality standards at every stage.",
        icon: "shield",
        image: "/assets/approach-quality.jpg",
      },
      {
        number: "04",
        title: "Health and safety compliance",
        description:
          "Applying health and safety requirements on site to protect the team and the facility.",
        icon: "chart",
        image: "/assets/approach-safety.jpg",
      },
      {
        number: "05",
        title: "Efficient execution and timely delivery",
        description:
          "Running site works efficiently and managing the schedule to reach handover on time.",
        icon: "users",
        image: "/assets/approach-execution.jpg",
      },
      {
        number: "06",
        title: "Client communication and satisfaction",
        description:
          "Keeping the client updated and following up on their notes until the result works for them.",
        icon: "sliders",
        image: "/assets/approach-client.jpg",
      },
    ],
    extendedStory: {
      missionTitle: "Our mission",
      missionText:
        "Delivering integrated engineering and contracting solutions with technical expertise, quality and professionalism.",
      visionTitle: "Our vision",
      visionText:
        "To establish ASGC as a trusted partner in construction and engineering, recognized for quality, operational excellence and sustainable development.",
      valuesTitle: "Our core values",
      values: [
        {
          title: "Quality & excellence",
          description:
            "Consistent quality standards at every stage of the project.",
        },
        {
          title: "Integrity & transparency",
          description:
            "Clear and straightforward dealing with clients, partners and suppliers.",
        },
        {
          title: "Health, safety & environment",
          description:
            "The safety of the team, the site and the environment comes first.",
        },
        {
          title: "Professionalism & accountability",
          description:
            "A clear commitment to our responsibilities on every project.",
        },
        {
          title: "Innovation & sustainability",
          description:
            "Practical solutions that respect sustainability and resource efficiency.",
        },
        {
          title: "Client satisfaction",
          description:
            "A final result that meets the client's requirements and expectations.",
        },
      ],
      qhseTitle: "Quality, health & safety",
      qhseText:
        "Quality, health and safety drive everything we do. We deliver every project to the highest standards, safely and in full compliance.",
      commitmentTitle: "Our commitment",
      commitmentText:
        "We are committed to building strong partnerships, delivering dependable solutions, and creating lasting value through engineering excellence and professional service. ASGC – Building Excellence Through Engineering & Commitment.",
    },
  },
  partners: {
    eyebrow: "What we do",
    title: "Our services at a glance",
    subtitle: "",
    items: [],
  },
  metrics: {
    eyebrow: "Why ASGC?",
    title: "Six reasons to work with us",
    subtitle:
      "Multidisciplinary engineering capability, quality-focused execution, and a clear commitment to client requirements.",
    items: [
      {
        number: "01",
        value: "MEP",
        label: "Multidisciplinary engineering capabilities",
        description:
          "A team combining mechanical, electrical and plumbing works with contracting and supplies.",
      },
      {
        number: "02",
        value: "07",
        label: "Diverse contracting and supply services",
        description:
          "Seven integrated services covering the project from electrical works to general supplies.",
      },
      {
        number: "03",
        value: "Client",
        label: "Commitment to client requirements",
        description:
          "Scope and specifications are built around what the client needs on the project.",
      },
      {
        number: "04",
        value: "PM",
        label: "Professional project coordination",
        description:
          "Coordination across disciplines to avoid clashes during execution.",
      },
      {
        number: "05",
        value: "MEP+",
        label: "Integrated MEP solutions",
        description:
          "Mechanical, electrical and plumbing works delivered as one coordinated system.",
      },
      {
        number: "06",
        value: "QC",
        label: "Quality-focused execution",
        description:
          "Site works checked and reviewed against the approved quality standards.",
      },
    ],
  },
  services: {
    eyebrow: "Our services",
    title: "Seven integrated services under one roof",
    subtitle:
      "Our services cover the project from electrical, mechanical and plumbing works to solar energy, landscaping, contracting and supplies.",
    pageHeading: {
      eyebrow: "Our services",
      title: "Integrated engineering and supply disciplines",
      subtitle:
        "Seven services run as one system, from the first line of the scope to handover, with technical planning and constant coordination between disciplines.",
    },
    viewAllLabel: "View all services",
    learnMoreLabel: "Service details",
    items: [
      {
        number: "(01)",
        slug: "electrical-works",
        title: "Electrical works",
        shortDescription:
          "Electrical installations, power distribution systems, panels, control systems, lighting and cable installation.",
        fullDescription:
          "We deliver complete electrical works: electrical installations, power distribution systems, electrical panels, control systems, lighting, cable installation, and the related electrical infrastructure.",
        icon: "zap",
        image: "/assets/service-electrical.jpg",
        features: [
          "Electrical installations",
          "Power distribution systems",
          "Electrical panels and control systems",
          "Lighting and cable installation",
        ],
        deliverables: [],
        standards: [],
      },
      {
        number: "(02)",
        slug: "mechanical-works",
        title: "Mechanical works",
        shortDescription:
          "Mechanical installations, HVAC and ventilation systems, pumps, equipment installation and piping networks.",
        fullDescription:
          "We deliver complete mechanical works: mechanical installations, HVAC systems, ventilation networks, pumps, equipment installation, and mechanical piping networks.",
        icon: "cog",
        image: "/assets/service-mechanical.jpg",
        features: [
          "Mechanical installations",
          "HVAC and ventilation systems",
          "Pumps and equipment installation",
          "Mechanical piping networks",
        ],
        deliverables: [],
        standards: [],
      },
      {
        number: "(03)",
        slug: "plumbing-mep-coordination",
        title: "Plumbing & MEP coordination",
        shortDescription:
          "Plumbing, water supply, drainage and sanitary systems delivered with coordinated mechanical and electrical works.",
        fullDescription:
          "We deliver plumbing, water supply, drainage and sanitary systems, with coordinated mechanical, electrical and plumbing solutions that keep site works organised and consistent.",
        icon: "cpu",
        image: "/assets/service-plumbing.jpg",
        features: [
          "Plumbing works",
          "Water supply systems",
          "Drainage and sanitary systems",
          "Coordinated MEP solutions",
        ],
        deliverables: [],
        standards: [],
      },
      {
        number: "(04)",
        slug: "solar-energy-solutions",
        title: "Solar energy solutions",
        shortDescription:
          "Solar photovoltaic systems, panel installation, renewable energy applications and electrical integration.",
        fullDescription:
          "We deliver solar photovoltaic (PV) systems: solar panel installations, renewable energy applications, and the related electrical integration.",
        icon: "sun",
        image: "/assets/service-solar.jpg",
        features: [
          "Solar photovoltaic (PV) systems",
          "Solar panel installation",
          "Renewable energy applications",
          "Electrical integration",
        ],
        deliverables: [],
        standards: [],
      },
      {
        number: "(05)",
        slug: "landscaping-site-development",
        title: "Landscaping & site development",
        shortDescription:
          "Landscape development, softscape and hardscape works, irrigation systems and outdoor spaces.",
        fullDescription:
          "We deliver landscaping and site development: landscape development, softscape and hardscape works, irrigation systems, outdoor spaces, and general site improvement.",
        icon: "leaf",
        image: "/assets/service-landscaping.jpg",
        features: [
          "Landscape development",
          "Softscape and hardscape works",
          "Irrigation systems",
          "Outdoor spaces and site improvement",
        ],
        deliverables: [],
        standards: [],
      },
      {
        number: "(06)",
        slug: "general-contracting",
        title: "General contracting",
        shortDescription:
          "General construction, civil works, site preparation and project execution services.",
        fullDescription:
          "We deliver general contracting: general construction, civil works, site preparation, infrastructure-related works, and project execution services.",
        icon: "building",
        image: "/assets/service-contracting.jpg",
        features: [
          "General construction",
          "Civil works",
          "Site preparation",
          "Infrastructure-related works",
        ],
        deliverables: [],
        standards: [],
      },
      {
        number: "(07)",
        slug: "general-supplies",
        title: "General supplies",
        shortDescription:
          "Supply of electrical, mechanical, plumbing and construction materials, equipment and project requirements.",
        fullDescription:
          "We supply projects with electrical, mechanical, plumbing and construction materials, equipment, and related project requirements.",
        icon: "layers",
        image: "/assets/service-supplies.jpg",
        features: [
          "Electrical materials",
          "Mechanical materials",
          "Plumbing and construction materials",
          "Equipment and project requirements",
        ],
        deliverables: [],
        standards: [],
      },
    ],
  },
  profile: {
    eyebrow: "Company profile",
    title: "The ASGC company profile",
    subtitle:
      "The company's official profile: about us, vision and mission, core values, the seven services, our approach and our commitment.",
    viewerNote:
      "The pages shown are a lighter copy for viewing on the site. The download button gives you the full original file (14.9 MB).",
    downloadLabel: "Download profile",
    openLabel: "Open in a new tab",
    shareLabel: "Share profile",
    copiedLabel: "Link copied",
    shareTitle: "ASGC — Company Profile",
    shareText: "ASGC company profile: engineering, contracting and supplies.",
    fileMeta: "17 pages · PDF",
    pageLabel: "Page",
    pages: Array.from(
      { length: 17 },
      (_, i) => `/assets/profile/page-${String(i + 1).padStart(2, "0")}.jpg`,
    ),
    webFile: "/assets/asgc-company-profile-2026-v2.pdf",
    downloadFile: "/assets/asgc-company-profile-2026-v2.pdf",
    fileName: "ASGC-Company-Profile.pdf",
  },
  projects: {
    eyebrow: "Projects",
    title: "Our projects",
    subtitle:
      "Photographs from ASGC sites, grouped by discipline: switchgear and distribution, control panels, mechanical and power generation, drainage, chlorine pipeline rerouting, landscaping and low-current systems.",
    pageHeading: {
      eyebrow: "Work packages",
      title: "Our work in the field",
      subtitle:
        "Seven work packages, each with its full set of site photographs. Open one to see every frame.",
    },
    viewAllLabel: "All projects",
    viewProjectLabel: "View project",
    viewGalleryLabel: "View photographs",
    photoCountLabel: "photographs",
    otherPackagesLabel: "Other work packages",
    openPhotoLabel: "Enlarge photograph",
    closeLabel: "Close",
    previousLabel: "Previous",
    nextLabel: "Next",
    photoLabel: "Photograph",
    items: getProjects("en"),
  },
  insights: {
    eyebrow: "Insights",
    title: "Articles",
    subtitle: "",
    viewAllLabel: "All articles",
    readMoreLabel: "Read more",
    items: [],
  },
  careers: {
    eyebrow: "Careers",
    title: "Working at ASGC",
    subtitle: "",
    cultureTitle: "",
    culturePoints: [],
    openingsTitle: "",
    applyLabel: "Apply",
    openings: [],
  },
  footer: {
    description:
      "A multidisciplinary construction and general supplies company delivering integrated engineering, contracting and supply, with core expertise in MEP works alongside solar energy, landscaping and general contracting.",
    quickLinksTitle: "Quick links",
    servicesTitle: "Our services",
    contactTitle: "Contact us",
    copyright:
      "© 2026 ASGC Construction & General Supplies. All rights reserved.",
    legalLinks: [
      { label: "About", href: "/en/about" },
      { label: "Profile", href: "/en/profile" },
    ],
  },
  common: {
    skipToContent: "Skip to content",
    backToHome: "Back to home",
    backToServices: "Back to all services",
    backToProjects: "Back to projects",
    backToInsights: "Back to insights",
    serviceScope: "Scope of work",
    keyDeliverables: "Deliverables and reports",
    standardsCompliance: "Standards and compliance",
    projectSpecs: "Project specifications",
    projectChallenge: "Engineering challenge",
    projectSolution: "Technical solution",
    projectResults: "Results and impact",
    keyTakeaways: "Key takeaways",
    relatedServices: "Related services",
  },
};
