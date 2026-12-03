type Location = { city: string; state: string };

export type Company = {
  name: string;
  slug: string;
  locations: Location[];
  website: string;
  source: string;
  description: string;
  processes: string[];
  materials: string[];
  certifications: string[];
  industries: string[];
  orderSizes: string[];
  prototypeFriendly: boolean;
  instantQuote: boolean;
  specifications: Partial<Record<string, string>>;
  certificationNote?: string;
  partTypes?: string[];
  quoteMethod: string;
  leadTimeBucket?: string;
  orderingSource?: string;
  image?: { alt: string; file?: string; source?: string; upload?: string };
  preview?: boolean;
  sample?: boolean;
  storyHref?: string;
};

export const directoryPath = "/precision-manufacturing";
export const intakePath = `${directoryPath}/feature-your-shop`;
export const shopPreviewPath = (slug: string) => `${intakePath}/preview/${slug}`;

export const stateNames: Record<string, string> = {
  AL: "Alabama", AK: "Alaska", AZ: "Arizona", AR: "Arkansas", CA: "California",
  CO: "Colorado", CT: "Connecticut", DE: "Delaware", DC: "District of Columbia",
  FL: "Florida", GA: "Georgia", HI: "Hawaii", ID: "Idaho", IL: "Illinois", IN: "Indiana",
  IA: "Iowa", KS: "Kansas", KY: "Kentucky", LA: "Louisiana", ME: "Maine", MD: "Maryland",
  MA: "Massachusetts", MI: "Michigan", MN: "Minnesota", MS: "Mississippi", MO: "Missouri",
  MT: "Montana", NE: "Nebraska", NV: "Nevada", NH: "New Hampshire", NJ: "New Jersey",
  NM: "New Mexico", NY: "New York", NC: "North Carolina", ND: "North Dakota", OH: "Ohio",
  OK: "Oklahoma", OR: "Oregon", PA: "Pennsylvania", RI: "Rhode Island", SC: "South Carolina",
  SD: "South Dakota", TN: "Tennessee", TX: "Texas", UT: "Utah", VT: "Vermont", VA: "Virginia",
  WA: "Washington", WV: "West Virginia", WI: "Wisconsin", WY: "Wyoming",
};

export function distinct(values: string[]) {
  return [...new Set(values)].sort((a, b) => a.localeCompare(b));
}

export function shopChecklists(companies: Company[]) {
  return [
    { field: "processes", label: "Processes", options: distinct(companies.flatMap((shop) => shop.processes)) },
    { field: "materials", label: "Materials", options: distinct(companies.flatMap((shop) => shop.materials)) },
    { field: "certifications", label: "Certifications and registrations", options: distinct(companies.flatMap((shop) => shop.certifications)) },
    { field: "industries", label: "Industries", options: distinct([...companies.flatMap((shop) => shop.industries), "Robotics / Automation"]) },
    { field: "partTypes", label: "Part types", options: distinct(companies.flatMap((shop) => shop.partTypes ?? [])) },
    { field: "fileFormats", label: "Accepted file formats", options: ["STEP", "IGES", "DXF", "DWG", "SLDPRT", "STL for 3D printing", "PDF drawing"] },
    { field: "jobSizes", label: "Job sizes", options: ["Prototypes", "Low Volume", "High volume"] },
  ] as const;
}

export type ChecklistField = ReturnType<typeof shopChecklists>[number]["field"];
export type ChecklistValues = Record<ChecklistField, string[]>;

export const leadTimeOptions = ["1–3 days", "4–7 days", "8–14 days", "15–28 days", "29+ days"];
export const minimumOrderOptions = ["No minimum", "1+", "10+", "100+", "1,000+"];
export const toleranceOptions = ["±0.0001 in", "±0.0002 in", "±0.0005 in", "±0.001 in", "±0.005 in"];
export const quoteMethods = ["Request a quote through the company website.", "Upload a design file for an instant online quote."];
export const shopTypes = ["Independent shop", "Digital manufacturer", "Other manufacturer"];

