export const hero = {
  location: "BENGALURU, IN",
  stackTag: ".NET / AZURE / MICROSERVICES",
  name: "BRIJESH R.",
  titleSolid: ["BACKEND", "SYSTEMS"],
  titleOutline: "ENGINEER",
  lead: "Senior Software Engineer building distributed systems in .NET, Azure & microservices.",
  sub: "8+ years shipping cloud-native platforms for healthcare, at scale.",
};

export const approach = {
  eyebrow: "[01] THE APPROACH",
  heading: [
    "Building resilient, cloud-native systems for ",
    { text: "healthcare at scale.", accent: true },
  ],
  intro:
    "I'm a backend engineer who likes the unglamorous parts of the job — defining service boundaries before a single endpoint exists, instrumenting systems so an on-call page beats a support ticket, and writing code that's boring to read because nothing about it surprises you in production. Most of the last eight years have gone into one domain: healthcare platforms that can't afford downtime and can't skip an audit trail. Lately that's meant pulling a monolith apart into services, wiring up event-driven messaging on Azure, and figuring out where GenAI/RAG actually earns a place in a pipeline instead of just being a demo. I'm still writing code every day — the engineers I work with are just part of how that code ships now.",
  cards: [
    {
      num: "01",
      title: "Architecture first.",
      body: "I design multi-tenant, event-driven platforms — defining service boundaries, REST contracts and messaging with Azure Service Bus & API Management before a line of code ships.",
    },
    {
      num: "02",
      title: "Scale with discipline.",
      body: "Led a monolith-to-microservices migration enabling independent deployments, handling 150K+ API requests/day while enforcing SOLID, code reviews and SonarQube quality gates.",
    },
    {
      num: "03",
      title: "People make systems.",
      body: "I lead 7–10 engineers across 3 products — running 1:1s, reviews, hiring and structured growth plans. Great architecture is only as resilient as the team behind it.",
    },
  ],
  stats: [
    { value: 35, suffix: "–40%", label: "SYSTEM PERFORMANCE GAIN" },
    { value: 150, prefix: "", suffix: "K+", label: "API REQUESTS / DAY" },
    { value: 25, suffix: "%", label: "FEWER PRODUCTION INCIDENTS" },
    { value: 70, suffix: "%", label: "CI PIPELINE TIME CUT (40→12M)" },
  ],
  marquee: [
    "MICROSERVICES",
    "AZURE CLOUD",
    "SYSTEM DESIGN",
    "DISTRIBUTED SYSTEMS",
    "EVENT-DRIVEN",
    ".NET CORE",
    "CI/CD",
    "AKS · DOCKER",
  ],
};

export const capabilities = {
  eyebrow: "[02] CAPABILITIES",
  heading: [
    "A backend & cloud toolkit, ",
    { text: "battle-tested in production.", muted: true },
  ],
  intro:
    "From service boundaries and event-driven messaging to CI/CD pipelines and team delivery — the full stack of scaling engineering.",
  groups: [
    {
      num: "01",
      title: "CLOUD & PLATFORM",
      icon: "Cloud",
      items: [
        "Microsoft Azure",
        "AKS · Docker",
        "Azure Service Bus",
        "API Management",
        "App Insights",
      ],
    },
    {
      num: "02",
      title: "BACKEND & ARCHITECTURE",
      icon: "Server",
      items: [
        ".NET / .NET Core",
        "ASP.NET Web API",
        "Microservices",
        "Event-Driven Systems",
        "System Design",
      ],
    },
    {
      num: "03",
      title: "DATA & DELIVERY",
      icon: "Database",
      items: [
        "SQL Server · MySQL",
        "CI/CD — GitHub Actions",
        "Jenkins · Harness",
        "Observability",
        "SonarQube",
      ],
    },
    {
      num: "04",
      title: "LEADERSHIP & AI",
      icon: "Users",
      items: [
        "Team Leadership",
        "Hiring & Mentoring",
        "Agile Delivery",
        "GenAI / RAG",
        "GitHub Copilot",
      ],
    },
  ],
};

