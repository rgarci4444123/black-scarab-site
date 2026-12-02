"use client";

import Link from "next/link";
import { useState } from "react";
import { CompanyCard, CompanyProfile } from "../manufacturing-directory";
import { directoryPath, intakePath } from "../shop-intake";
import { useShopPreviews } from "../shop-preview-store";
import directoryStyles from "../precision-manufacturing.module.css";
import ShopArticle from "./shop-article";
import ShopReviewSubmission from "./shop-review-submission";
import styles from "./shop-feature.module.css";

export default function ShopPreviewView({ slug }: { slug: string }) {
  const preview = useShopPreviews().find((item) => item.company.slug === slug);
  const [showDetails, setShowDetails] = useState(false);

  if (!preview) {
    return (
      <section className={`${styles.content} ${styles.intake}`}>
        <h1 className={styles.pageTitle}>Shop preview</h1>
        <p className={styles.intro}>Create a submission in this browser to view its listing and article.</p>
        <Link href={intakePath} className={styles.textLink}>Feature your shop</Link>
      </section>
    );
  }

  return (
    <section className={styles.content} aria-labelledby="preview-title">
      <header className={styles.previewHeader}>
        <Link href={directoryPath} className={styles.backLink}>Back to Precision Manufacturing</Link>
        <p className={styles.eyebrow}>Local preview</p>
        <h1 id="preview-title" className={styles.pageTitle}>{preview.company.name}</h1>
      </header>
      <ShopReviewSubmission key={slug} preview={preview} />
      <div className={styles.previewGrid}>
        <section className={directoryStyles.content} aria-labelledby="listing-preview-title" style={{ padding: 0, margin: 0 }}>
          <h2 id="listing-preview-title" className={styles.previewLabel}>Directory listing</h2>
          <CompanyCard company={preview.company} location={preview.company.locations[0]} onOpen={() => setShowDetails((isOpen) => !isOpen)} />
          {showDetails && <CompanyProfile company={preview.company} />}
        </section>
        <ShopArticle preview={preview} />
      </div>
    </section>
  );
}
