import type { SiteContent } from "@/types/site";

export const enContent: SiteContent = {
  locale: "en",
  dir: "ltr",
  brand: {
    name: "ASGC Engineering & Technical Services",
    shortName: "ASGC",
    tagline: "Your Trusted Partner in Power, Industrial & Marine Engineering",
  },
  meta: {
    title: "ASGC | Integrated Engineering & Technical Solutions",
    description:
      "Specialized engineering and technical services company covering power & electrical systems, generators & automation, solar energy, marine maintenance, and industrial machinery support.",
  },
  header: {
    nav: [
      { label: "Home", href: "/en" },
      { label: "About", href: "/en/about" },
      { label: "Services", href: "/en/services" },
      { label: "Projects", href: "/en/projects" },
      { label: "Insights", href: "/en/insights" },
      { label: "Careers", href: "/en/careers" },
      { label: "Contact", href: "/en/contact" },
    ],
    quickContact: "Request Consultation",
    switchLangLabel: "عربي",
    switchThemeLabel: "Toggle theme",
    menuOpenLabel: "Open menu",
    menuCloseLabel: "Close menu",
  },
  hero: {
    badge: "Reliable Engineering • 24/7 Response • Global Standards",
    title: "Engineering & Technical Solutions",
    titleHighlight: "Built for Operational Continuity & Precision",
    subtitle:
      "We deliver electrical testing & commissioning, generator control & automation, solar hybrid systems, and marine & industrial maintenance with disciplined engineering methodology.",
    primaryCta: "Our Projects",
    primaryCtaHref: "/en/projects",
    secondaryCta: "Our Methodology",
    secondaryCtaHref: "/en/#methodology",
    statsStrip: [
      { label: "Completed Projects", value: "180+" },
      { label: "Operational Uptime", value: "99.8%" },
      { label: "Emergency Support", value: "24/7" },
      { label: "Safety Compliance", value: "ISO / IEC" },
    ],
  },
  about: {
    eyebrow: "About & Methodology",
    title: "A Structured Engineering Process from Diagnostics to Safe Commissioning",
    description:
      "ASGC combines deep field expertise with modern diagnostic instrumentation to deliver end-to-end engineering solutions for industrial facilities, marine fleets, and critical power infrastructure.",
    ctaLabel: "More About Us",
    ctaHref: "/en/about",
    steps: [
      {
        number: "01",
        title: "Expert Engineering Team",
        description:
          "Certified electrical, automation, and marine engineers with extensive hands-on field experience in high-demand environments.",
        icon: "users",
        image: "/assets/engine-team.jpg",
      },
      {
        number: "02",
        title: "Tailored Facility Solutions",
        description:
          "Every maintenance and upgrade plan is engineered around your load profile, operating conditions, and uptime targets.",
        icon: "sliders",
        image: "/assets/comap-controller.jpg",
      },
      {
        number: "03",
        title: "Strict Quality & Safety",
        description:
          "Full adherence to IEC, IEEE, and NFPA standards across every inspection, test procedure, and commissioning milestone.",
        icon: "shield",
        image: "/assets/coating-qc.jpg",
      },
      {
        number: "04",
        title: "Measurable Results",
        description:
          "Documented pre- and post-execution technical reports showing energy efficiency gains, voltage stability, and fault reduction.",
        icon: "chart",
        image: "/assets/solar-carport-blue.jpg",
      },
    ],
    extendedStory: {
      missionTitle: "Our Mission",
      missionText:
        "Empowering industrial plants, marine vessels, and power facilities to operate safely and efficiently through precision engineering, proactive maintenance, and sustainable energy solutions.",
      visionTitle: "Our Vision",
      visionText:
        "To be the region's premier engineering and technical partner for reliable power systems, industrial automation, and specialized marine services.",
      valuesTitle: "Core Values",
      values: [
        {
          title: "Engineering Precision",
          description: "Every technical decision is backed by calibrated measurements and verified field data.",
        },
        {
          title: "Safety First",
          description: "Protecting personnel, critical assets, and marine environments is our non-negotiable priority.",
        },
        {
          title: "Clarity & Transparency",
          description: "Clear reporting, defined timelines, and transparent scopes from day one.",
        },
      ],
    },
  },
  partners: {
    eyebrow: "Technologies & Systems We Work With",
    title: "Proven Expertise Across Leading Global Industrial Brands",
    subtitle:
      "Our engineers service, program, and commission power and control ecosystems from the world's top manufacturers.",
    items: [
      { name: "Siemens", category: "Industrial Automation & PLC" },
      { name: "ABB", category: "Power Distribution & Protection" },
      { name: "Schneider Electric", category: "Switchgear & Energy Management" },
      { name: "Caterpillar", category: "Diesel Generators & Engines" },
      { name: "Cummins", category: "Standby Power Generation" },
      { name: "Deep Sea Electronics", category: "Generator Control Modules" },
      { name: "ComAp", category: "Synchronization & Smart Control" },
      { name: "SMA / Huawei", category: "Solar Inverters & Hybrids" },
    ],
  },
  metrics: {
    eyebrow: "Why Choose Us",
    title: "Numbers That Reflect Field Readiness & Reliability",
    subtitle:
      "Real operational benchmarks built across years of executing complex projects in demanding industrial and marine sectors.",
    items: [
      {
        number: "01",
        value: "180+",
        label: "Projects Delivered",
        description: "Testing, retrofitting, automation, and power system installations completed on schedule.",
      },
      {
        number: "02",
        value: "45+",
        label: "Facilities & Vessels Served",
        description: "Manufacturing plants, ports, marine tugboats, and commercial logistics hubs.",
      },
      {
        number: "03",
        value: "06",
        label: "Core Engineering Domains",
        description: "Spanning electrical power, generator control, solar energy, marine, and industrial machinery.",
      },
      {
        number: "04",
        value: "24/7",
        label: "Field Support & Response",
        description: "Rapid-response engineering teams ready around the clock for critical troubleshooting.",
      },
    ],
  },
  services: {
    eyebrow: "Engineering & Technical Services",
    title: "Integrated Capabilities Under One Roof",
    subtitle:
      "We cover the complete lifecycle of your engineering assets—from design and commissioning to preventive diagnostics and 24/7 emergency intervention.",
    viewAllLabel: "View All Services",
    learnMoreLabel: "Service Details",
    items: [
      {
        number: "(01)",
        slug: "power-electrical-systems",
        title: "Power & Electrical Systems",
        shortDescription:
          "Inspection, testing, and commissioning of switchgear, transformers, and cables for safe, stable operation.",
        fullDescription:
          "Comprehensive MV/LV electrical services including infrared thermography, insulation resistance testing, protection relay calibration, and power quality audits to prevent unplanned outages.",
        icon: "zap",
        image: "/assets/panel-wiring.jpg",
        features: [
          "Insulation & Earth Resistance Testing (Megger)",
          "Infrared Thermography for Switchgear & Panels",
          "Protection Relay Calibration & Breaker Testing",
        ],
        deliverables: [
          "Detailed engineering inspection report with thermal imagery",
          "Switchgear & transformer operational safety compliance certificate",
          "Scheduled preventive maintenance roadmap",
        ],
        standards: ["IEC 61439", "IEEE Std 400", "NFPA 70B"],
      },
      {
        number: "(02)",
        slug: "electrical-control-generators",
        title: "Electrical Control & Generators",
        shortDescription:
          "Design and programming of PLC/ATS control panels and multi-generator synchronization systems.",
        fullDescription:
          "Specialized in building and retrofitting Automatic Transfer Switches (ATS), generator-to-grid synchronization systems, and Deep Sea / ComAp / PLC programming for uninterrupted backup power.",
        icon: "cpu",
        image: "/assets/comap-controller.jpg",
        features: [
          "Generator Controller Upgrades & Programming",
          "ATS Panels & Multi-Set Load Synchronization",
          "Full-Capacity Load Bank Testing",
        ],
        deliverables: [
          "Updated As-Built electrical schematics",
          "Verified PLC / DSE / ComAp configuration backups",
          "Load bank endurance and step-load performance logs",
        ],
        standards: ["ISO 8528", "IEC 60947", "UL 1008"],
      },
      {
        number: "(03)",
        slug: "solar-energy-solutions",
        title: "Solar Energy Solutions",
        shortDescription:
          "Design, installation, and maintenance of commercial solar PV plants and PV-diesel hybrid systems.",
        fullDescription:
          "Helping facilities cut energy costs with engineered On-Grid solar plants and intelligent PV-Diesel hybrid integrations with real-time performance monitoring.",
        icon: "sun",
        image: "/assets/solar-carport-blue.jpg",
        features: [
          "Feasibility Studies, Load Profiling & Yield Simulation",
          "PV-Diesel Hybrid Systems with Reverse Power Protection",
          "Inverter Diagnostics & Preventive Array Maintenance",
        ],
        deliverables: [
          "Energy yield simulation and ROI analysis report",
          "Cloud-based real-time generation & load dashboard",
          "Full IEC commissioning & performance verification report",
        ],
        standards: ["IEC 62446", "IEC 61724", "IEEE 1547"],
      },
      {
        number: "(04)",
        slug: "marine-tugboat-maintenance",
        title: "Marine Maintenance & Tugboat Services",
        shortDescription:
          "Electrical, mechanical, and alarm/monitoring system maintenance for tugboats and service vessels.",
        fullDescription:
          "Dedicated technical support for marine fleets and tugboats covering marine generators, main switchboards, Alarm & Monitoring Systems (AMS), and classification-ready safety testing.",
        icon: "anchor",
        image: "/assets/wheelhouse-day.jpg",
        features: [
          "Marine Main Switchboard & Generator Maintenance",
          "Alarm & Monitoring System (AMS) Calibration",
          "Moisture & Salt-Resistant Insulation Diagnostics",
        ],
        deliverables: [
          "Classification-ready marine maintenance logbook",
          "Polarization Index & Megger reports for marine motors",
          "On-site dockside and dry-dock engineering support",
        ],
        standards: ["IEC 60092", "SOLAS", "IACS Rules"],
      },
      {
        number: "(05)",
        slug: "industrial-machinery-support",
        title: "Industrial Machinery & Equipment Support",
        shortDescription:
          "Electro-mechanical troubleshooting, VFD drive retrofits, and production line reliability upgrades.",
        fullDescription:
          "Supporting heavy industrial machinery and production lines through root-cause fault diagnostics, Variable Frequency Drive (VFD) and Soft Starter commissioning, and control panel retrofitting.",
        icon: "cog",
        image: "/assets/automation-rack-1.jpg",
        features: [
          "VFD & Soft Starter Commissioning & Replacement",
          "Legacy Control Panel Retrofitting & Modernization",
          "On-Site Electro-Mechanical Fault Diagnostics",
        ],
        deliverables: [
          "Complete drive parameter & motor nameplate documentation",
          "Root Cause Analysis (RCA) failure report",
          "Critical spare parts optimization recommendations",
        ],
        standards: ["IEC 61800", "ISO 13849", "IEC 60204-1"],
      },
      {
        number: "(06)",
        slug: "testing-commissioning-diagnostics",
        title: "Testing, Commissioning & Diagnostics",
        shortDescription:
          "Site Acceptance Testing (SAT), power quality & harmonic analysis, and 24/7 emergency support.",
        fullDescription:
          "Ensuring new and existing installations meet strict performance criteria through comprehensive Site Acceptance Testing (SAT), harmonic distortion studies, and rapid-response emergency teams.",
        icon: "activity",
        image: "/assets/engine-monitoring.jpg",
        features: [
          "Power Quality & Harmonic Distortion Audits",
          "Site Acceptance Testing (SAT) & Commissioning",
          "24/7 Rapid-Response Engineering Intervention",
        ],
        deliverables: [
          "Power quality & power factor correction audit report",
          "Signed SAT & safe-to-energize commissioning protocols",
          "Harmonic mitigation & efficiency improvement plan",
        ],
        standards: ["IEEE 519", "IEC 61000", "NETA ATS"],
      },
    ],
  },
  projects: {
    eyebrow: "Projects Showcase",
    title: "Selected Engineering Projects",
    subtitle:
      "Real-world installations and technical overhauls delivered with precision and strict schedule adherence.",
    viewAllLabel: "All Projects",
    viewProjectLabel: "View Project",
    items: [
      {
        slug: "industrial-substation-upgrade",
        title: "Industrial Complex Substation Testing & Upgrade",
        category: "Power Systems",
        location: "Industrial Zone",
        year: "2025",
        client: "Manufacturing Industries Complex",
        summary:
          "Full thermographic inspection, insulation testing, and protection relay calibration across 12 MV switchgear cells and 6.5 MW main distribution.",
        challenge:
          "The facility experienced recurring voltage fluctuations and nuisance main breaker trips during peak summer production loads.",
        solution:
          "Conducted a comprehensive infrared scan, 7-day power quality logging, digital relay recalibration, and critical busbar torque rectification.",
        results: [
          "94% reduction in unplanned electrical trips over the first year",
          "Power factor improved from 0.81 to 0.97",
          "Delivered complete digital maintenance & compliance dossier",
        ],
        specs: [
          { label: "Total Capacity", value: "6.5 MW" },
          { label: "Voltage Level", value: "11 kV / 400 V" },
          { label: "Execution Time", value: "18 Days" },
          { label: "Standard", value: "IEC 61439" },
        ],
        accentColor: "from-sky-500/20 to-blue-600/10",
        icon: "zap",
        image: "/assets/pump-panels-3.jpg",
      },
      {
        slug: "tugboat-electrical-overhaul",
        title: "Marine Tugboat Electrical & AMS Overhaul",
        category: "Marine Maintenance",
        location: "Commercial Port",
        year: "2025",
        client: "Port & Marine Services Fleet",
        summary:
          "Modernization of the main marine switchboard, Alarm & Monitoring System (AMS), and auxiliary generator controls for a harbor tugboat.",
        challenge:
          "Corroded legacy switchgear components and missing schematics delayed marine safety authority recertification.",
        solution:
          "Rebuilt the marine switchboard with marine-grade components, upgraded synchronization controllers, and completed full insulation & load tests.",
        results: [
          "Passed marine classification inspection on the first survey",
          "Generator changeover time reduced to under 4 seconds",
          "Delivered complete digital as-built schematics for vessel crew",
        ],
        specs: [
          { label: "Generator Rating", value: "2 × 320 kVA" },
          { label: "Control System", value: "PLC + HMI" },
          { label: "Execution Time", value: "24 Days" },
          { label: "Standard", value: "IEC 60092" },
        ],
        accentColor: "from-cyan-500/20 to-teal-600/10",
        icon: "anchor",
        image: "/assets/wheelhouse-day.jpg",
      },
      {
        slug: "hybrid-solar-diesel-plant",
        title: "450 kWp PV-Diesel Hybrid Plant for Logistics Hub",
        category: "Solar Energy",
        location: "Logistics Park",
        year: "2024",
        client: "Cold-Chain Supply & Storage Center",
        summary:
          "Engineering and commissioning of a 450 kWp solar array integrated seamlessly with existing diesel generators for cold-storage facilities.",
        challenge:
          "High annual diesel fuel costs while requiring uninterrupted 24/7 power stability for temperature-controlled warehouses.",
        solution:
          "Installed a high-efficiency PV array with an intelligent PV-Diesel hybrid controller balancing solar penetration and generator spinning reserve.",
        results: [
          "42% reduction in annual diesel fuel consumption",
          "Projected payback period under 3.2 years",
          "Real-time cloud monitoring of solar yield and generator load",
        ],
        specs: [
          { label: "Solar Capacity", value: "450 kWp" },
          { label: "Architecture", value: "PV-Diesel Hybrid" },
          { label: "Annual Savings", value: "42% Fuel" },
          { label: "Standard", value: "IEC 62446" },
        ],
        accentColor: "from-amber-500/20 to-orange-600/10",
        icon: "sun",
        image: "/assets/solar-aerial-1.jpg",
      },
      {
        slug: "generator-sync-ats-automation",
        title: "2 MW Four-Generator Synchronization & ATS Automation",
        category: "Control & Generators",
        location: "Tech Business Park",
        year: "2024",
        client: "Enterprise Data & Business Complex",
        summary:
          "Design and programming of automatic synchronization, load sharing, and ATS panels for four 500 kVA standby diesel generators.",
        challenge:
          "The campus required ultra-reliable automatic backup power with staged load management during utility grid outages.",
        solution:
          "Engineered ComAp-based synchronization panels and executed full-scale resistive/reactive Load Bank testing.",
        results: [
          "Critical loads restored and synchronized within 8.5 seconds",
          "Optimized fuel consumption via automated load-demand staging",
          "100% readiness verified across simulated blackout drills",
        ],
        specs: [
          { label: "Total Capacity", value: "4 × 500 kVA" },
          { label: "Controllers", value: "ComAp InteliGen" },
          { label: "Response Time", value: "8.5 sec" },
          { label: "Standard", value: "ISO 8528" },
        ],
        accentColor: "from-indigo-500/20 to-sky-600/10",
        icon: "cpu",
        image: "/assets/comap-controller.jpg",
      },
      {
        slug: "production-line-vfd-retrofit",
        title: "Industrial Production Line VFD & PLC Retrofit",
        category: "Industrial Machinery",
        location: "Second Industrial City",
        year: "2024",
        client: "Construction Materials Plant",
        summary:
          "Replaced legacy DOL starters with modern Variable Frequency Drives (VFDs) and upgraded PLC/HMI control for a 16-motor line.",
        challenge:
          "High motor inrush currents caused mechanical stress on gearboxes and frequent conveyor downtime.",
        solution:
          "Supplied and programmed industrial VFDs with centralized PLC/HMI speed control during a tightly scheduled 72-hour shutdown.",
        results: [
          "23% reduction in production line electrical energy consumption",
          "Significant drop in mechanical wear on belts and gearboxes",
          "Precision speed control reducing material waste",
        ],
        specs: [
          { label: "Driven Motors", value: "16 Units" },
          { label: "Energy Savings", value: "23%" },
          { label: "Downtime Window", value: "72 Hours" },
          { label: "Standard", value: "IEC 61800" },
        ],
        accentColor: "from-emerald-500/20 to-teal-600/10",
        icon: "cog",
        image: "/assets/engine-hoist.jpg",
      },
      {
        slug: "power-quality-harmonic-audit",
        title: "Power Quality & Harmonic Mitigation for Medical Center",
        category: "Testing & Diagnostics",
        location: "City Center",
        year: "2025",
        client: "Specialized Medical Center",
        summary:
          "Comprehensive harmonic distortion audit and active harmonic filter deployment to protect sensitive medical imaging systems.",
        challenge:
          "Elevated transformer temperatures and intermittent interference on diagnostic imaging equipment due to non-linear loads.",
        solution:
          "Deployed Class-A power quality analyzers to pinpoint harmonic orders, followed by commissioning a 300 A Active Harmonic Filter.",
        results: [
          "Reduced Total Harmonic Distortion (THD) from 14.5% to under 3.2%",
          "Eliminated interference on sensitive MRI and CT equipment",
          "Lowered main transformer operating temperature by 11°C",
        ],
        specs: [
          { label: "Post-Mitigation THD", value: "< 3.2%" },
          { label: "Filter Capacity", value: "300 A Active" },
          { label: "Audit Duration", value: "14 Days" },
          { label: "Standard", value: "IEEE 519" },
        ],
        accentColor: "from-blue-500/20 to-violet-600/10",
        icon: "activity",
        image: "/assets/automation-rack-1.jpg",
      },
    ],
  },
  insights: {
    eyebrow: "Technical Insights",
    title: "Latest Engineering Articles & Field Studies",
    subtitle:
      "Practical technical perspectives written by our engineers on predictive maintenance, energy efficiency, and marine & electrical safety.",
    viewAllLabel: "All Insights",
    readMoreLabel: "Read More",
    items: [
      {
        slug: "predictive-thermography-electrical-panels",
        title: "How Infrared Thermography Prevents Switchgear Failures Before They Happen",
        category: "Power Systems",
        date: "November 15, 2026",
        readTime: "4 min read",
        author: "Eng. Tarek Al-Mansour",
        authorRole: "Lead Power Testing Engineer",
        excerpt:
          "Why non-invasive thermal scanning under live load is the fastest way to detect loose terminations, overloaded phases, and fire hazards.",
        image: "/assets/pump-panels-2.jpg",
        content: [
          "Loose busbar connections and unbalanced phase loads are among the leading causes of unplanned plant shutdowns. Nearly all of these faults begin as localized temperature rises long before a breaker trips.",
          "Infrared thermography allows engineers to inspect switchgear, transformers, and motor control centers under full operating load without interrupting production.",
          "At ASGC, we follow NETA and NFPA 70B severity classifications (ΔT) to deliver prioritized, actionable reports that help maintenance teams fix issues during planned windows.",
        ],
        keyTakeaways: [
          "Biannual thermal inspections cut emergency electrical failures by over 70%.",
          "A temperature delta exceeding 15°C above similar components requires immediate intervention.",
          "Combining thermography with power quality logging provides a complete health profile.",
        ],
      },
      {
        slug: "hybrid-solar-diesel-industrial-sites",
        title: "PV-Diesel Hybrid Systems: When Do They Deliver Maximum ROI?",
        category: "Solar Energy",
        date: "October 28, 2026",
        readTime: "5 min read",
        author: "Eng. Sarah Al-Abdullah",
        authorRole: "Renewable Energy Systems Engineer",
        excerpt:
          "An engineering guide to integrating solar PV with diesel generators at remote industrial and logistics sites without compromising grid stability.",
        image: "/assets/pump-panels-3.jpg",
        content: [
          "Many off-grid industrial and logistics facilities rely heavily on diesel generators, resulting in high fuel expenses and frequent engine maintenance.",
          "Modern PV-Diesel hybrid controllers synchronize solar inverters with generator sets, actively preventing reverse power flow into the diesel alternators.",
          "They also maintain minimum generator loading thresholds (spinning reserve) to prevent wet stacking and extend engine overhaul intervals.",
        ],
        keyTakeaways: [
          "Hybrid systems typically save 30% to 50% of annual diesel fuel consumption.",
          "Protecting generators from low-load operation extends engine lifespan.",
          "Modular architecture allows seamless battery storage expansion later.",
        ],
      },
      {
        slug: "marine-electrical-safety-insulation-testing",
        title: "Electrical Insulation Testing Standards for Tugboats & Marine Fleets",
        category: "Marine Maintenance",
        date: "October 10, 2026",
        readTime: "4 min read",
        author: "Eng. Khaled Al-Bahairi",
        authorRole: "Marine Electrical Specialist",
        excerpt:
          "Why high humidity, salt mist, and continuous vibration require specialized Megger and Polarization Index protocols on marine vessels.",
        image: "/assets/engine-head.jpg",
        content: [
          "Marine electrical systems operate in one of the harshest environments possible—combining salt-laden humidity, thermal cycling, and constant propulsion vibration.",
          "A drop in insulation resistance on main propulsion motors or auxiliary alternators can rapidly escalate into ground faults during critical harbor maneuvers.",
          "ASGC recommends scheduled Megger and Polarization Index (PI) testing in accordance with IEC 60092 to keep tugboats classification-ready year-round.",
        ],
        keyTakeaways: [
          "Tracking Polarization Index (PI) reveals winding moisture and contamination early.",
          "Functional anti-condensation space heaters are critical during vessel standby.",
          "IEC 60092 compliance streamlines annual marine classification surveys.",
        ],
      },
    ],
  },
  contact: {
    eyebrow: "Contact Us",
    title: "Have a Project or Need Urgent Engineering Support?",
    subtitle:
      "Our engineering team is ready to assess your facility requirements and provide a clear technical proposal.",
    features: [
      {
        title: "Rapid Response",
        description: "We respond to all engineering inquiries and emergency dispatches within hours, 7 days a week.",
        icon: "clock",
      },
      {
        title: "Clear Process",
        description: "Site assessment, accurate diagnostics, transparent proposal, and documented execution.",
        icon: "list",
      },
      {
        title: "Lasting Quality",
        description: "Every project is delivered to international standards with full test reports and warranty.",
        icon: "award",
      },
    ],
    directInfo: {
      emailLabel: "Email Address",
      email: "info@asgc-company.com",
      phoneLabel: "Phone & 24/7 Emergency",
      phone: "+966 50 000 0000",
      addressLabel: "Headquarters",
      address: "Industrial & Logistics Zone — Engineering HQ",
      hoursLabel: "Working Hours",
      hours: "Sun - Thu: 8:00 AM - 5:00 PM (24/7 Emergency Support)",
    },
    form: {
      nameLabel: "Full Name",
      namePlaceholder: "e.g., Eng. Ahmed Al-Salem",
      contactLabel: "Email or Phone Number",
      contactPlaceholder: "name@company.com or +966 5x xxx xxxx",
      serviceLabel: "Required Service",
      servicePlaceholder: "Select an engineering service...",
      detailsLabel: "Project or Technical Details",
      detailsPlaceholder: "Briefly describe your facility, approximate capacity, or technical requirement...",
      submitLabel: "Submit Engineering Request",
      submittingLabel: "Submitting Request...",
      successTitle: "Request Received Successfully",
      successMessage:
        "Thank you for contacting ASGC. A specialized engineer will review your details and reach out shortly.",
      resetLabel: "Send Another Request",
      errors: {
        nameRequired: "Please enter your full name.",
        contactRequired: "Please enter your email address or phone number.",
        contactInvalid: "Please enter a valid email address or phone number.",
        serviceRequired: "Please select a service.",
        detailsRequired: "Please provide brief project details (at least 10 characters).",
      },
    },
  },
  careers: {
    eyebrow: "Careers",
    title: "Build Your Engineering Career With Us",
    subtitle:
      "We are always looking for skilled engineers and technicians passionate about field precision in power, automation, and marine systems.",
    cultureTitle: "Why Work at ASGC?",
    culturePoints: [
      {
        title: "Diverse Technical Projects",
        description: "Work hands-on with advanced power, automation, solar, and marine systems.",
      },
      {
        title: "Continuous Upskilling",
        description: "Certified training on modern diagnostic instruments and PLC/SCADA platforms.",
      },
      {
        title: "Safety & Professionalism",
        description: "Strict occupational safety culture with clear recognition for technical excellence.",
      },
    ],
    openingsTitle: "Current Engineering Openings",
    applyLabel: "Apply for Role",
    openings: [
      {
        id: "electrical-testing-engineer",
        title: "Power Systems Testing & Commissioning Engineer",
        department: "Power Systems Division",
        location: "Field / HQ",
        type: "Full-time",
        summary:
          "Execute MV/LV switchgear testing, protection relay calibration, and Site Acceptance Testing (SAT).",
        requirements: [
          "B.Sc. in Electrical Engineering (Power & Control).",
          "3+ years of experience in substation and switchgear testing.",
          "Proficiency with secondary injection and thermal imaging equipment.",
        ],
      },
      {
        id: "plc-generator-automation-engineer",
        title: "Automation & Generator Control Engineer (PLC / ATS)",
        department: "Control & Generators Division",
        location: "Field",
        type: "Full-time",
        summary:
          "Design and program generator synchronization panels, Deep Sea / ComAp controllers, and industrial VFDs.",
        requirements: [
          "Hands-on experience in PLC programming and generator synchronization.",
          "Ability to read and update electrical schematics (AutoCAD / EPLAN).",
          "Strong field troubleshooting skills.",
        ],
      },
      {
        id: "marine-electrical-technician",
        title: "Senior Marine Electrical Technician",
        department: "Marine Maintenance Division",
        location: "Ports & Dry Docks",
        type: "Full-time",
        summary:
          "Maintain marine switchboards, vessel generators, and Alarm & Monitoring Systems aboard harbor tugboats.",
        requirements: [
          "Technical diploma in Electrical or Marine Engineering.",
          "Minimum 2 years of experience on marine vessels or tugboats.",
          "Strict adherence to marine safety standards.",
        ],
      },
    ],
  },
  footer: {
    description:
      "An engineering and technical services company specializing in power & electrical systems, generator control, solar energy, and marine & industrial maintenance.",
    quickLinksTitle: "Quick Links",
    servicesTitle: "Engineering Services",
    contactTitle: "Contact Information",
    copyright: "© 2026 ASGC Engineering & Technical Services. All rights reserved.",
    legalLinks: [
      { label: "Quality & Safety Policy", href: "/en/about" },
      { label: "Technical Support", href: "/en/contact" },
    ],
  },
  common: {
    backToHome: "Back to Home",
    backToServices: "Back to All Services",
    backToProjects: "Back to Projects",
    backToInsights: "Back to Insights",
    requestQuote: "Request This Service",
    keyDeliverables: "Key Deliverables",
    standardsCompliance: "Standards & Compliance",
    projectSpecs: "Technical Specifications",
    projectChallenge: "Engineering Challenge",
    projectSolution: "Implemented Solution",
    projectResults: "Results & Operational Impact",
    keyTakeaways: "Key Engineering Takeaways",
    relatedServices: "Related Services",
  },
};
