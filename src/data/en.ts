import type { SiteContent } from "@/types/site";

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
  header: {
    nav: [
      { label: "Home", href: "/en" },
      { label: "About", href: "/en/about" },
      { label: "Services", href: "/en/services" },
      { label: "Contact", href: "/en/contact" },
    ],
    quickContact: "Request a quote",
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
    primaryCta: "Our services",
    primaryCtaHref: "/en/services",
    secondaryCta: "Our approach",
    secondaryCtaHref: "/en/#methodology",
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
        image: "/assets/engine-team.jpg",
      },
      {
        number: "02",
        title: "Planning and technical coordination",
        description:
          "Setting the execution plan and coordinating mechanical, electrical and plumbing works with the other disciplines.",
        icon: "sliders",
        image: "/assets/panel-wiring.jpg",
      },
      {
        number: "03",
        title: "Quality control and assurance",
        description:
          "Checking and reviewing the works against the approved quality standards at every stage.",
        icon: "shield",
        image: "/assets/coating-qc.jpg",
      },
      {
        number: "04",
        title: "Health and safety compliance",
        description:
          "Applying health and safety requirements on site to protect the team and the facility.",
        icon: "chart",
        image: "/assets/site-aerial.jpg",
      },
      {
        number: "05",
        title: "Efficient execution and timely delivery",
        description:
          "Running site works efficiently and managing the schedule to reach handover on time.",
        icon: "users",
        image: "/assets/solar-carport-blue.jpg",
      },
      {
        number: "06",
        title: "Client communication and satisfaction",
        description:
          "Keeping the client updated and following up on their notes until the result works for them.",
        icon: "sliders",
        image: "/assets/automation-rack-1.jpg",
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
          description: "Consistent quality standards at every stage of the project.",
        },
        {
          title: "Integrity & transparency",
          description: "Clear and straightforward dealing with clients, partners and suppliers.",
        },
        {
          title: "Health, safety & environment",
          description: "The safety of the team, the site and the environment comes first.",
        },
        {
          title: "Professionalism & accountability",
          description: "A clear commitment to our responsibilities on every project.",
        },
        {
          title: "Innovation & sustainability",
          description: "Practical solutions that respect sustainability and resource efficiency.",
        },
        {
          title: "Client satisfaction",
          description: "A final result that meets the client's requirements and expectations.",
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
        image: "/assets/panel-wiring.jpg",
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
        image: "/assets/engine-head.jpg",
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
        image: "/assets/pump-panels-2.jpg",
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
        image: "/assets/solar-carport-blue.jpg",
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
        image: "/assets/site-aerial.jpg",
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
        image: "/assets/coating-qc.jpg",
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
        image: "/assets/pump-panels-3.jpg",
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
  projects: {
    eyebrow: "Projects",
    title: "Our projects",
    subtitle: "",
    viewAllLabel: "All projects",
    viewProjectLabel: "View project",
    items: [],
  },
  insights: {
    eyebrow: "Insights",
    title: "Articles",
    subtitle: "",
    viewAllLabel: "All articles",
    readMoreLabel: "Read more",
    items: [],
  },
  contact: {
    eyebrow: "Contact us",
    title: "Have a project or need a quotation?",
    subtitle:
      "Our team is ready to review your project requirements and send a technical and commercial offer.",
    features: [
      {
        title: "Quick response",
        description: "We reply to enquiries and quotation requests as soon as possible.",
        icon: "clock",
      },
      {
        title: "Clear steps",
        description: "Requirements review, a clear technical and commercial offer, then scheduled execution.",
        icon: "list",
      },
      {
        title: "Quality that lasts",
        description: "Quality, health and safety standards applied at every stage of the project.",
        icon: "award",
      },
    ],
    directInfo: {
      emailLabel: "Email",
      email: "info@asgc-company.com",
      phoneLabel: "Phone",
      phone: "+966 50 000 0000",
      addressLabel: "Head office",
      address: "Industrial & logistics area — engineering office",
      hoursLabel: "Working hours",
      hours: "Sunday - Thursday: 8:00 AM - 5:00 PM",
    },
    form: {
      nameLabel: "Full name",
      namePlaceholder: "e.g. Ahmed Al Salem",
      contactLabel: "Email or phone number",
      contactPlaceholder: "name@company.com or 05xxxxxxxx",
      serviceLabel: "Service needed",
      servicePlaceholder: "Select a service...",
      detailsLabel: "Project details",
      detailsPlaceholder: "Briefly describe the site, scope of work, or the service you need...",
      submitLabel: "Send request",
      submittingLabel: "Sending...",
      successTitle: "Your request has been received",
      successMessage:
        "Thank you for contacting ASGC. The relevant team will review the details and get back to you shortly.",
      resetLabel: "Send another request",
      errors: {
        nameRequired: "Please enter your full name.",
        contactRequired: "Please enter an email or phone number.",
        contactInvalid: "Please enter a valid email or phone number.",
        serviceRequired: "Please select the service you need.",
        detailsRequired: "Please describe the project details (at least 10 characters).",
      },
    },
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
    contactTitle: "Contact details",
    copyright: "© 2026 ASGC Construction & General Supplies. All rights reserved.",
    legalLinks: [
      { label: "About", href: "/en/about" },
      { label: "Contact", href: "/en/contact" },
    ],
  },
  common: {
    backToHome: "Back to home",
    backToServices: "Back to all services",
    backToProjects: "Back to projects",
    backToInsights: "Back to insights",
    requestQuote: "Request this service",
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
