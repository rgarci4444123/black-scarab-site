import { availabilityOptions, specialties, skillsForSpecialties, workModes, type TalentProfile } from "@/app/talent/talent-data";
import { photoDataLimit } from "./attachments";

export type PilotItem =
  | { kind: "Talent"; profile: TalentProfile; photo?: string; resume?: string; publishResume?: boolean; feedback?: string }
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
  if (!Array.isArray(value) || value.length > max) throw new PilotInputError("Check the selected skills.");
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

function portfolioUrl(value: unknown) {
  const input = field(value, "website address", 500, false);
  if (!input) return undefined;

  try {
    const url = new URL(input);
    if ((url.protocol === "http:" || url.protocol === "https:") && !url.username && !url.password) {
      return url.href;
    }
  } catch {
    // Invalid URLs use the same error as unsupported protocols.
  }
  throw new PilotInputError("Enter a website address beginning with https:// or http://.");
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
      portfolio: portfolioUrl(profile.portfolio),
    },
  };
}

export function photoData(value: unknown, label: string) {
  const data = field(value, label, photoDataLimit, false);
  if (data && !/^data:image\/webp;base64,[A-Za-z0-9+/]+={0,2}$/.test(data)) {
    throw new PilotInputError(`Choose a supported ${label}.`);
  }
  return data || undefined;
}

export function pilotTitle(item: PilotItem) {
  return item.kind === "Talent" ? item.profile.name : item.title;
}
