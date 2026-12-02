import type { Metadata } from "next";
import Link from "next/link";
import SiteFooter from "@/components/site-footer";
import { SitePage, SiteSurface } from "@/components/site-frame";
import SiteHeader from "@/components/site-header";
import TalentProfileForm from "./talent-profile-form";
import styles from "../talent.module.css";

export const metadata: Metadata = {
  title: "Join the Talent Network",
  robots: { index: false },
};

export default function JoinTalentPage() {
  return (
    <SitePage>
      <SiteSurface>
        <SiteHeader />
        <section className={`${styles.content} ${styles.joinPage}`} aria-labelledby="join-title">
          <Link className={styles.backLink} href="/talent">Back to Talent</Link>
          <h1 id="join-title">Join the network</h1>
          <p className={styles.deck}>For independent engineers, specialists, and consultants working in physical AI.</p>
          <TalentProfileForm />
        </section>
        <SiteFooter />
      </SiteSurface>
    </SitePage>
  );
}
