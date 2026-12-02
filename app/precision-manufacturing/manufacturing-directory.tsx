"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import styles from "./precision-manufacturing.module.css";

import { distinct, shopPreviewPath, stateNames, type Company } from "./shop-intake";

function locationLabel(location: Company["locations"][number]) {
  return `${location.city}, ${location.state}`;
}

function searchText(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function FilterSelect({
  label,
  allLabel,
  value,
  onChange,
  options,
}: {
  label: string;
  allLabel: string;
  value: string;
  onChange: (value: string) => void;
  options: { value: string; label: string }[];
}) {
  return (
    <label className={styles.field}>
      {label}
      <span className={styles.selectFrame}>
        <select value={value} onChange={(event) => onChange(event.target.value)}>
          <option value="">{allLabel}</option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>{option.label}</option>
          ))}
        </select>
      </span>
    </label>
  );
}

export function CompanyCard({
  company,
  location,
  onOpen,
}: {
  company: Company;
  location: Company["locations"][number];
  onOpen: () => void;
}) {
  const image = company.image;
  const imageFile = image?.file ?? `${company.slug}.webp`;
  const visibleProcesses = company.processes.slice(0, 3);
  const remainingProcesses = company.processes.length - visibleProcesses.length;
  const storyHref = company.storyHref && `${company.storyHref}#article`;
  const photo = image && (
    <Image
      src={image.upload ?? `/images/precision-manufacturing/companies/${imageFile}`}
      alt={image.alt}
      fill
      unoptimized={Boolean(image.upload)}
      sizes="(min-width: 1350px) 392px, (min-width: 1050px) 30vw, (min-width: 640px) 46vw, 94vw"
    />
  );

  return (
    <article className={styles.card} aria-labelledby={`company-${company.slug}`}>
      {photo && (
        <figure className={styles.cardMedia}>
          {storyHref ? (
            <Link className={styles.cardStoryImage} href={storyHref} aria-label={`Read the story: ${company.name}`}>
              {photo}
              <span className={styles.cardFeature}><span aria-hidden="true">★</span>Read the story</span>
            </Link>
          ) : photo}
        </figure>
      )}
      <div className={styles.cardBody}>
        <p className={styles.location}>
          <span className={styles.pin} aria-hidden="true" />
          {locationLabel(location)}{company.sample && " · Fictional example"}
        </p>
        <h3 id={`company-${company.slug}`}>{company.name}</h3>
        <p className={styles.cardDescription}>{company.description}</p>
        {!photo && storyHref && <Link className={styles.cardStoryText} href={storyHref}>Read the story</Link>}
        <div className={styles.tags}>
          {visibleProcesses.map((tag) => <span key={tag}>{tag}</span>)}
          {remainingProcesses > 0 && (
            <span aria-label={`${remainingProcesses} more processes`}>+{remainingProcesses}</span>
          )}
        </div>
      </div>
      <div className={styles.cardFooter}>
        <button type="button" onClick={onOpen} aria-label={`View company: ${company.name}`}>
          View company
        </button>
        {company.preview ? <span>Local preview</span> : company.instantQuote && <span>Online quote</span>}
      </div>
    </article>
  );
}

