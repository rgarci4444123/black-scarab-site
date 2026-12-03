import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ListingOwnerContact from "@/components/listing-owner-contact";
import SiteFooter from "@/components/site-footer";
import { SitePage, SiteSurface } from "@/components/site-frame";
import SiteHeader from "@/components/site-header";
import TalentDirectory from "./talent-directory";
import { approvedTalent } from "@/lib/directory-pilot/listings";
import styles from "./talent.module.css";

export const metadata: Metadata = {
  title: "Physical AI Talent Network",
  description: "Find independent engineers and specialists for robotics, edge AI, and industrial deployment.",
  robots: { index: false },
};

export default function TalentPage() {
  return (
    <SitePage>
      <SiteSurface>
        <SiteHeader />
        <div className={styles.content}>
          <section className={styles.hero} aria-labelledby="talent-title">
            <div>
              <p className={styles.eyebrow}>Talent Network</p>
              <h1 id="talent-title">Find talent for physical AI<span>.</span></h1>
              <p className={styles.deck}>Independent engineers and specialists for robotics, edge AI, and deployment.</p>
              <p className={styles.audience}>
                Black Scarab covers robotics and industrial automation for founders, engineers, and operations teams.
                The site averaged about 260 visitors a day over the 30 days ending December 3, 2026.
              </p>
              <div className={styles.heroActions}>
                <Link className={styles.primary} href="/talent/join">Join the network</Link>
              </div>
            </div>
            <figure className={styles.heroMedia}>
              <Image src="/images/talent/hero.webp" alt="Engineers testing an industrial robot in a prototype lab" fill preload sizes="(min-width: 1350px) 620px, (min-width: 900px) 45vw, 90vw" />
            </figure>
          </section>
          <nav className={styles.sectionLinks} aria-label="Talent sections">
            <a href="#freelancers" aria-current="location">Talent Network</a>
            <Link href="/career-paths">Career Paths</Link>
          </nav>
          <TalentDirectory profiles={approvedTalent} />
          <ListingOwnerContact listing="Talent profile" />
        </div>
        <SiteFooter />
      </SiteSurface>
    </SitePage>
  );
}
