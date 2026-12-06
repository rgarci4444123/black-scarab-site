import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import nodemailer from "nodemailer";
import { contactEmail, pilotTitle, type PilotItem } from "./validation";

type Attachment = { filename: string; content: string; content_type: string };
type ReviewEmail = {
  to: string;
  subject: string;
  text: string;
  reply_to?: string;
  attachments?: Attachment[];
};

function entry(label: string, value: string | string[] | undefined) {
  const content = Array.isArray(value) ? value.join(", ") : value;
  return content ? `${label}: ${content}` : "";
}

function profileDetails(profile: Extract<PilotItem, { kind: "Talent" }>["profile"]) {
  return [
    entry("Headline", profile.headline), entry("Location", profile.location), entry("Work mode", profile.workMode),
    entry("Primary specialty", profile.specialty), entry("Secondary specialty", profile.secondarySpecialty),
    entry("Availability", profile.availability), entry("Skills", profile.skills),
    entry("Portfolio", profile.portfolio), entry("About", profile.summary),
  ].filter(Boolean).join("\n");
}

export function makeReviewEmail(item: PilotItem, email: string, id: string, to: string): ReviewEmail {
  const title = pilotTitle(item);
  const heading = title.replace(/\s+/g, " ");
  if (item.kind === "Talent") {
    const attachments: Attachment[] = [];
    if (item.photo) attachments.push({ filename: "profile-photo.webp", content: item.photo.split(",")[1], content_type: "image/webp" });
    if (item.resume) {
      attachments.push({ filename: "resume.pdf", content: item.resume, content_type: "application/pdf" });
    }
    return {
      to,
      subject: `Talent submission | ${heading}`,
      reply_to: email,
      text: [
        `${title}\nSubmission ID: ${id}\nContact email: ${email}`,
        profileDetails(item.profile),
        item.feedback ? `Intake feedback: ${item.feedback}` : "",
        item.resume
          ? `Resume: ${item.publishResume ? "Publish with the approved profile." : "Confirm permission before publishing."}`
          : "",
        attachments.length ? `Attachments: ${attachments.map(({ filename }) => filename).join(", ")}` : "",
        "To review in Codex, paste this email into the Black Scarab project and ask for a draft profile. Include the photo and any resume the applicant agreed to publish.",
      ].filter(Boolean).join("\n\n"),
      attachments: attachments.length ? attachments : undefined,
    };
  }

  return {
    to,
    subject: `Introduction request | ${heading}`,
    reply_to: email,
    text: [
      `${title}\nListing ID: ${item.target}\nRequest ID: ${id}\nFrom: ${item.name}\nEmail entered: ${email}`,
      item.message,
      "Review the request and make the introduction if it’s a fit.",
    ].join("\n\n"),
  };
}

export async function deliverReviewEmail(item: PilotItem, email: string, id: string) {
  const local = process.env.NODE_ENV === "development";
  const recipient = process.env.PILOT_REVIEW_EMAIL?.trim() || (local ? "staff@example.com" : "info@blackscarab.ai");
  const to = contactEmail(recipient);
  const message = makeReviewEmail(item, email, id, to);
  if (local) {
    const directory = path.join(process.cwd(), ".black-scarab-pilot", "outbox");
    await mkdir(directory, { recursive: true, mode: 0o700 });
    try {
      await writeFile(path.join(directory, `${id}.json`), JSON.stringify(message, null, 2), { flag: "wx", mode: 0o600 });
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "EEXIST") throw error;
    }
    return;
  }

  const password = process.env.PORKBUN_SMTP_PASSWORD;
  if (!password) throw new Error("Directory form email delivery is not configured.");

  const from = contactEmail(process.env.PORKBUN_SMTP_EMAIL?.trim() || "rodolfo@blackscarab.ai");
  const transporter = nodemailer.createTransport({
    host: "smtp.porkbun.com",
    port: 587,
    secure: false,
    requireTLS: true,
    auth: { user: from, pass: password },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 8_000,
    disableFileAccess: true,
    disableUrlAccess: true,
  });
  const result = await transporter.sendMail({
    from: `Black Scarab <${from}>`,
    to,
    subject: message.subject,
    text: message.text,
    replyTo: message.reply_to,
    messageId: `<directory-${id}@blackscarab.ai>`,
    attachments: message.attachments?.map(({ filename, content, content_type }) => ({
      filename, content: Buffer.from(content, "base64"), contentType: content_type,
    })),
  });
  if (!result.accepted.length) throw new Error("The mail server did not accept the directory alert.");
}
