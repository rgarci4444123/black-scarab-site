"use client";

import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { preparePhoto } from "@/lib/directory-pilot/attachments";
import {
  leadTimeOptions, makeShopPreview, minimumOrderOptions,
  quoteMethods, shopPreviewPath, shopTypes, stateNames, storyGroups,
  toleranceOptions, websiteUrl, type ChecklistField, type StoryAnswer, type shopChecklists,
} from "../shop-intake";
import { saveShopPreview } from "../shop-preview-store";
import styles from "./shop-feature.module.css";

type ShopInfo = Parameters<typeof makeShopPreview>[0];

const steps = ["Shop details", "Capabilities", "Story and photo"];
const initial: ShopInfo = {
  name: "", city: "", state: "", website: "", quoteUrl: "", founded: "", shopType: "",
  leadTime: "", minimumOrder: "", tolerance: "", maxPartSize: "", quoteMethod: "",
  designHelp: false, certificationNote: "", additionalLocations: [],
  tags: { processes: [], materials: [], certifications: [], industries: [], partTypes: [], fileFormats: [], jobSizes: [] },
};
const currentYear = new Date().getFullYear();
const years = Array.from({ length: currentYear - 1799 }, (_, index) => String(currentYear - index));

function TextField({ label, value, onChange, type = "text", required = false, maxLength = 120 }: {
  label: string; value: string; onChange: (value: string) => void; type?: string;
  required?: boolean; maxLength?: number;
}) {
  return (
    <label className={styles.field}>
      {label}
      <input type={type} value={value} onChange={(event) => onChange(event.target.value)} required={required} maxLength={maxLength} />
    </label>
  );
}

function SelectField({ label, value, onChange, options, required = false }: {
  label: string; value: string; onChange: (value: string) => void;
  options: readonly string[]; required?: boolean;
}) {
  return (
    <label className={styles.field}>
      {label}
      <select value={value} required={required} onChange={(event) => onChange(event.target.value)}>
        <option value="">{required ? "Select one" : "Optional"}</option>
        {options.map((option) => <option key={option} value={option}>{option}</option>)}
      </select>
    </label>
  );
}

