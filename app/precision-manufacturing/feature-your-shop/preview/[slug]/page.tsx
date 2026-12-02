import type { Metadata } from "next";
import SiteFooter from "@/components/site-footer";
import { SitePage, SiteSurface } from "@/components/site-frame";
import SiteHeader from "@/components/site-header";
import ShopPreviewView from "../../shop-preview-view";

export const metadata: Metadata = {
  title: "Featured Shop Preview",
  robots: { index: false, follow: false },
};

export default async function FeaturedShopPreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <SitePage>
      <SiteSurface>
        <SiteHeader />
        <ShopPreviewView slug={slug} />
        <SiteFooter />
      </SiteSurface>
    </SitePage>
  );
}
