import sharp from "sharp";
import { resumeSizeLimit } from "./attachments";
import { deliverReviewEmail } from "./email";
import { findApprovedTalent } from "./listings";
import { contactEmail, field, object, photoData, pilotId, PilotInputError, shopItem, talentItem, type PilotItem } from "./validation";

async function normalizePhoto(photo: string | undefined, errorLabel: string) {
  if (!photo) return undefined;
  try {
    const pixels = await sharp(Buffer.from(photo.split(",")[1], "base64"), { limitInputPixels: 2_000_000 })
      .resize({ width: 1400, height: 1400, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82 }).toBuffer();
    return `data:image/webp;base64,${pixels.toString("base64")}`;
  } catch {
    throw new PilotInputError(`Choose a valid ${errorLabel}.`);
  }
}

function resumeData(value: unknown) {
  if (value === undefined) return undefined;
  const prefix = "data:application/pdf;base64,";
  const message = "Choose a PDF resume up to 2 MB.";
  if (typeof value !== "string" || value.length > prefix.length + Math.ceil(resumeSizeLimit / 3) * 4 ||
      !value.startsWith(prefix)) throw new PilotInputError(message);
  const content = value.slice(prefix.length);
  if (!/^[A-Za-z0-9+/]+={0,2}$/.test(content)) throw new PilotInputError(message);
  const pdf = Buffer.from(content, "base64");
  if (pdf.length > resumeSizeLimit || pdf.subarray(0, 5).toString("ascii") !== "%PDF-") throw new PilotInputError(message);
  return content;
}

export async function submitPilot(raw: unknown) {
  const input = object(raw);
  const id = input.id;
  if (!pilotId(id)) throw new PilotInputError("Reload the form and try again.");
  const email = contactEmail(input.email);
  let item: PilotItem;
  if (input.kind === "Talent") {
    item = talentItem(input.profile, id);
    item.resume = resumeData(input.resume);
    item.publishResume = Boolean(item.resume && input.publishResume === true);
    item.feedback = field(input.feedback, "intake feedback", 600, false) || undefined;
    item.photo = await normalizePhoto(photoData(input.photo, "profile photo"), "profile photo");
  } else if (input.kind === "Shop") {
    item = shopItem(input.preview, id);
    const image = item.preview.company.image;
    if (image) image.upload = await normalizePhoto(image.upload, "shop photo");
  } else if (input.kind === "Introduction" && pilotId(input.target)) {
    const profile = findApprovedTalent(input.target);
    if (!profile) throw new PilotInputError("This profile is no longer available for introductions.");
    item = {
      kind: "Introduction", target: profile.id, title: profile.name, name: field(input.name, "name", 120),
      message: field(input.message, "project details", 2000),
    };
  } else {
    throw new PilotInputError("Choose a valid submission.");
  }
  await deliverReviewEmail(item, email, id);
}
