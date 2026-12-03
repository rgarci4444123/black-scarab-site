"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { sendPilotForm } from "@/lib/directory-pilot/submit-client";
import type { ShopPreview } from "../shop-intake";
import styles from "./shop-feature.module.css";

export default function ShopReviewSubmission({ preview }: { preview: ShopPreview }) {
  const submissionId = useRef<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setBusy(true);
    setError("");
    const email = new FormData(event.currentTarget).get("email");
    const id = submissionId.current ??= crypto.randomUUID();
    try {
      await sendPilotForm("/api/pilot/submit", { id, kind: "Shop", preview, email });
      setSubmitted(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Couldn’t submit the listing. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (submitted) return (
    <div className={styles.submissionReceipt} role="status">
      <h2>Submission received</h2>
      <p>Black Scarab will review your shop details and contact you if we need anything else.</p>
      <p><Link className={styles.textLink} href="/sourcing#listing-requests">Request an update or removal</Link> from the email you submitted with.</p>
    </div>
  );
  return (
    <form className={styles.reviewSubmission} onSubmit={submit}>
      <label className={styles.field}>Contact email
        <input type="email" name="email" autoComplete="email" required maxLength={254} />
      </label>
      <button type="submit" className={styles.primary} disabled={busy}>{busy ? "Submitting…" : "Submit for review"}</button>
      {error && <p className={styles.error} role="alert">{error}</p>}
    </form>
  );
}