export const storyGroups = [
  { title: "How the shop started", questions: [
    ["trade", "How did you get into machining or fabrication?"],
    ["start", "What made you decide to start or take over the shop?"],
    ["first-job", "What do you remember about your first paying job?"],
    ["specialty", "When did you realize the shop had found its specialty?"],
  ] },
  { title: "What the shop does best", questions: [
    ["favorite", "What kind of work would you happily take on every week?"],
    ["hard-job", "What job do customers come to you for after struggling to get it made elsewhere?"],
    ["fit", "Who is a great fit for your shop, and what are they usually trying to solve?"],
    ["project", "Which part or project best shows what your team can do?"],
  ] },
  { title: "Inside the shop", questions: [
    ["walkthrough", "Walk us through an interesting part, from the drawing to final inspection."],
    ["machine", "Which machine, tool, or process changed the kind of work you could take on?"],
    ["detail", "What’s a small detail your team pays attention to that makes a big difference in the finished part?"],
    ["rethink", "Tell us about a job that made you rethink how you work."],
  ] },
  { title: "What buyers should know", questions: [
    ["quote", "What should a buyer send you to get a useful first quote?"],
    ["design", "What’s a design change you often suggest that saves customers time or money?"],
    ["customer", "Tell us about a time you helped a customer solve a problem before cutting any material."],
    ["repeat", "What changes when a customer goes from one prototype to a repeat order?"],
  ] },
  { title: "The people and what’s next", questions: [
    ["skill", "What’s a skill someone on your team has spent years mastering?"],
    ["nearby", "What does working with nearby customers make possible for your shop?"],
    ["business", "What’s been the hardest part of building the business so far?"],
    ["next", "What capability are you building next, and what work will it let you take on?"],
  ] },
] as const;

export type StoryAnswer = { id: string; question: string; answer: string };
export type ShopPreview = { company: Company; founder: string; answers: StoryAnswer[] };

export function websiteUrl(value: string) {
  if (!value.trim()) return "";
  try {
    const url = new URL(value.trim());
    return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password ? url.href : "";
  } catch {
    return "";
  }
}

export function makeShopPreview(
  info: {
    name: string; city: string; state: string; website: string; quoteUrl: string;
    founded: string; shopType: string; leadTime: string; minimumOrder: string;
    tolerance: string; maxPartSize: string; quoteMethod: string; designHelp: boolean;
    certificationNote: string; tags: ChecklistValues; additionalLocations: Location[];
  },
  story: { founder: string; answers: StoryAnswer[]; photo: string },
): ShopPreview {
  const name = info.name.trim();
  const city = info.city.trim();
  const slug = `${name}-${city}-${info.state}`.normalize("NFKD").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 150);
  const { fileFormats, jobSizes, ...tags } = info.tags;
  const allLocations = [{ city, state: info.state }, ...info.additionalLocations.map((location) => ({ ...location, city: location.city.trim() }))];
  const locations = [...new Map(allLocations.map((location) => [`${location.city.toLowerCase()},${location.state}`, location])).values()];
  const description = `${new Intl.ListFormat("en", { type: "conjunction" }).format(tags.processes)} in ${city}, ${info.state}.`;
  const specifications = Object.fromEntries([
    ["Minimum order", info.minimumOrder], ["Lead time", info.leadTime],
    ["Published tolerance", info.tolerance], ["Part size", info.maxPartSize.trim()],
    ["Accepted file formats", fileFormats.join(", ")],
    ["Design feedback", info.designHelp ? "Design for manufacturability (DFM) review available." : ""],
    ["Year founded", info.founded], ["Company type", info.shopType],
  ].filter(([, value]) => value));

  return {
    company: {
      name, slug, locations,
      website: info.website, source: info.website, description, ...tags,
      prototypeFriendly: jobSizes.includes("Prototypes"),
      orderSizes: jobSizes.filter((size) => size !== "Prototypes"),
      instantQuote: info.quoteMethod === quoteMethods[1],
      quoteMethod: info.quoteMethod,
      orderingSource: info.quoteUrl || undefined,
      leadTimeBucket: info.leadTime || undefined,
      certificationNote: info.certificationNote.trim() || undefined,
      specifications,
      image: story.photo ? { alt: `Shop photo submitted by ${name}`, upload: story.photo } : undefined,
      preview: true,
    },
    founder: story.founder.trim(),
    answers: story.answers,
  };
}
