import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import { SitePage, SiteSurface } from "@/components/site-frame";
import SiteHeader from "@/components/site-header";
import companies from "../companies.json";
import { directoryPath, shopChecklists } from "../shop-intake";
import ShopIntakeForm from "./shop-intake-form";
import styles from "./shop-feature.module.css";

export const metadata: Metadata = {
  title: "Feature Your Shop",
  robots: { index: false, follow: false },
};

export default function FeatureYourShopPage() {
  return (
    <SitePage>
      <SiteSurface>
        <SiteHeader />
        <section className={`${styles.content} ${styles.intake}`}>
          <Link href={directoryPath} className={styles.textLink}>Precision Manufacturing</Link>
          <h1 className={styles.pageTitle}>Feature your shop</h1>
          <p className={styles.intro}>Choose the capabilities buyers can filter by, then tell us what makes your shop worth knowing.</p>
          <ShopIntakeForm checklists={shopChecklists(companies)} />
        </section>
        <SiteFooter />
      </SiteSurface>
    </SitePage>
  );
}
