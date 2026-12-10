export type VirtualEventSession = {
  startUtc: string;
  endUtc: string | null;
};

export type VirtualEvent = VirtualEventSession & {
  id: string;
  officialTitle: string;
  displayTitle: string;
  organizer: string;
  organizerWebsite: string;
  category: string;
  format: string;
  originalStart: string;
  sourceTimezone: string;
  additionalSessions?: VirtualEventSession[];
  priority?: boolean;
  url: string;
  sourceUrl: string;
  summary: string;
  cost: "free" | "paid" | "unknown";
  price: string | null;
  score: number;
  rationale: string[];
  status: "candidate" | "approved" | "rejected" | "published" | "expired" | "canceled";
  firstDiscoveredAt: string;
  lastVerifiedAt: string | null;
  publishedAt: string | null;
  duplicateKey: string;
  aliases: string[];
  evidence: { title: string; schedule: string; attendance: string; description: string; cost: string | null };
  verification: { official: boolean; online: boolean; schedule: boolean; registration: boolean; live: boolean; checkedAt: string; error: string | null };
  approvedFingerprint: string | null;
  reviewedBy: string | null;
  reviewedAt: string | null;
  overrideReason: string | null;
  reviewNotifiedFingerprint: string | null;
  changes: string[];
  manualVerification?: {
    reviewer: string; reviewedAt: string; validUntil: string; fingerprint: string; note: string; sourceUrls: string[];
  } | null;
};

export const DAY = 86_400_000;
export const SCORE_MAX = { relevance: 35, credibility: 25, education: 20, quality: 10, accessibility: 10 };

export function canonicalUrl(raw: string): string {
  const url = new URL(raw);
  url.hash = "";
  for (const key of [...url.searchParams.keys()]) {
    if (/^(utm_|fbclid|gclid|mc_)/i.test(key)) url.searchParams.delete(key);
  }
  url.searchParams.sort();
  url.hostname = url.hostname.replace(/^www\./, "");
  if (/^(?:uk|nl|se|la|de|es|fr|it|ch|au|in|jp|kr|ca)\.mathworks\.com$/.test(url.hostname)) url.hostname = "mathworks.com";
  url.pathname = url.pathname.replace(/\/$/, "") || "/";
  return url.toString();
}

export function duplicateKey(organizer: string, title: string, startUtc: string): string {
  const clean = (value: string) => value.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  // Same title on a different day can be a distinct session. URL aliases handle reschedules.
  return `${clean(organizer)}|${clean(title)}|${startUtc.slice(0, 10)}`;
}

export function fingerprint(event: VirtualEvent): string {
  const details: unknown[] = [event.officialTitle, event.displayTitle, event.organizer, event.organizerWebsite,
    event.category, event.format, event.originalStart, event.sourceTimezone, event.startUtc, event.endUtc,
    canonicalUrl(event.url), canonicalUrl(event.sourceUrl), event.summary, event.cost, event.price];
  if (event.additionalSessions?.length) details.push(event.additionalSessions);
  return JSON.stringify(details);
}

export function verified(event: VirtualEvent, now = new Date()): boolean {
  const v = event.verification;
  const automatic = Boolean(v && v.official && v.online && v.schedule && v.registration && v.live && !v.error
    && event.lastVerifiedAt && Date.parse(event.lastVerifiedAt) <= now.getTime()
    && now.getTime() - Date.parse(event.lastVerifiedAt) < 36 * 60 * 60 * 1000);
  return Boolean((automatic || manuallyVerified(event, now))
    && event.sourceTimezone && /(?:Z|[+-]\d{2}:\d{2})$/.test(event.originalStart)
    && Date.parse(event.originalStart) === Date.parse(event.startUtc)
    && Number.isFinite(Date.parse(event.startUtc))
    && (!event.endUtc || Date.parse(event.endUtc) > Date.parse(event.startUtc)));
}

