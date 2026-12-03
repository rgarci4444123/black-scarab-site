import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import SiteFooter from "@/components/site-footer";
import { SitePage, SiteSurface } from "@/components/site-frame";
import SiteHeader from "@/components/site-header";
import { approvedShop } from "@/lib/directory-pilot/listings";
import ShopArticle from "../../feature-your-shop/shop-article";
import styles from "../../feature-your-shop/shop-feature.module.css";
import { CompanyProfile } from "../../manufacturing-directory";

export const metadata: Metadata = { title: "Featured shop" };

export default async function FeaturedShop({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const preview = approvedShop(id);
  if (!preview) notFound();

  return (
    <SitePage>
      <SiteSurface>
        <SiteHeader />
        <section className={styles.content} aria-labelledby="shop-name">
          <header className={styles.previewHeader}>
            <Link href="/sourcing" className={styles.backLink}>Back to Sourcing</Link>
            <h1 className={styles.pageTitle} id="shop-name">{preview.company.name}</h1>
          </header>
          <div className={styles.previewGrid}>
            <aside>
              <CompanyProfile company={{ ...preview.company, storyHref: undefined }} showExampleLabel={false} />
            </aside>
            <ShopArticle preview={preview} />
          </div>
        </section>
        <SiteFooter />
      </SiteSurface>
    </SitePage>
  );
}