export default function ShopIntakeForm({ checklists }: { checklists: ReturnType<typeof shopChecklists> }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [info, setInfo] = useState(initial);
  const [founder, setFounder] = useState("");
  const [selected, setSelected] = useState<string[]>([]);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [custom, setCustom] = useState<StoryAnswer[]>([]);
  const [photo, setPhoto] = useState("");
  const [photoName, setPhotoName] = useState("");
  const [photoBusy, setPhotoBusy] = useState(false);
  const [error, setError] = useState("");

  function setField<K extends keyof ShopInfo>(key: K, value: ShopInfo[K]) {
    setInfo((previous) => ({ ...previous, [key]: value }));
  }

  function setLocation(index: number, key: "city" | "state", value: string) {
    setInfo((previous) => ({ ...previous, additionalLocations: previous.additionalLocations.map((location, position) => position === index ? { ...location, [key]: value } : location) }));
  }

  function toggleTag(field: ChecklistField, option: string, checked: boolean) {
    setInfo((previous) => ({
      ...previous,
      tags: { ...previous.tags, [field]: checked ? [...previous.tags[field], option] : previous.tags[field].filter((tag) => tag !== option) },
    }));
  }

  function editCustom(id: string, field: "question" | "answer", value: string) {
    setCustom((items) => items.map((item) => item.id === id ? { ...item, [field]: value } : item));
  }

  function moveTo(next: number) {
    setError("");
    setStep(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  async function upload(file: File | undefined) {
    setError("");
    setPhoto("");
    setPhotoName("");
    if (!file) return;
    setPhotoBusy(true);
    try {
      setPhoto(await preparePhoto(file));
      setPhotoName(file.name);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "This image couldn’t be opened.");
    } finally {
      setPhotoBusy(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    if (step === 0) {
      if (!info.name.trim() || !info.city.trim() || !websiteUrl(info.website) || (info.quoteUrl.trim() && !websiteUrl(info.quoteUrl))) {
        setError("Enter a shop name, city, and valid website address. Use https:// for website links.");
        return;
      }
      if (info.additionalLocations.some((location) => !location.city.trim() || !stateNames[location.state])) {
        setError("Complete the city and state for each additional location.");
        return;
      }
      moveTo(1);
      return;
    }
    if (step === 1) {
      if (!info.tags.processes.length) {
        setError("Select at least one process so buyers can find your shop.");
        return;
      }
      moveTo(2);
      return;
    }
    if (photoBusy) return;

    const interview = storyGroups.flatMap((group) => group.questions.flatMap(([id, question]) => {
      const answer = answers[id]?.trim();
      return selected.includes(id) && answer ? [{ id, question, answer }] : [];
    }));
    const ownAnswers = custom.map((item) => ({ ...item, question: item.question.trim(), answer: item.answer.trim() }));
    if (ownAnswers.some((item) => Boolean(item.question) !== Boolean(item.answer))) {
      setError("Complete both fields for each custom question, or remove the unfinished item.");
      return;
    }
    const preview = makeShopPreview(
      { ...info, website: websiteUrl(info.website), quoteUrl: websiteUrl(info.quoteUrl) },
      { founder, answers: [...interview, ...ownAnswers.filter((item) => item.question)], photo },
    );
    try {
      saveShopPreview(preview);
    } catch {
      setError("The browser couldn’t save this preview. Try a smaller photo or remove the photo and try again.");
      return;
    }
    router.push(shopPreviewPath(preview.company.slug));
  }

  return (
    <form onSubmit={submit} className={styles.form} aria-labelledby="shop-step-title">
      <ol className={styles.steps} aria-label="Intake steps">
        {steps.map((label, index) => (
          <li key={label} aria-current={index === step ? "step" : undefined}>
            <span>{index + 1}</span>{label}
          </li>
        ))}
      </ol>
      <div className={styles.formBody}>
        <h2 id="shop-step-title" className={styles.formTitle}>{steps[step]}</h2>
        {step === 0 && (
          <>
          <div className={styles.fields}>
            <TextField label="Business name" value={info.name} onChange={(value) => setField("name", value)} required />
            <TextField label="City" value={info.city} onChange={(value) => setField("city", value)} required />
            <label className={styles.field}>
              State
              <select value={info.state} onChange={(event) => setField("state", event.target.value)} required>
                <option value="">Select a state</option>
                {Object.entries(stateNames).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
              </select>
            </label>
            <TextField label="Website" type="url" value={info.website} onChange={(value) => setField("website", value)} maxLength={500} required />
            <TextField label="Quote or contact page (optional)" type="url" value={info.quoteUrl} onChange={(value) => setField("quoteUrl", value)} maxLength={500} />
            <SelectField label="Year founded" value={info.founded} onChange={(value) => setField("founded", value)} options={years} />
            <SelectField label="Company type" value={info.shopType} onChange={(value) => setField("shopType", value)} options={shopTypes} />
          </div>
          <div className={styles.additionalLocations}>
            {info.additionalLocations.map((location, index) => (
              <fieldset className={styles.checklist} key={index}>
                <legend>Additional location {index + 1}</legend>
                <div className={styles.fields}>
                  <TextField label="City" value={location.city} onChange={(value) => setLocation(index, "city", value)} required />
                  <label className={styles.field}>
                    State
                    <select value={location.state} required onChange={(event) => setLocation(index, "state", event.target.value)}>
                      <option value="">Select a state</option>
                      {Object.entries(stateNames).map(([code, name]) => <option key={code} value={code}>{name}</option>)}
                    </select>
                  </label>
                </div>
                <button type="button" className={styles.textLink} onClick={() => setField("additionalLocations", info.additionalLocations.filter((_, position) => position !== index))}>Remove location</button>
              </fieldset>
            ))}
            <button type="button" className={styles.textLink} onClick={() => setField("additionalLocations", [...info.additionalLocations, { city: "", state: "" }])}>Add another location</button>
          </div>
          </>
        )}
        {step === 1 && (
          <>
            <p className={styles.stepHint}>Check all that apply. Select at least one process.</p>
            <div className={styles.groups}>
              {checklists.map(({ field, label, options }) => (
                <fieldset key={field} className={styles.checklist}>
                  <legend>{label}</legend>
                  <div className={styles.checkOptions}>
                    {options.map((option) => (
                      <label key={option} className={styles.check}>
                        <input type="checkbox" checked={info.tags[field].includes(option)} onChange={(event) => toggleTag(field, option, event.target.checked)} />
                        {option}
                      </label>
                    ))}
                  </div>
                  {field === "certifications" && info.tags.certifications.length > 0 && (
                    <TextField label="Certification scope (optional)" value={info.certificationNote} onChange={(value) => setField("certificationNote", value)} maxLength={250} />
                  )}
                </fieldset>
              ))}
            </div>
            <div className={`${styles.fields} ${styles.orderFields}`}>
              <SelectField label="Lead time" value={info.leadTime} onChange={(value) => setField("leadTime", value)} options={leadTimeOptions} />
              <SelectField label="Minimum order" value={info.minimumOrder} onChange={(value) => setField("minimumOrder", value)} options={minimumOrderOptions} />
              <SelectField label="Published tolerance" value={info.tolerance} onChange={(value) => setField("tolerance", value)} options={toleranceOptions} />
              <TextField label="Maximum part size (optional)" value={info.maxPartSize} onChange={(value) => setField("maxPartSize", value)} />
              <SelectField label="Quote method" value={info.quoteMethod} onChange={(value) => setField("quoteMethod", value)} options={quoteMethods} required />
              <label className={`${styles.check} ${styles.designCheck}`}>
                <input type="checkbox" checked={info.designHelp} onChange={(event) => setField("designHelp", event.target.checked)} />
                Design feedback available
              </label>
            </div>
          </>
        )}
        {step === 2 && (
          <div className={styles.storyForm}>
            <p className={styles.stepHint}>Answer any questions you like. Five to seven answers give us enough material for a story.</p>
            <TextField label="Founder or shop owner name (optional)" value={founder} onChange={setFounder} />
            {storyGroups.map((group, index) => (
              <details className={styles.questions} key={group.title} open={index === 0}>
                <summary>{group.title}</summary>
                {group.questions.map(([id, question]) => (
                  <div className={styles.question} key={id}>
                    <label className={styles.check}>
                      <input type="checkbox" checked={selected.includes(id)} onChange={(event) => {
                        const checked = event.target.checked;
                        setSelected((previous) => checked ? [...previous, id] : previous.filter((item) => item !== id));
                      }} />
                      {question}
                    </label>
                    {selected.includes(id) && (
                      <textarea aria-label={`Answer: ${question}`} value={answers[id] ?? ""} rows={4} maxLength={1200} onChange={(event) => setAnswers((previous) => ({ ...previous, [id]: event.target.value }))} />
                    )}
                  </div>
                ))}
              </details>
            ))}
            {custom.map((item, index) => (
              <fieldset key={item.id} className={styles.customQuestion}>
                <legend>Custom question {index + 1}</legend>
                <TextField label="Your question" value={item.question} onChange={(value) => editCustom(item.id, "question", value)} maxLength={200} />
                <label className={styles.field}>
                  Your answer
                  <textarea value={item.answer} onChange={(event) => editCustom(item.id, "answer", event.target.value)} maxLength={1200} rows={4} />
                </label>
                <button type="button" className={styles.textLink} onClick={() => setCustom((items) => items.filter((record) => item.id !== record.id))}>Remove question</button>
              </fieldset>
            ))}
            <button type="button" className={styles.secondary} onClick={() => setCustom((items) => [...items, { id: `custom-${crypto.randomUUID()}`, question: "", answer: "" }])}>Add your own question</button>
            <label className={styles.field}>
              Shop photo (optional)
              <input type="file" accept="image/jpeg,image/png,image/webp" disabled={photoBusy} onChange={(event) => void upload(event.target.files?.[0])} />
              <span className={styles.stepHint}>{photoBusy ? "Preparing photo…" : photoName || "A landscape JPG, PNG, or WebP, up to 10 MB."}</span>
            </label>
          </div>
        )}
        {error && <p className={styles.error} role="alert">{error}</p>}
        <div className={styles.actions}>
          {step > 0 && <button type="button" className={styles.secondary} onClick={() => moveTo(step - 1)}>Back</button>}
          <button type="submit" className={styles.primary} disabled={photoBusy}>{step === 2 ? "Create listing and article preview" : "Continue"}</button>
        </div>
      </div>
    </form>
  );
}
