import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/site-footer";
import { SitePage, SiteSurface } from "@/components/site-frame";
import SiteHeader from "@/components/site-header";
import { findApprovedTalent } from "@/lib/directory-pilot/listings";
import styles from "@/app/talent/talent.module.css";
import RequestForm from "./request-form";

export const metadata: Metadata = { title: "Request an introduction", robots: { index: false } };

export default async function PilotRequest({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const profile = findApprovedTalent(id);
  if (!profile) notFound();

  return (
    <SitePage>
      <SiteSurface>
        <SiteHeader />
        <section className={`${styles.content} ${styles.joinPage}`}>
          <Link className={styles.backLink} href="/talent">Back to Talent</Link>
          <h1>Request an introduction</h1>
          <p className={styles.deck}>{profile.name}</p>
          <RequestForm target={id} />
        </section>
        <SiteFooter />
      </SiteSurface>
    </SitePage>
  );
}
