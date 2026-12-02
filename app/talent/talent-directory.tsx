"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { availabilityOptions, specialties, type TalentProfile } from "./talent-data";
import { toggleShortlist, useLocalTalent } from "./talent-store";
import styles from "./talent.module.css";

function Portrait({ profile }: { profile: TalentProfile }) {
  return (
    <div className={styles.portrait}>
      {profile.portrait ? (
        <Image src={profile.portrait} alt="" width={64} height={64} />
      ) : (
        <span aria-hidden="true">{profile.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join("")}</span>
      )}
    </div>
  );
}

function Availability({ value }: { value: TalentProfile["availability"] }) {
  return <p className={styles.availability} data-now={value === "Available now" || undefined}>{value}</p>;
}

function Skills({ skills }: { skills: string[] }) {
  return (
    <ul className={styles.skills} aria-label="Skills">
      {skills.map((skill) => <li key={skill}>{skill}</li>)}
    </ul>
  );
}

function ProfileCard({ profile, saved, onOpen, onSave }: {
  profile: TalentProfile;
  saved: boolean;
  onOpen: () => void;
  onSave: () => void;
}) {
  return (
    <article className={styles.card} aria-labelledby={`talent-${profile.id}`}>
      <div className={styles.cardIdentity}>
        <Portrait profile={profile} />
        <div>
          <h3 id={`talent-${profile.id}`}>{profile.name}</h3>
          <p className={styles.role}>{profile.headline}</p>
        </div>
      </div>
      <div className={styles.cardMeta}>
        <p className={styles.location}>{profile.location} · {profile.workMode}</p>
        <Availability value={profile.availability} />
      </div>
      <p className={styles.summary}>{profile.summary}</p>
      <Skills skills={profile.skills} />
      <div className={styles.cardFooter}>
        <button type="button" className={styles.textAction} aria-label={`View profile: ${profile.name}`} onClick={onOpen}>
          View profile
        </button>
        <button type="button" className={styles.save} aria-label={`Shortlist ${profile.name}`} aria-pressed={saved} onClick={onSave}>
          {saved ? "Saved" : "Save"}
        </button>
      </div>
    </article>
  );
}