export const experience = {
  eyebrow: "[03] TRAJECTORY",
  heading: ["Eight years, one direction — ", { text: "up.", accent: true }],
  roles: [
    {
      period: "DEC 2021 — PRESENT",
      place: "Bengaluru",
      title: "Senior Software Engineer / Engineering Lead",
      org: "Healthcare Product Group",
      current: true,
      bullets: [
        "Lead 7–10 engineers across 3 healthcare product lines in a de facto Engineering Manager role.",
        "Architect microservices-based, multi-tenant platforms handling 150K+ API requests/day.",
        "Led monolith-to-microservices migration; modernized CI/CD (Jenkins → GitHub Actions, Harness) & AKS.",
        "Improved system performance 35–40% and cut production incidents ~25% via observability.",
      ],
      tags: ["AZURE", "MICROSERVICES", "LEADERSHIP", "CI/CD"],
    },
    {
      period: "MAR 2020 — DEC 2021",
      place: "India",
      title: "Software Engineer",
      org: "Odyssey Healthcare Platform",
      current: false,
      bullets: [
        "Built backend services & APIs using .NET Core and ASP.NET Web API.",
        "Drove early-stage microservices adoption and system modularization.",
        "Built React frontend components with seamless backend integration.",
      ],
      tags: [".NET CORE", "REACT", "MYSQL"],
    },
    {
      period: "MAR 2018 — MAR 2020",
      place: "Bengaluru",
      title: "Associate Software Engineer",
      org: "Enterprise Systems",
      current: false,
      bullets: [
        "Developed enterprise desktop modules using .NET Framework, WCF and WPF.",
        "Implemented SQL Server queries and core backend business logic.",
        "Built foundations in enterprise architecture and healthcare domain systems.",
      ],
      tags: [".NET", "WCF/WPF", "SQL SERVER"],
    },
  ],
};

export const work = {
  eyebrow: "[04] SELECTED WORK",
  heading: ["Systems that ship, scale, and ", { text: "stay up.", accent: true }],
  projects: [
    {
      tag: "SYSTEMS ARCHITECTURE",
      title: "Multi-Tenant Healthcare Platform",
      body: "Event-driven, multi-tenant platform with defined service boundaries over Azure Service Bus & APIM. 150K+ requests/day with independent deployments.",
      chips: ["150K+ REQ/DAY", "MULTI-TENANT", "EVENT-DRIVEN"],
    },
    {
      tag: "MIGRATION",
      title: "Monolith → Microservices",
      body: "Decomposed a legacy monolith into independently deployable services, unlocking scalability & team autonomy.",
      chips: ["+20% VELOCITY", "SOLID"],
    },
    {
      tag: "PLATFORM ENGINEERING",
      title: "CI/CD Modernization",
      body: "Jenkins → GitHub Actions & Harness with containerized AKS delivery. Pipeline time cut 40→12 min.",
      chips: ["70% FASTER", "AKS · DOCKER"],
    },
    {
      tag: "INNOVATION",
      title: "GenAI-Assisted Delivery",
      body: "Introduced Copilot-driven workflows and applied GenAI/RAG in production. Recognized with the Advanced Pillar Award.",
      chips: ["RAG IN PROD", "AWARD-WINNING"],
    },
  ],
};

export const contact = {
  eyebrow: "[05] CONTACT",
  headingSolid: "LET'S",
  headingOutline: "BUILD.",
  blurb:
    "Open to Senior Backend Engineer, Staff Engineer and Tech Lead roles — and always up for a conversation about distributed systems, healthcare-scale platforms, or where GenAI actually belongs in production.",
  email: "brijeshr18@outlook.com",
  phone: "+91 95911 39907",
  linkedin: { label: "linkedin.com/in/brijeshr18", href: "https://linkedin.com/in/brijeshr18" },
  place: "Bengaluru, IN",
};

export const nav = [
  { label: "ABOUT", href: "#about" },
  { label: "STACK", href: "#stack" },
  { label: "EXPERIENCE", href: "#experience" },
  { label: "WORK", href: "#work" },
];
