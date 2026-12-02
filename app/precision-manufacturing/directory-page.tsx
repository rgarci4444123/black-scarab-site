import Image from "next/image";
import Link from "next/link";
import ListingOwnerContact from "@/components/listing-owner-contact";
import SiteFooter from "@/components/site-footer";
import { SitePage, SiteSurface } from "@/components/site-frame";
import SiteHeader from "@/components/site-header";
import { approvedShops } from "@/lib/directory-pilot/listings";
import companies from "./companies.json";
import ManufacturingDirectory from "./manufacturing-directory";
import styles from "./precision-manufacturing.module.css";
import { intakePath } from "./shop-intake";

export const directoryTitle = "Precision Manufacturing";
export const directoryDescription = "Find U.S. machine shops and fabricators by location, process, and material.";

export default function DirectoryPage({ sectionLabel = "U.S. supplier directory" }: { sectionLabel?: string }) {
  return (
    <SitePage>
      <SiteSurface>
        <SiteHeader />
        <div className={styles.content}>
          <section className={styles.hero} aria-labelledby="manufacturing-title">
            <div className={styles.heroCopy}>
              <p className={styles.eyebrow}>{sectionLabel}</p>
              <h1 id="manufacturing-title">{directoryTitle}<span aria-hidden="true">.</span></h1>
              <p className={styles.intro}>{directoryDescription}</p>
            </div>
            <figure className={styles.heroMedia}>
              <Image
                src="/images/precision-manufacturing/hero.webp"
                alt="Illustration of a CNC machining center cutting a metal bracket"
                fill
                preload
                sizes="(min-width: 1360px) 620px, (min-width: 900px) 45vw, 90vw"
              />
            </figure>
          </section>
          <aside className={styles.shopInvitation} aria-label="For shop owners">
            <div>
              <p className={styles.eyebrow}>For shop owners</p>
              <p>Get listed and tell buyers what your shop does best.</p>
            </div>
            <Link href={intakePath}>Feature your shop</Link>
          </aside>
          <ManufacturingDirectory companies={[...approvedShops.map(({ company }) => company), ...companies]} />
          <ListingOwnerContact listing="Shop listing" />
        </div>
        <SiteFooter />
      </SiteSurface>
    </SitePage>
  );
}
