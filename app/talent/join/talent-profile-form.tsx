"use client";

import Link from "next/link";
import { useRef, useState, type FormEvent } from "react";
import { availabilityOptions, specialties, skillsForSpecialties, workModes, type Specialty, type TalentProfile } from "../talent-data";
import { preparePhoto, prepareResume } from "@/lib/directory-pilot/attachments";
import { sendPilotForm } from "@/lib/directory-pilot/submit-client";
import styles from "../talent.module.css";

export default function TalentProfileForm() {
  const submissionId = useRef<string | null>(null);
  const [specialty, setSpecialty] = useState<Specialty | "">("");
  const [secondarySpecialty, setSecondarySpecialty] = useState<Specialty>();
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const [submitted, setSubmitted] = useState(false);
  const availableSkills = specialty ? skillsForSpecialties(specialty, secondarySpecialty) : [];

  function changeSpecialty(value: string) {
    const primary = specialties.find((option) => option === value);
    setSpecialty(primary ?? "");
    if (!primary || primary === secondarySpecialty) setSecondarySpecialty(undefined);
  }

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (saving) return;
    setError("");
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const name = read("name");
    const headline = read("headline");
    const location = read("location");
    const summary = read("summary");
    const workMode = workModes.find((mode) => mode === read("workMode"));
    const availability = availabilityOptions.find((option) => option === read("availability"));

    if (!name || !headline || !location || !specialty || !summary || !workMode || !availability) {
      setError("Complete the profile details to continue.");
      return;
    }

    const checkedSkills = new Set(data.getAll("skill"));
    const skills = availableSkills.filter((skill) => checkedSkills.has(skill));
    if (skills.length === 0) {
      setError("Select at least one skill so buyers can find your profile.");
      return;
    }

    let portfolio: string | undefined;
    if (read("portfolio")) {
      try {
        const url = new URL(read("portfolio"));
        if (!['http:', 'https:'].includes(url.protocol) || url.username || url.password) throw new Error();
        portfolio = url.href;
      } catch {
        setError("Enter a portfolio address that starts with https:// or http://.");
        return;
      }
    }

    const id = submissionId.current ??= crypto.randomUUID();
    const profile: TalentProfile = {
      id, name, headline, location, workMode,
      specialty, secondarySpecialty, availability, skills, summary, portfolio,
    };
    setSaving(true);
    try {
      const photoFile = data.get("photo");
      const resumeFile = data.get("resume");
      const [photo, resume] = await Promise.all([
        photoFile instanceof File && photoFile.name ? preparePhoto(photoFile) : undefined,
        resumeFile instanceof File && resumeFile.name ? prepareResume(resumeFile) : undefined,
      ]);
      await sendPilotForm("/api/pilot/submit", {
        id, kind: "Talent", email: read("email"), profile, photo, resume, publishResume: Boolean(resume), feedback: read("feedback"),
      });
      setSubmitted(true);
    } catch (error) {
      setError(error instanceof Error ? error.message : "Couldn’t submit the profile. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  if (submitted) return (
    <div className={styles.joinForm} role="status">
      <h2>Profile submitted</h2>
      <p>Black Scarab will review your profile before it appears in the network.</p>
      <p><Link className={styles.backLink} href="/talent#listing-requests">Request an update or removal</Link> from the email you submitted with.</p>
    </div>
  );
  return (
    <form className={styles.joinForm} onSubmit={submit}>
      <div className={styles.joinFields}>
        <label className={styles.field}>Name<input name="name" autoComplete="name" required maxLength={90} /></label>
        <label className={styles.field}>Contact email<input type="email" name="email" autoComplete="email" required maxLength={254} /></label>
        <label className={styles.field}>Professional headline<input name="headline" placeholder="Robotics controls engineer" required maxLength={100} /></label>
        <label className={styles.field}>City or region<input name="location" required maxLength={100} /></label>
        <label className={styles.field}>Work mode
          <select name="workMode" defaultValue="" required>
            <option value="">Select one</option>
            {workModes.map((mode) => <option key={mode}>{mode}</option>)}
          </select>
        </label>
        <label className={styles.field}>Primary specialty
          <select value={specialty} required onChange={(event) => changeSpecialty(event.target.value)}>
            <option value="">Select one</option>
            {specialties.map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className={styles.field}>Secondary specialty (optional)
          <select value={secondarySpecialty ?? ""} disabled={!specialty}
            onChange={(event) => setSecondarySpecialty(specialties.find((item) => item === event.target.value))}>
            <option value="">None</option>
            {specialties.filter((item) => item !== specialty).map((item) => <option key={item}>{item}</option>)}
          </select>
        </label>
        <label className={styles.field}>Availability
          <select name="availability" defaultValue="" required>
            <option value="">Select one</option>
            {availabilityOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      {specialty && (
        <fieldset className={styles.skillChecklist}>
          <legend>Skills</legend>
          {availableSkills.map((skill) => (
            <label key={skill}><input type="checkbox" name="skill" value={skill} />{skill}</label>
          ))}
        </fieldset>
      )}
      <label className={styles.field}>About your work
        <textarea name="summary" required rows={4} maxLength={600} placeholder="Describe the work you do and the projects you can help with." />
      </label>
      <label className={styles.field}>Portfolio URL (optional)<input type="url" name="portfolio" maxLength={500} /></label>
      <div className={styles.joinFields}>
        <label className={styles.field}>Profile photo (recommended)
          <input type="file" name="photo" accept="image/jpeg,image/png,image/webp" />
          <small>Optional · JPG, PNG, or WebP up to 10 MB</small>
        </label>
        <label className={styles.field}>Resume (optional)
          <input type="file" name="resume" accept="application/pdf,.pdf" />
          <small>PDF up to 2 MB. Appears on your public profile after approval.</small>
        </label>
      </div>
      <label className={styles.field}>Anything missing? (optional)
        <textarea name="feedback" rows={2} maxLength={600} placeholder="Tell us about a skill or specialty you didn’t see." />
      </label>
      {error && <p className={styles.error} role="alert">{error}</p>}
      <div className={styles.joinActions}>
        <button className={styles.primary} type="submit" disabled={saving}>{saving ? "Submitting…" : "Submit for review"}</button>
      </div>
    </form>
  );
}