export function manuallyVerified(event: VirtualEvent, now = new Date()): boolean {
  const review = event.manualVerification;
  const error = event.verification?.error;
  const extractionLimit = !error || /^HTTP (403|429): https:\/\//.test(error)
    || ["Source access restricted", "Organizer requires browser rendering", "Schedule requires manual source verification", "Online attendance requires manual source verification"].includes(error);
  return Boolean(review && review.reviewer.trim() && review.note.trim() && extractionLimit
    && !["canceled", "expired", "rejected"].includes(event.status)
    && review.fingerprint === fingerprint(event)
    && Date.parse(review.reviewedAt) <= now.getTime() && Date.parse(review.validUntil) > now.getTime()
    && Date.parse(review.validUntil) <= Date.parse(event.startUtc)
    && Date.parse(review.validUntil) <= Date.parse(review.reviewedAt) + 30 * DAY
    && review.sourceUrls.some(url => canonicalUrl(url) === canonicalUrl(event.sourceUrl)));
}

export function verifyManually(event: VirtualEvent, reviewer: string, note: string, sourceUrls: string[], now = new Date()) {
  if (!reviewer.trim() || !note.trim()) throw new Error("Manual verification requires a named reviewer and an evidence note.");
  if (!sourceUrls.some(url => canonicalUrl(url) === canonicalUrl(event.sourceUrl))) throw new Error("Manual verification must cite the official source.");
  const validUntil = Math.min(Date.parse(event.startUtc), now.getTime() + 30 * DAY);
  if (!Number.isFinite(validUntil) || validUntil <= now.getTime()) throw new Error("Manual verification requires a future start time.");
  event.manualVerification = { reviewer: reviewer.trim(), reviewedAt: now.toISOString(), validUntil: new Date(validUntil).toISOString(),
    fingerprint: fingerprint(event), note: note.trim(), sourceUrls: [...new Set(sourceUrls)] };
  return event;
}

export function upcomingSessions(
  event: VirtualEventSession & { additionalSessions?: VirtualEventSession[] },
  now: Date,
): VirtualEventSession[] {
  return [{ startUtc: event.startUtc, endUtc: event.endUtc }, ...(event.additionalSessions ?? [])]
    .filter(session => Date.parse(session.startUtc) > now.getTime());
}

function hasPublishableDetails(event: VirtualEvent): boolean {
  const sessions = [event, ...(event.additionalSessions ?? [])];
  const validSessions = sessions.every((session, index) => {
    const start = Date.parse(session.startUtc);
    return Number.isFinite(start)
      && (!session.endUtc || Date.parse(session.endUtc) > start)
      && (index === 0 || start > Date.parse(sessions[index - 1].startUtc));
  });
  const words = event.summary.trim().split(/\s+/).length;
  return validSessions
    && Boolean(event.sourceTimezone && /(?:Z|[+-]\d{2}:\d{2})$/.test(event.originalStart)
      && Date.parse(event.originalStart) === Date.parse(event.startUtc))
    && Boolean(event.organizer && event.officialTitle && event.displayTitle && event.category && event.format)
    && /^https:\/\//.test(event.url) && /^https:\/\//.test(event.sourceUrl)
    && words >= 12 && words <= 24 && (event.cost !== "paid" || Boolean(event.price))
    && (event.score >= 65 || Boolean(event.overrideReason));
}

export function eligible(event: VirtualEvent, now = new Date()): boolean {
  return verified(event, now) && hasPublishableDetails(event) && Date.parse(event.startUtc) > now.getTime();
}

