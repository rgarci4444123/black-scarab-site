"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { sendPilotForm } from "@/lib/directory-pilot/submit-client";
import styles from "@/app/talent/talent.module.css";

export default function RequestForm({ target }: { target: string }) {
  const submissionId = useRef<string | null>(null);
  const [receipt, setReceipt] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const fields = new FormData(event.currentTarget);
    const id = submissionId.current ??= crypto.randomUUID();
    setError("");
    setBusy(true);
    try {
      await sendPilotForm("/api/pilot/submit", {
        id, target, kind: "Introduction",
        name: fields.get("name"), email: fields.get("email"), message: fields.get("message"),
      });
      setReceipt(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Couldn’t submit this request. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (receipt) return (
    <div className={styles.joinForm} role="status">
      <h2>Request received</h2>
      <p>Black Scarab will review your request.</p>
      <Link href="/talent" className={styles.backLink}>Back to Talent</Link>
    </div>
  );

  return (
    <form className={styles.joinForm} onSubmit={submit}>
      <div className={styles.joinFields}>
        <label className={styles.field}>Your name<input name="name" autoComplete="name" maxLength={120} required /></label>
        <label className={styles.field}>Your email
          <input name="email" autoComplete="email" type="email" maxLength={254} required />
        </label>
      </div>
      <label className={styles.field}>Tell us about your project
        <textarea name="message" maxLength={2000} rows={4} required />
      </label>
      {error && <p role="alert" className={styles.error}>{error}</p>}
      <div className={styles.joinActions}>
        <button type="submit" className={styles.primary} disabled={busy}>{busy ? "Submitting…" : "Send request"}</button>
      </div>
    </form>
  );
}
