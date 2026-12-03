import { availabilityOptions, specialties, skillsForSpecialties, workModes, type TalentProfile } from "@/app/talent/talent-data";
import { photoDataLimit } from "./attachments";
import companies from "@/app/precision-manufacturing/companies.json";
import {
  leadTimeOptions, quoteMethods, shopChecklists, stateNames, storyGroups, websiteUrl,
  type Company, type ShopPreview, type StoryAnswer,
} from "@/app/precision-manufacturing/shop-intake";

export type PilotItem =
  | { kind: "Talent"; profile: TalentProfile; photo?: string; resume?: string; publishResume?: boolean; feedback?: string }
  | { kind: "Shop"; preview: ShopPreview }
  | { kind: "Introduction"; name: string; message: string; target: string; title: string };

export class PilotInputError extends Error {}

export function object(value: unknown): Record<string, unknown> {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new PilotInputError("Check the submitted fields and try again.");
  }
  return value as Record<string, unknown>;
}

export function field(value: unknown, label: string, max: number, required = true) {
  const result = typeof value === "string" ? value.trim() : "";
  if ((required && !result) || result.length > max) throw new PilotInputError(`Check the ${label}.`);
  return result;
}

export function contactEmail(value: unknown) {
  const email = field(value, "contact email", 254).toLowerCase();
  if (!/^[^<>(),:;"\[\]\\\s@]+@[^<>(),:;"\[\]\\\s@]+\.[^<>(),:;"\[\]\\\s@]+$/.test(email)) {
    throw new PilotInputError("Enter a valid email address.");
  }
  return email;
}

export function pilotId(value: unknown): value is string {
  return typeof value === "string" && /^[a-f0-9]{8}-(?:[a-f0-9]{4}-){3}[a-f0-9]{12}$/.test(value);
}

function array(value: unknown, max: number) {
  if (!Array.isArray(value) || value.length > max) throw new PilotInputError("Check the checklist and interview fields.");
  return value as unknown[];
}

function selections(value: unknown, options: readonly string[]) {
  const selected = new Set(array(value, options.length));
  if ([...selected].some((item) => typeof item !== "string" || !options.includes(item))) {
    throw new PilotInputError("Choose from the available checklist options.");
  }
  return options.filter((item) => selected.has(item));
}

function oneOf<T extends string>(value: unknown, options: readonly T[], label: string) {
  const match = options.find((option) => option === value);
  if (!match) throw new PilotInputError(`Choose a ${label}.`);
  return match;
}

function webAddress(value: unknown, required = false) {
  const input = field(value, "website address", 500, required);
  const url = websiteUrl(input);
  if (input && !url) throw new PilotInputError("Enter a website address beginning with https:// or http://.");
  return url;
}

export function talentItem(value: unknown, id: string): Extract<PilotItem, { kind: "Talent" }> {
  const profile = object(value);
  const specialty = oneOf(profile.specialty, specialties, "specialty");
  const secondarySpecialty = profile.secondarySpecialty === undefined
    ? undefined
    : oneOf(profile.secondarySpecialty, specialties, "secondary specialty");
  if (secondarySpecialty === specialty) throw new PilotInputError("Choose a different secondary specialty.");
  const skills = selections(profile.skills, skillsForSpecialties(specialty, secondarySpecialty));
  if (!skills.length) throw new PilotInputError("Choose at least one skill.");
  return {
    kind: "Talent",
    profile: {
      id, skills, specialty, secondarySpecialty,
      name: field(profile.name, "name", 90),
      headline: field(profile.headline, "headline", 100),
      location: field(profile.location, "location", 100),
      workMode: oneOf(profile.workMode, workModes, "work mode"),
      availability: oneOf(profile.availability, availabilityOptions, "availability"),
      summary: field(profile.summary, "profile summary", 600),
      portfolio: webAddress(profile.portfolio) || undefined,
    },
  };
}

const shopOptions = Object.fromEntries(shopChecklists(companies).map(({ field, options }) => [field, options]));
const storyQuestions = new Map<string, string>(storyGroups.flatMap<readonly [string, string]>(({ questions }) => questions));

export function interviewAnswers(value: unknown): StoryAnswer[] {
  const ids = new Set<string>();
  return array(value, 40).map((entry) => {
    const answer = object(entry);
    const id = field(answer.id, "question identifier", 80);
    const question = storyQuestions.get(id) || (id.startsWith("custom-") && field(answer.question, "question", 200));
    if (!question || ids.has(id)) throw new PilotInputError("Check the interview questions.");
    ids.add(id);
    return { id, question, answer: field(answer.answer, "interview answer", 1200) };
  });
}

const specifications = [
  "Minimum order", "Lead time", "Published tolerance", "Part size",
  "Accepted file formats", "Design feedback", "Year founded", "Company type",
];

export function photoData(value: unknown, label: string) {
  const data = field(value, label, photoDataLimit, false);
  if (data && !/^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(data)) {
    throw new PilotInputError(`Choose a supported ${label}.`);
  }
  return data || undefined;
}

export function shopItem(value: unknown, id: string): Extract<PilotItem, { kind: "Shop" }> {
  const preview = object(value);
  const company = object(preview.company);
  const name = field(company.name, "shop name", 120);
  const website = webAddress(company.website, true);
  const quoteMethod = oneOf(company.quoteMethod, quoteMethods, "quote method");
  const locations = array(company.locations, 12).map((value) => {
    const location = object(value);
    return { city: field(location.city, "city", 100), state: oneOf(location.state, Object.keys(stateNames), "state") };
  });
  const processes = selections(company.processes, shopOptions.processes);
  if (!locations.length || !processes.length) throw new PilotInputError("Enter a shop location and choose at least one process.");
  const spec = object(company.specifications);
  const leadTimeBucket = company.leadTimeBucket ? oneOf(company.leadTimeBucket, leadTimeOptions, "lead time") : undefined;
  const photo = company.image ? photoData(object(company.image).upload, "shop photo") : undefined;
  const listing: Company = {
    name, slug: id, website, source: website, locations, processes,
    description: field(company.description, "shop description", 800),
    materials: selections(company.materials, shopOptions.materials),
    certifications: selections(company.certifications, shopOptions.certifications),
    industries: selections(company.industries, shopOptions.industries),
    partTypes: selections(company.partTypes ?? [], shopOptions.partTypes),
    orderSizes: selections(company.orderSizes, shopOptions.jobSizes.filter((size) => size !== "Prototypes")),
    prototypeFriendly: company.prototypeFriendly === true,
    instantQuote: quoteMethod === quoteMethods[1],
    specifications: Object.fromEntries(specifications.flatMap((key) => {
      const value = field(spec[key], key, 500, false);
      return value ? [[key, value]] : [];
    })),
    quoteMethod, leadTimeBucket,
    orderingSource: webAddress(company.orderingSource) || undefined,
    certificationNote: field(company.certificationNote, "certification note", 500, false) || undefined,
    image: photo ? { alt: `Shop photo submitted by ${name}`, upload: photo } : undefined,
  };
  return { kind: "Shop", preview: {
    company: listing,
    founder: field(preview.founder, "interviewee name", 120, false),
    answers: interviewAnswers(preview.answers),
  } };
}

export function pilotTitle(item: PilotItem) {
  if (item.kind === "Talent") return item.profile.name;
  if (item.kind === "Shop") return item.preview.company.name;
  return item.title;
}