export function upcomingVirtualEvents(records: VirtualEvent[], now = new Date()): VirtualEvent[] {
  const seen = new Set<string>();
  const upcoming: { event: VirtualEvent; startUtc: string }[] = [];
  for (const event of records) {
    const next = upcomingSessions(event, now)[0];
    // Verification is an admission check. Approved listings remain eligible
    // while they still have a session that readers can attend.
    const allowed = next && ["approved", "published"].includes(event.status)
      && Boolean(event.reviewedBy?.trim()) && Date.parse(event.reviewedAt ?? "") <= now.getTime()
      && hasPublishableDetails(event)
      && event.approvedFingerprint === fingerprint(event)
      && !seen.has(event.duplicateKey);
    if (allowed) {
      seen.add(event.duplicateKey);
      upcoming.push({ event, startUtc: next.startUtc });
    }
  }
  return upcoming.sort((a, b) => Date.parse(a.startUtc) - Date.parse(b.startUtc)).map(({ event }) => event);
}

export function groupVirtualEvents<T extends { startUtc: string }>(events: T[], now = new Date()) {
  if (events.length < 4) return [{ label: null, events }];
  return [
    { label: "Next 7 Days", events: events.filter(e => Date.parse(e.startUtc) < now.getTime() + 7 * DAY) },
    { label: "Coming Up", events: events.filter(e => Date.parse(e.startUtc) >= now.getTime() + 7 * DAY) },
  ].filter(group => group.events.length);
}

export function approve(event: VirtualEvent, reviewer: string, now = new Date()) {
  if (!reviewer.trim()) throw new Error("A reviewer name is required.");
  if (!eligible(event, now)) throw new Error("Event does not pass mandatory verification and editorial checks.");
  if (["expired", "canceled"].includes(event.status)) throw new Error("An expired or canceled event cannot be approved.");
  event.status = "approved";
  event.reviewedBy = reviewer.trim();
  event.reviewedAt = now.toISOString();
  event.approvedFingerprint = fingerprint(event);
  return event;
}

export function reconcile(records: VirtualEvent[], incoming: VirtualEvent): VirtualEvent {
  const urls = new Set([incoming.sourceUrl, incoming.url, ...incoming.aliases].map(canonicalUrl));
  const existing = records.find(e => e.duplicateKey === incoming.duplicateKey
    || (e.officialTitle === incoming.officialTitle
      && [e.sourceUrl, e.url, ...e.aliases].some(url => urls.has(canonicalUrl(url)))));
  if (!existing) { records.push(incoming); return incoming; }
  const changed = fingerprint(existing) !== fingerprint(incoming);
  const rejectedFacts = (event: VirtualEvent) => JSON.stringify([event.officialTitle, event.organizer,
    event.startUtc, event.endUtc, event.cost, event.price, event.format, event.verification.online, event.verification.live]);
  const stillRejected = existing.status === "rejected" && rejectedFacts(existing) === rejectedFacts(incoming);
  const status = incoming.status === "canceled" ? "canceled" : stillRejected ? "rejected"
    : changed ? incoming.status === "rejected" ? "rejected" : "candidate" : existing.status;
  const merged = { ...incoming, id: existing.id, firstDiscoveredAt: existing.firstDiscoveredAt,
    aliases: [...new Set([...existing.aliases, existing.url, existing.sourceUrl, ...incoming.aliases])],
    status, approvedFingerprint: changed ? null : existing.approvedFingerprint,
    reviewedBy: existing.reviewedBy, reviewedAt: existing.reviewedAt, publishedAt: existing.publishedAt,
    overrideReason: existing.overrideReason,
    reviewNotifiedFingerprint: existing.reviewNotifiedFingerprint,
    manualVerification: changed ? null : existing.manualVerification,
    changes: changed ? [...existing.changes, `Material change detected ${incoming.verification.checkedAt}`] : existing.changes };
  Object.assign(existing, merged);
  return existing;
}

export function expireEvents(records: VirtualEvent[], now = new Date()) {
  for (const event of records) {
    // Without an authoritative end, the final session expires at its start.
    const lastSession = event.additionalSessions?.at(-1) ?? event;
    if (!["canceled", "rejected"].includes(event.status)
      && Date.parse(lastSession.endUtc ?? lastSession.startUtc) <= now.getTime()) event.status = "expired";
  }
  return records;
}
