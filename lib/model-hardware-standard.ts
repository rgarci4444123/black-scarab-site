import type { CaseStudyArticle } from "@/lib/case-studies";

export const mhsWebsite = "https://www.modelhardwarestandard.com/";

export const mhsSources = [
  {
    label: "Anthropic — Previewing the Model Hardware Standard",
    contribution: "Technical architecture, research partners and early experiments",
    url: "https://www.anthropic.com/news/model-hardware-standard-research-preview",
  },
  {
    label: "Model Hardware Standard — Official website",
    contribution: "Research participation",
    url: mhsWebsite,
  },
  {
    label: "QuEra Computing — AI automation of a quantum subsystem",
    contribution: "Laser recovery experiment",
    url: "https://www.quera.com/press-releases/quera-computing-uses-ai-to-automate-a-critical-quantum-computer-subsystem-enabling-the-acceleration-of-commercial-grade-quantum-computing-deployments-from-quera",
  },
  {
    label: "Siemens — Industrial AI Orchestration Layer",
    contribution: "Existing industrial AI architecture",
    url: "https://www.siemens.com/en-gb/content/architecture-hub/industrial-ai-orchestration-layer/",
  },
  {
    label: "Rockwell Automation — FactoryTalk Conductor",
    contribution: "Competitive landscape",
    url: "https://www.rockwellautomation.com/en-us/company/news/press-releases/Rockwell-Automation-Introduces-FactoryTalk-Conductor-an-AI-Native-Orchestration-Platform-for-Industrial-Automation.html",
  },
  {
    label: "Anthropic — Donating MCP to the AAIF",
    contribution: "Standardization precedent",
    url: "https://www.anthropic.com/news/donating-the-model-context-protocol-and-establishing-of-the-agentic-ai-foundation",
  },
  {
    label: "Linux Foundation — Formation of the Agentic AI Foundation",
    contribution: "Neutral governance",
    url: "https://www.linuxfoundation.org/press/linux-foundation-announces-the-formation-of-the-agentic-ai-foundation",
  },
  {
    label: "Stanford HAI — 2025 AI Index Report",
    contribution: "Historical inference pricing",
    url: "https://hai.stanford.edu/ai-index/2025-ai-index-report/research-and-development",
  },
  {
    label: "NIST — Guide to Operational Technology Security",
    contribution: "Industrial cybersecurity",
    url: "https://csrc.nist.gov/pubs/sp/800/82/r3/final",
  },
  {
    label: "Anthropic — Claude for Manufacturing: Put Your Plant's Know-How to Work",
    italicTitle: "Claude for Manufacturing: Put Your Plant's Know-How to Work",
    contribution: "Manufacturing presentation and Northfield Assembly demonstration",
    url: "https://claude.com/resources/webinars/claude-for-manufacturing-put-your-plants-know-how-to-work",
  },
];

const summary = "How a common interface between AI and industrial equipment could change the economics of manufacturing and unlock a new generation of intelligent factories.";

export const modelHardwareStandardDeepDive: CaseStudyArticle = {
  slug: "anthropic-model-hardware-standard",
  taxonomy: {
    primaryIndustry: "manufacturing",
    relevantIndustries: [],
    technologies: ["robot-software", "industrial-robotics"],
    applications: ["inspection", "assembly"],
  },
  title: "Anthropic's Model Hardware Standard: Connecting AI to the Factory Floor",
  seoTitle: "Model Hardware Standard: What It Means for Factories",
  summary,
  seoDescription: "How Anthropic’s Model Hardware Standard connects AI to factory equipment",
  publishedLabel: "Deep Dive · Published December 8, 2026",
  publishedDate: "2026-12-08",
  publishedAt: "2026-12-08T10:14:59-05:00",
  typeLabel: "Deep Dive",
  industry: "Manufacturing",
  image: "/article-images/anthropic-model-hardware-standard-white.webp",
  imageAlt: "Editorial illustration of a silver robot reaching toward an AI silhouette formed from equations and code, their fingertips meeting in a blue point of light.",
  imageFit: "contain",
  author: { name: "Rodolfo Garcia Calderoni, CFA", href: "/about" },
  sections: [],
  sources: mhsSources.map(({ label }) => label),
  sourceLinks: mhsSources,
  sourceLinksPlacement: "bottom",
};