export default function TalentDirectory({ profiles, sampleProfiles }: { profiles: TalentProfile[]; sampleProfiles: TalentProfile[] }) {
  const { shortlist } = useLocalTalent();
  const [query, setQuery] = useState("");
  const [specialty, setSpecialty] = useState("");
  const [availability, setAvailability] = useState("");
  const [savedOnly, setSavedOnly] = useState(false);
  const [activeProfile, setActiveProfile] = useState<TalentProfile | null>(null);
  const [storageError, setStorageError] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (activeProfile && dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [activeProfile]);

  const keywords = query.toLowerCase().trim().split(/\s+/).filter(Boolean);
  const filtered = [...sampleProfiles, ...profiles].filter((profile) => {
    if (specialty && profile.specialty !== specialty && profile.secondarySpecialty !== specialty) return false;
    if (availability && profile.availability !== availability) return false;
    if (savedOnly && !shortlist.includes(profile.id)) return false;
    const searchable = [profile.name, profile.headline, profile.location, profile.workMode, profile.specialty, profile.secondarySpecialty, ...profile.skills].join(" ").toLowerCase();
    return keywords.every((word) => searchable.includes(word));
  });
  const hasFilters = Boolean(query || specialty || availability || savedOnly);

  function clearFilters() {
    setQuery("");
    setSpecialty("");
    setAvailability("");
    setSavedOnly(false);
  }

  function save(id: string) {
    setStorageError(false);
    try {
      toggleShortlist(id);
    } catch {
      setStorageError(true);
    }
  }

  return (
    <section id="freelancers" className={styles.directory} aria-labelledby="freelancers-title">
      <div className={styles.directoryHeader}>
        <div>
          <h2 id="freelancers-title">Browse freelancers</h2>
          {sampleProfiles.length > 0 && <p>Includes fictional sample profiles.</p>}
        </div>
        <button type="button" className={styles.secondary} aria-pressed={savedOnly} onClick={() => setSavedOnly((value) => !value)}>
          Shortlist ({shortlist.length})
        </button>
      </div>
      <div className={styles.filters} role="search" aria-label="Find freelance talent">
        <label className={styles.field}>Search
          <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Name, skill, or location" />
        </label>
        <label className={styles.field}>Specialty
          <select value={specialty} onChange={(event) => setSpecialty(event.target.value)}>
            <option value="">All specialties</option>
            {specialties.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
        <label className={styles.field}>Availability
          <select value={availability} onChange={(event) => setAvailability(event.target.value)}>
            <option value="">Any availability</option>
            {availabilityOptions.map((option) => <option key={option}>{option}</option>)}
          </select>
        </label>
      </div>
      <div className={styles.resultCount}>
        <p role="status">{filtered.length} {filtered.length === 1 ? "profile" : "profiles"}</p>
        {hasFilters && <button type="button" className={styles.textAction} onClick={clearFilters}>Clear filters</button>}
      </div>
      {storageError && <p className={styles.error} role="alert">The browser couldn’t save your shortlist.</p>}
      {filtered.length > 0 ? (
        <div className={styles.grid}>
          {filtered.map((profile) => (
            <ProfileCard key={profile.id} profile={profile} saved={shortlist.includes(profile.id)} onOpen={() => setActiveProfile(profile)} onSave={() => save(profile.id)} />
          ))}
        </div>
      ) : (
        <p className={styles.empty}>{savedOnly && shortlist.length === 0 ? "Save a profile to add it to your shortlist." : hasFilters ? "No profiles match these filters." : "No profiles published yet."}</p>
      )}
      <dialog className={styles.dialog} aria-labelledby="talent-profile-title" ref={dialog} onClose={() => setActiveProfile(null)}>
        <form method="dialog" className={styles.close}><button type="submit" aria-label="Close profile">×</button></form>
        {activeProfile && (
          <div className={styles.profile}>
            <div className={styles.cardIdentity}>
              <Portrait profile={activeProfile} />
              <div>
                <h2 id="talent-profile-title">{activeProfile.name}</h2>
                <p className={styles.role}>{activeProfile.headline}</p>
              </div>
            </div>
            <p className={styles.location}>{activeProfile.location} · {activeProfile.workMode}</p>
            <Availability value={activeProfile.availability} />
            <p className={styles.profileSummary}>{activeProfile.summary}</p>
            <p className={styles.location}>{[activeProfile.specialty, activeProfile.secondarySpecialty].filter(Boolean).join(" · ")}</p>
            <Skills skills={activeProfile.skills} />
            {activeProfile.projects && (
              <section className={styles.projects}>
                <h3>Typical projects</h3>
                <ul>{activeProfile.projects.map((project) => <li key={project}>{project}</li>)}</ul>
              </section>
            )}
            <div className={styles.profileActions}>
              {!activeProfile.sample && <Link className={styles.primary} href={`/pilot-request/${activeProfile.id}`}>Request an introduction</Link>}
              <button type="button" className={styles.secondary} aria-pressed={shortlist.includes(activeProfile.id)} onClick={() => save(activeProfile.id)}>
                {shortlist.includes(activeProfile.id) ? "Remove from shortlist" : "Save to shortlist"}
              </button>
              {activeProfile.portfolio && <a className={styles.secondary} href={activeProfile.portfolio} target="_blank" rel="noreferrer">View portfolio</a>}
            </div>
            {storageError && <p className={styles.error} role="alert">The browser couldn’t save your shortlist.</p>}
            {activeProfile.sample && <p className={styles.location}>Fictional sample profile</p>}
          </div>
        )}
      </dialog>
    </section>
  );
}