export default function ManufacturingDirectory({ companies }: { companies: Company[] }) {
  const [query, setQuery] = useState("");
  const [state, setState] = useState("");
  const [process, setProcess] = useState("");
  const [material, setMaterial] = useState("");
  const [leadTime, setLeadTime] = useState("");
  const [activeCompany, setActiveCompany] = useState<Company | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (activeCompany && dialog.current && !dialog.current.open) {
      dialog.current.showModal();
    }
  }, [activeCompany]);

  const terms = searchText(query).split(" ").filter(Boolean);
  const isFiltered = Boolean(query.trim() || state || process || material || leadTime);

  const states = distinct(companies.flatMap((company) => company.locations.map((site) => site.state)))
    .map((code) => ({ value: code, label: stateNames[code] ?? code }))
    .sort((a, b) => a.label.localeCompare(b.label));
  const processes = distinct(companies.flatMap((company) => company.processes))
    .map((label) => ({ value: label, label }));
  const materials = distinct(companies.flatMap((company) => company.materials))
    .map((label) => ({ value: label, label }));

  const leadTimes = distinct(companies.flatMap((company) => company.leadTimeBucket ? [company.leadTimeBucket] : []))
    .map((label) => ({ value: label, label }));

  const results = companies.filter((company) => {
    if (state && !company.locations.some((site) => site.state === state)) return false;
    if (process && !company.processes.includes(process)) return false;
    if (material && !company.materials.includes(material)) return false;
    if (leadTime && company.leadTimeBucket !== leadTime) return false;
    if (!terms.length) return true;

    const haystack = searchText([
      company.name,
      company.description,
      ...company.locations.map((site) => `${locationLabel(site)} ${stateNames[site.state] ?? ""}`),
      ...company.processes,
      ...company.materials,
      ...company.certifications,
      ...company.industries,
      ...(company.partTypes ?? []),
      ...Object.values(company.specifications),
      company.quoteMethod,
    ].join(" "));
    return terms.every((term) => haystack.includes(term));
  });

  function clearFilters() {
    setQuery("");
    setState("");
    setProcess("");
    setMaterial("");
    setLeadTime("");
  }

  return (
    <section className={styles.directory} aria-labelledby="directory-results">
      <div className={styles.filters} role="search" aria-label="Find a manufacturer">
        <label className={styles.field}>
          Search
          <span className={styles.searchFrame}>
            <span className={styles.searchIcon} aria-hidden="true" />
            <input
              type="search"
              placeholder="Company, city, or keyword"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
            />
          </span>
        </label>
        <FilterSelect label="Location" allLabel="All states" value={state} onChange={setState} options={states} />
        <FilterSelect label="Process" allLabel="All processes" value={process} onChange={setProcess} options={processes} />
        <FilterSelect label="Material" allLabel="All materials" value={material} onChange={setMaterial} options={materials} />
        <FilterSelect label="Lead time" allLabel="All lead times" value={leadTime} onChange={setLeadTime} options={leadTimes} />
      </div>

      <div className={styles.resultHeader}>
        <h2 id="directory-results">Manufacturers</h2>
        <div className={styles.resultTools}>
          <p role="status">{results.length} {results.length === 1 ? "company" : "companies"}</p>
          {isFiltered && <button type="button" onClick={clearFilters}>Clear filters</button>}
        </div>
      </div>

      {results.length ? (
        <div className={styles.grid}>
          {results.map((company) => (
            <CompanyCard
              key={company.slug}
              company={company}
              location={company.locations.find((site) => site.state === state) ?? company.locations[0]}
              onOpen={() => setActiveCompany(company)}
            />
          ))}
        </div>
      ) : (
        <div className={styles.empty}>No manufacturers match these filters.</div>
      )}

      <dialog
        ref={dialog}
        aria-labelledby="manufacturing-company-title"
        className={styles.dialog}
        onClose={() => setActiveCompany(null)}
      >
        <form method="dialog" className={styles.dialogClose}>
          <button type="submit" aria-label="Close company profile">×</button>
        </form>
        {activeCompany && <CompanyProfile company={activeCompany} />}
      </dialog>
    </section>
  );
}

export function CompanyProfile({ company, showExampleLabel = true }: { company: Company; showExampleLabel?: boolean }) {
  const showListingSource = !company.sample && company.source !== company.website;
  const showIllustrationCredit = Boolean(company.image && !company.image.source && !company.image.upload);
  const orderSizes = company.prototypeFriendly ? ["Prototypes", ...company.orderSizes] : company.orderSizes;
  const sections = [
    ["Processes", company.processes],
    ["Part types", company.partTypes ?? []],
    ["Materials", company.materials],
    ["Certifications and registrations", company.certifications],
    ["Industries", company.industries],
    ["Order sizes", orderSizes],
  ] as const;
  const specifications = Object.entries({ "Quote method": company.quoteMethod, ...company.specifications });

  return (
    <div className={styles.profile}>
      <p className={styles.location}>
        <span className={styles.pin} aria-hidden="true" />
        {company.locations.map(locationLabel).join(" · ")}{showExampleLabel && company.sample && " · Fictional example"}
      </p>
      <h2 id="manufacturing-company-title">{company.name}</h2>
      <p className={styles.profileDescription}>{company.description}</p>
      {!company.sample && company.website && <a className={styles.website} href={company.website} target="_blank" rel="noreferrer">
        Visit company website
      </a>}
      <section className={styles.profileSection}>
        <h3>Ordering and specifications</h3>
        <dl>
          {specifications.map(([label, value]) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
        {!company.sample && company.orderingSource && (
          <div className={styles.sources}>
            <a href={company.orderingSource} target="_blank" rel="noreferrer">{(company.preview || company.storyHref) ? "Request a quote" : "Supplier ordering guide"}</a>
          </div>
        )}
      </section>
      {sections.filter(([, tags]) => tags.length > 0).map(([heading, tags]) => (
        <section key={heading} className={styles.profileSection}>
          <h3>{heading}</h3>
          <div className={styles.tags}>
            {tags.map((tag) => <span key={tag}>{tag}</span>)}
          </div>
          {heading === "Certifications and registrations" && company.certificationNote && (
            <p>{company.certificationNote}</p>
          )}
        </section>
      ))}
      {(showListingSource || showIllustrationCredit || company.preview || company.storyHref) && (
        <div className={styles.sources}>
          {showListingSource && (
            <a href={company.source} target="_blank" rel="noreferrer">Listing source</a>
          )}
          {showIllustrationCredit && <p>Editorial illustration by Black Scarab.</p>}
          {company.storyHref && <Link href={`${company.storyHref}#article`}>Read the shop story</Link>}
          {company.preview && <Link href={`${shopPreviewPath(company.slug)}#article`}>Read the shop story</Link>}
        </div>
      )}
    </div>
  );
}
