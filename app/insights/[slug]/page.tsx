import { robotGuideSlug } from "@/lib/nvidia-robot-guide";
import WorkforceArticle from "@/components/physical-ai-workforce/article";
import { workforceSlug } from "@/lib/physical-ai-workforce";
import RobotGuideContents from "@/components/nvidia-robot-guide/contents";
import RobotGuideBody from "@/components/nvidia-robot-guide/body";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment } from "react";
import EditorialDataVisual from "@/components/editorial-data-visuals";
import PalletizerComparison from "@/components/palletizers/comparison";
import PalletizerPlanner from "@/components/palletizers/planner";
import WeldingComparison from "@/components/welding/comparison";
import WeldingPlanner from "@/components/welding/planner";
import WeldingCell from "@/components/welding/cell";
import PalletizerCellDiagram from "@/components/palletizers/cell-diagram";
import AuthorLinkedIn from "@/components/author-linkedin";
import YouTubeVideoPlayer from "@/components/youtube-video";
import EmailSignupCard from "@/components/email-signup-card";
import ReferralCta from "@/components/referral-cta";
import { InsightReadTracker } from "@/components/engagement-analytics";
import RoboticsPartnerCta from "@/components/robotics-partner-cta";
import { roboticsPartnerArticles } from "@/lib/robotics-partner";
import LocalAiImplementationCta from "@/components/local-ai-implementation-cta";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import {
  caseStudies,
  type CaseStudyArticle,
  type CaseStudyParagraph,
  getCaseStudyBySlug,
} from "@/lib/case-studies";
import {
  localAiArticlePlacements,
  type LocalAiArticleSlug,
} from "@/lib/local-ai-deployment";
import { authorLinkedInUrl, authorPortraitSrc, siteAuthorByline } from "@/lib/site-author";
import { getInsightSocialImage } from "@/lib/insight-social-image";
import { getYouTubeVideoSchema } from "@/lib/youtube-video";

import FccTool from "@/components/fcc-supply-chain/tools";
import ModelHardwareStandardArticle, { ModelHardwareStandardOutline } from "@/components/model-hardware-standard/article";
import ModelHardwareStandardRelatedLink from "@/components/model-hardware-standard/related-link";
import { modelHardwareStandardDeepDive } from "@/lib/model-hardware-standard";

type Props = {
  params: Promise<{ slug: string }>;
};

const baseUrl = "https://www.blackscarab.ai";
const publisherName = "Black Scarab";
const publisherLogoUrl = `${baseUrl}/icon.png`;
const authorUrl = `${baseUrl}/about`;
const mhsRelatedGuides = [
  "vibe-manufacturing-ai-physical-product-development",
  "physical-ai-manufacturing-robotics-machine-vision-digital-twins",
];

function getInsightAuthor(article: CaseStudyArticle) {
  const isDeepDive = /\bdeep dive\b/i.test(`${article.typeLabel ?? ""} ${article.formatLabel ?? ""}`);
  return article.author ?? (isDeepDive ? siteAuthorByline : undefined);
}

function getArticleUrl(slug: string) {
  return `${baseUrl}/insights/${slug}`;
}

function getRelatedArticles(slug: string, industry: string) {
  const linksToMhs = mhsRelatedGuides.includes(slug);

  return [...caseStudies]
    .filter((candidate) => candidate.slug !== slug && (!linksToMhs || candidate.slug !== modelHardwareStandardDeepDive.slug))
    .sort((left, right) => {
      const leftIndustryScore = left.industry === industry ? 1 : 0;
      const rightIndustryScore = right.industry === industry ? 1 : 0;

      if (leftIndustryScore !== rightIndustryScore) {
        return rightIndustryScore - leftIndustryScore;
      }

      return (
        new Date(`${right.publishedDate}T12:00:00`).getTime() -
        new Date(`${left.publishedDate}T12:00:00`).getTime()
      );
    })
    .slice(0, 3);
}

function getParagraphKey(paragraph: CaseStudyParagraph, index: number) {
  if (typeof paragraph === "string") {
    return paragraph;
  }

  return `${index}-${paragraph
    .map((part) =>
      typeof part === "string" ? part : `${part.text}:${part.href}`,
    )
    .join("|")}`;
}

function renderParagraph(paragraph: CaseStudyParagraph) {
  if (typeof paragraph === "string") {
    return paragraph;
  }

  return paragraph.map((part, index) => {
    if (typeof part === "string") {
      return <Fragment key={`${part}-${index}`}>{part}</Fragment>;
    }

    return (
      <Link
        key={`${part.href}-${index}`}
        href={part.href}
        className="font-semibold text-[#111827] underline decoration-[#7c8b6b]/40 underline-offset-[5px] transition hover:text-[#7c8b6b] hover:decoration-[#7c8b6b]"
      >
        {part.text}
      </Link>
    );
  });
}

export async function generateStaticParams() {
  return caseStudies.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const article = getCaseStudyBySlug(slug);

  if (!article) {
    return {
      title: "Article Not Found | Black Scarab",
    };
  }

  const articleUrl = getArticleUrl(article.slug);
  const socialImage = getInsightSocialImage(article.image, article.imageAlt);
  const author = getInsightAuthor(article);
  const articleAuthor = author?.name ?? publisherName;
  const articleAuthorUrl = author?.href
    ? `${baseUrl}${author.href}`
    : authorUrl;
  const typeLabel = article.typeLabel ?? "Case Study";
  return {
    title: article.seoTitle ?? article.title,
    description: article.seoDescription,
    authors: [{ name: articleAuthor, url: articleAuthorUrl }],
    alternates: {
      canonical: articleUrl,
    },
    openGraph: {
      type: "article",
      url: articleUrl,
      title: article.title,
      description: article.seoDescription,
      siteName: publisherName,
      publishedTime: article.publishedAt ?? `${article.publishedDate}T12:00:00.000Z`,
      ...(article.modifiedAt ? { modifiedTime: article.modifiedAt } : {}),
      authors: [articleAuthor],
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.seoDescription,
      images: [socialImage],
    },
    keywords: [
      ...(article.tags ?? []),
      article.industry,
      "edge AI",
      "AI infrastructure",
      typeLabel.toLowerCase(),
      "real-world deployment",
      "Black Scarab",
    ],
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const article = getCaseStudyBySlug(slug);

  if (!article) {
    notFound();
  }

  const formattedDate = new Date(
    `${article.publishedDate}T12:00:00`,
  ).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
  const typeLabel = article.typeLabel ?? "Case Study";
  const industryHref = "/insights";
  const isMhs = article.slug === modelHardwareStandardDeepDive.slug;
  const defaultCoverFrame = article.imageFit === "contain" ? "aspect-video" : "h-[320px] lg:h-[440px]";
  const coverFrame = isMhs ? "aspect-[4/3]" : defaultCoverFrame;
  const isPalletizerGuide = article.slug === "best-robotic-palletizers";
  const isWeldingGuide = article.slug === "top-robotic-welding-systems";
  const isBuyingGuide = isPalletizerGuide || isWeldingGuide;
  const hasInteractiveTools = article.sections.some(section => Boolean(section.tool));
  const industryLinkLabel = "Insights index";
  const relatedArticles = getRelatedArticles(article.slug, article.industry);
  const localAiPlacement = Object.hasOwn(
    localAiArticlePlacements,
    article.slug,
  )
    ? localAiArticlePlacements[article.slug as LocalAiArticleSlug]
    : null;
  const articleUrl = getArticleUrl(article.slug);
  const imageUrl = `${baseUrl}${article.image}`;
  const author = getInsightAuthor(article);
  const articleAuthor = author?.name ?? publisherName;
  const articleAuthorUrl = author?.href
    ? `${baseUrl}${author.href}`
    : authorUrl;
  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: baseUrl,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Insights",
        item: `${baseUrl}/insights`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: articleUrl,
      },
    ],
  };
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    mainEntityOfPage: articleUrl,
    headline: article.title,
    description: article.seoDescription,
    image: [imageUrl],
    datePublished: article.publishedAt ?? `${article.publishedDate}T12:00:00.000Z`,
    dateModified: article.modifiedAt ?? article.publishedAt ?? `${article.publishedDate}T12:00:00.000Z`,
    author: {
      "@type": author ? "Person" : "Organization",
      name: articleAuthor.replace(/,\s*CFA$/, ""),
      ...(articleAuthor.endsWith(", CFA") ? { honorificSuffix: "CFA" } : {}),
      url: articleAuthorUrl,
      ...(author ? { sameAs: [authorLinkedInUrl] } : {}),
    },
    publisher: {
      "@type": "Organization",
      name: publisherName,
      logo: {
        "@type": "ImageObject",
        url: publisherLogoUrl,
      },
    },
    articleSection: article.industry,
    keywords: [
      "edge AI",
      article.industry,
      typeLabel.toLowerCase(),
      "AI infrastructure",
      ...(article.tags ?? []),
    ],
    citation: article.sourceLinks?.map((source) => source.url) ?? [],
    ...(article.video ? {
      "@id": `${articleUrl}#article`,
      video: getYouTubeVideoSchema(article.video, articleUrl),
    } : {}),
  };

  if (article.slug === workforceSlug) {
    return <WorkforceArticle article={article} schemas={[articleSchema, breadcrumbSchema]} />;
  }

  return (
    <main className="min-h-screen bg-[#f5f5f7] px-4 py-4 text-[#111827] sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([articleSchema, breadcrumbSchema]).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-[#e7e3da] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <SiteHeader homeHref="/" />

        <article data-insight-article>
          <InsightReadTracker slug={article.slug} />
          <section className="border-b border-[#efeae1] bg-white px-6 py-14 md:px-10 md:py-18">
            <div className="mx-auto grid max-w-6xl gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
              <div>
                <nav
                  aria-label="Breadcrumb"
                  className="mb-5 flex flex-wrap items-center gap-2 text-sm text-[#6b7280]"
                >
                  <Link href="/" className="transition hover:text-[#111827]">
                    Home
                  </Link>
                  <span className="text-[#c9c1b5]">/</span>
                  <Link
                    href="/insights"
                    className="transition hover:text-[#111827]"
                  >
                    Insights
                  </Link>
                  <span className="text-[#c9c1b5]">/</span>
                  <span className="text-[#111827]">{article.title}</span>
                </nav>
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#7c8b6b]">
                  {article.series
                    ? `${article.series.name} · ${article.series.label}`
                    : `${typeLabel} · ${article.industry}`}
                </p>
                <h1 className="mt-4 text-4xl font-semibold tracking-tight md:text-5xl">
                  {article.title}
                </h1>
                <p className="mt-5 text-lg leading-8 text-[#6b7280]">
                  {article.summary}
                </p>
                <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-[#6b7280]">
                  {author ? (
                    <>
                      <div className="inline-flex max-w-full items-center gap-1">
                        <Link
                          href={author.href}
                          className="inline-flex items-center gap-3 font-medium text-[#111827] transition hover:text-[#526147]"
                        >
                          <Image src={authorPortraitSrc} alt="" width={40} height={40} sizes="40px" className="h-10 w-10 rounded-full object-cover ring-1 ring-[#ded9cf]" />
                          <span>By {author.name}</span>
                        </Link>
                        <AuthorLinkedIn href={authorLinkedInUrl} />
                      </div>
                      <span className="text-[#c9c1b5]">|</span>
                    </>
                  ) : null}
                  <span>Published {formattedDate}</span>
                  <span className="text-[#c9c1b5]">|</span>
                  <Link
                    href={industryHref}
                    className="transition hover:text-[#111827]"
                  >
                    {industryLinkLabel}
                  </Link>
                </div>
                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <Link
                    href="/insights"
                    className="rounded-full border border-[#ddd7cc] px-6 py-3 text-sm font-medium text-[#111827] transition hover:bg-white"
                  >
                    Back to Insights
                  </Link>
                </div>
              </div>

              <figure className="overflow-hidden rounded-[28px] border border-[#dde7d7] bg-[#edf4e8] shadow-[0_14px_40px_rgba(15,23,42,0.08)]">
                <div className="relative">
                <Image
                  src={article.image}
                  alt={article.imageAlt}
                  fill
                  loading="eager"
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className={article.imageFit === "contain" ? "object-contain bg-white" : "object-cover"}
                />
                <div className={coverFrame} />
                </div>
                {article.imageCaption ? <figcaption className="border-t border-[#e8e4dc] bg-[#fffdfa] px-5 py-3 text-xs leading-5 text-[#6b7280]">{article.imageCaption}</figcaption> : null}
              </figure>
            </div>
          </section>

          {isBuyingGuide ? (
            <nav aria-label="Buying guide shortcuts" className="border-b border-[#e3e5dc] bg-[#fafaf5] px-6 py-4 md:px-10">
              <div className="mx-auto flex max-w-6xl flex-wrap gap-x-7 gap-y-2 text-sm text-[#526b5b]">
                {[["Compare systems", "compare"], ["Pricing and scope", "budget"], [isWeldingGuide ? "Capacity and payback" : "Sizing and payback", "calculator"], ["What changes next", "future"], ["Buying verdict", "verdict"]].map(([label,id]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center underline decoration-[#bac6b0] underline-offset-4">{label}</a>)}
              </div>
            </nav>
          ) : null}

          {hasInteractiveTools ? (
            <nav aria-label="Guide shortcuts" className="border-b border-[#efeae1] bg-[#faf8f3] px-6 py-5 md:px-10">
              <div className="mx-auto flex max-w-6xl flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-[#526147]">
                {[["Start with your robot", "mobile-robot-definition"], ["Look up a supplier", "covered-reference"], ["Supplier request", "supplier-records"], ["Find expert help", "provider-directory"]].map(([label,id]) => <a key={id} href={`#${id}`} className="inline-flex min-h-11 items-center underline decoration-[#b7c0ae] underline-offset-4 hover:text-[#263422]">{label} <span className="ml-2" aria-hidden="true">↓</span></a>)}
              </div>
            </nav>
          ) : null}

          {article.referral ? (
            <section className="px-6 py-8 md:px-10 md:py-10">
              <ReferralCta referral={article.referral} placement="article_top" />
            </section>
          ) : null}

          <section className={`px-6 pb-14 md:px-10 ${article.slug === robotGuideSlug ? "pt-6" : "pt-14"}`}>
            <div className={isBuyingGuide ? "mx-auto max-w-6xl" : "mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1fr)_280px]"}>
              {isMhs ? <ModelHardwareStandardOutline /> : null}
              <div className={isMhs ? "min-w-0 space-y-10 lg:col-start-1 lg:row-start-1" : "min-w-0 space-y-10"}>
                {article.slug === robotGuideSlug ? <RobotGuideContents /> : null}
                {isMhs ? <ModelHardwareStandardArticle /> : null}
                {article.sections.map((section, index) => (
                  <Fragment key={`${section.heading ?? "intro"}-${index}`}>
                    <section id={section.id} className={`scroll-mt-8 ${isBuyingGuide && !section.buyingGuideTool ? "max-w-3xl" : ""}`}>
                      {section.heading ? (
                        <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                          {section.heading}
                        </h2>
                      ) : null}
                      {section.robotBody && section.id ? <RobotGuideBody sectionId={section.id} /> : <div className="mt-4 space-y-5 text-base leading-8 text-[#4b5563] md:text-lg">
                        {section.paragraphs.map((paragraph, paragraphIndex) => (
                          <Fragment key={getParagraphKey(paragraph, paragraphIndex)}>
                            <p>{renderParagraph(paragraph)}</p>
                            {index === 0 && paragraphIndex === 0 && article.video ? (
                              <YouTubeVideoPlayer video={article.video} />
                            ) : null}
                            {section.editorialVisuals?.filter(visual => visual.afterParagraphIndex === paragraphIndex + 1).map(visual => (
                              <EditorialDataVisual key={visual.kind} kind={visual.kind} />
                            ))}
                            {section.visuals?.filter(visual => visual.afterParagraphIndex === paragraphIndex + 1).map(visual => (
                              <figure key={visual.src} className="my-10">
                                <picture className={visual.width ? "block overflow-hidden rounded-[18px] border border-[#e5e5e5]" : undefined}>
                                  {visual.mobileSrc ? <source media={`(max-width:${visual.mobileBreakpoint ?? 600}px)`} srcSet={visual.mobileSrc} width={visual.mobileWidth} height={visual.mobileHeight} /> : null}
                                  <Image src={visual.src} alt={visual.alt} width={visual.width ?? 1800} height={visual.height ?? 1164} unoptimized className={`mx-auto block h-auto w-full ${visual.width ? "" : "max-w-[640px]"}`} />
                                </picture>
                                {visual.caption || visual.fullSizeLink ? (
                                  <figcaption className="mt-3 text-xs leading-5 text-[#6b7280]">
                                    {visual.caption}
                                    {visual.fullSizeLink ? <a href={visual.fullSizeLink} target="_blank" rel="noreferrer" className="ml-2 font-semibold text-[#526147] underline underline-offset-2">View full size timeline</a> : null}
                                  </figcaption>
                                ) : null}
                              </figure>
                            ))}
                          </Fragment>
                        ))}
                      </div>}
                    {section.buyingGuideTool === "palletizer-comparison" ? <PalletizerComparison /> : null}
                    {section.buyingGuideTool === "palletizer-calculator" ? <PalletizerPlanner /> : null}
                    {section.buyingGuideTool === "palletizer-cell" ? <PalletizerCellDiagram /> : null}
                    {section.buyingGuideTool === "welding-comparison" ? <WeldingComparison /> : null}
                    {section.buyingGuideTool === "welding-calculator" ? <WeldingPlanner /> : null}
                    {section.buyingGuideTool === "welding-cell" ? <WeldingCell /> : null}
                    {section.tool ? <div id={`fcc-${section.tool}`} className="scroll-mt-8"><FccTool name={section.tool} /></div> : null}

                    {section.visual ? (
                      <figure className="mt-7 overflow-hidden rounded-[22px] border border-[#e1ddd2] bg-[#f4f0e8] shadow-[0_14px_34px_rgba(17,24,39,0.08)]">
                        <a href={section.visual.mobileSrc ?? section.visual.src} target="_blank" rel="noreferrer" aria-label={`Open full size image: ${section.visual.alt}`} className={`relative w-full ${section.visual.mobileSrc ? "block aspect-[9/14] md:hidden" : "block aspect-[16/10]"}`}>
                          <Image
                            src={section.visual.mobileSrc ?? section.visual.src}
                            alt={section.visual.alt}
                            fill
                            sizes="(min-width: 1024px) 820px, (min-width: 768px) calc(100vw - 160px), calc(100vw - 48px)"
                            className="object-contain"
                          />
                        </a>
                        {section.visual.mobileSrc ? (
                          <a href={section.visual.src} target="_blank" rel="noreferrer" aria-label={`Open full size image: ${section.visual.alt}`} className="relative hidden aspect-[16/10] w-full md:block">
                            <Image
                              src={section.visual.src}
                              alt={section.visual.alt}
                              fill
                              sizes="(min-width: 1024px) 820px, (min-width: 768px) calc(100vw - 160px)"
                              className="object-contain"
                            />
                          </a>
                        ) : null}
                        {section.visual.caption ? (
                          <figcaption className="border-t border-[#e8e4dc] bg-[#fffdfa] px-5 py-3 text-xs leading-5 text-[#6b7280]">
                            {section.visual.caption}
                            <a href={section.visual.src} target="_blank" rel="noreferrer" className="ml-2 font-semibold text-[#526147] underline underline-offset-2">Open full size</a>
                          </figcaption>
                        ) : null}
                      </figure>
                    ) : null}
                    {section.tables?.length ? (
                      <div className="mt-6 space-y-6">
                        {section.tables.map((table) => (
                          <div
                            key={table.title}
                            className="overflow-hidden rounded-[18px] border border-[#e1ddd2] bg-[#fffdfa] shadow-[0_12px_28px_rgba(17,24,39,0.05)]"
                          >
                            <div className="border-b border-[#e8e4dc] bg-[#111827] px-5 py-4 text-white">
                              <p className="text-sm font-semibold tracking-tight">
                                {table.title}
                              </p>
                            </div>
                            <div className="md:hidden">
                              <div className="divide-y divide-[#efeae1]">
                                {table.rows.map((row) => (
                                  <div
                                    key={row.join("|")}
                                    className="space-y-3 px-4 py-4"
                                  >
                                    <p className="text-sm font-semibold leading-6 text-[#111827]">
                                      {row[0]}
                                    </p>
                                    <div className="space-y-3">
                                      {row.slice(1).map((cell, cellIndex) => (
                                        <div
                                          key={`${cell}-${cellIndex}`}
                                          className="rounded-[14px] bg-[#f6f4ef] p-3"
                                        >
                                          <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#6b7280]">
                                            {table.columns[cellIndex + 1]}
                                          </p>
                                          <p className="mt-1 break-words text-sm leading-6 text-[#4b5563]">
                                            {cell}
                                          </p>
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                ))}
                              </div>
                            </div>
                            <div className="hidden overflow-x-auto md:block">
                              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                                <thead>
                                  <tr className="border-b border-[#e8e4dc] bg-[#f6f4ef] text-[#111827]">
                                    {table.columns.map((column, columnIndex) => (
                                      <th
                                        key={`${column}-${columnIndex}`}
                                        scope="col"
                                        className="px-5 py-3 font-semibold"
                                      >
                                        {column}
                                      </th>
                                    ))}
                                  </tr>
                                </thead>
                                <tbody>
                                  {table.rows.map((row) => (
                                    <tr
                                      key={row.join("|")}
                                      className="border-b border-[#efeae1] last:border-0"
                                    >
                                      {row.map((cell, cellIndex) => (
                                        <td
                                          key={`${cell}-${cellIndex}`}
                                          className="px-5 py-4 align-top leading-6 text-[#4b5563]"
                                        >
                                          {cell}
                                        </td>
                                      ))}
                                    </tr>
                                  ))}
                                </tbody>
                              </table>
                            </div>
                            {table.note ? (
                              <p className="border-t border-[#efeae1] px-5 py-3 text-xs leading-5 text-[#6b7280]">
                                {table.note}
                              </p>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    ) : null}
                    {section.callouts?.length ? (
                      <div className="mt-7 space-y-4">
                        {section.callouts.map((callout, calloutIndex) => (
                          <aside
                            key={`${callout.title}-${calloutIndex}`}
                            className="rounded-[18px] border border-[#e1ddd2] border-l-4 border-l-[#7c8b6b] bg-[#fffdfa] px-5 py-5 shadow-[0_10px_24px_rgba(17,24,39,0.04)] sm:px-6"
                          >
                            {callout.label ? (
                              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#7c8b6b]">
                                {callout.label}
                              </p>
                            ) : null}
                            <h3 className="mt-1 text-lg font-semibold tracking-tight text-[#111827]">
                              {callout.title}
                            </h3>
                            <p className="mt-2 text-sm leading-7 text-[#5b6470] md:text-base">
                              {callout.body}
                            </p>
                          </aside>
                        ))}
                      </div>
                    ) : null}
                    {section.barCharts?.length ? (
                      <div className="mt-6 space-y-6">
                        {section.barCharts.map((chart) => (
                          <div
                            key={chart.title}
                            className="rounded-[18px] border border-[#e1ddd2] bg-[#111827] p-4 text-white shadow-[0_14px_32px_rgba(17,24,39,0.12)] md:p-5"
                          >
                            <p className="text-sm font-semibold tracking-tight">
                              {chart.title}
                            </p>
                            <div className="mt-5 space-y-4">
                              {chart.bars.map((bar) => (
                                <div key={bar.label}>
                                  <div className="flex flex-col gap-1 text-sm sm:flex-row sm:items-baseline sm:justify-between sm:gap-4">
                                    <span className="break-words font-medium text-[#f9fafb]">
                                      {bar.label}
                                    </span>
                                    <span className="text-[#b8c2cc]">
                                      {bar.value.toLocaleString()} {chart.unit}
                                    </span>
                                  </div>
                                  <div className="mt-2 h-3 overflow-hidden rounded-full bg-white/10">
                                    <div
                                      className="h-full rounded-full bg-[#6fb7c8]"
                                      style={{
                                        width: `${Math.max(
                                          8,
                                          Math.min(
                                            100,
                                            (bar.value / chart.maxValue) * 100,
                                          ),
                                        )}%`,
                                      }}
                                    />
                                  </div>
                                  <p className="mt-2 text-xs leading-5 text-[#b8c2cc]">
                                    {bar.detail}
                                  </p>
                                </div>
                              ))}
                            </div>
                            {chart.note ? (
                              <p className="mt-5 border-t border-white/10 pt-4 text-xs leading-5 text-[#b8c2cc]">
                                {chart.note}
                              </p>
                            ) : null}
                          </div>
                        ))}
                      </div>
                    ) : null}
                    {section.links?.length ? (
                      <div className="mt-6 grid gap-4 sm:grid-cols-2">
                        {section.links.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            rel={link.sponsored ? "sponsored noreferrer" : undefined}
                            data-analytics-event={link.sponsored ? "referral-cta" : undefined}
                            data-referral-placement={link.sponsored ? link.href === article.referral?.url ? "article_end_primary" : "article_end_additional" : undefined}
                            data-referral-version={link.sponsored ? article.referral?.analyticsVersion ?? "baseline" : undefined}
                            className="rounded-[18px] border border-[#e1ddd2] bg-[#fffdfa] p-5 shadow-[0_12px_28px_rgba(17,24,39,0.05)] transition hover:-translate-y-0.5 hover:shadow-[0_16px_34px_rgba(17,24,39,0.08)]"
                          >
                            <p className="text-sm font-semibold text-[#111827]">
                              {link.label}
                            </p>
                            <p className="mt-2 text-sm leading-6 text-[#6b7280]">
                              {link.description}
                            </p>
                          </Link>
                        ))}
                      </div>
                    ) : null}
                    </section>
                    {Object.hasOwn(roboticsPartnerArticles, article.slug) && roboticsPartnerArticles[article.slug] === section.id ? (
                      <RoboticsPartnerCta articleSlug={article.slug} />
                    ) : null}
                    {localAiPlacement?.earlyAfterSection === index ? (
                      <LocalAiImplementationCta
                        articleSlug={article.slug as LocalAiArticleSlug}
                        placement="early_inline"
                      />
                    ) : null}
                    {localAiPlacement?.endAfterSection === index ? (
                      <LocalAiImplementationCta
                        articleSlug={article.slug as LocalAiArticleSlug}
                        placement="end_of_article"
                      />
                    ) : null}
                    {(isBuyingGuide ? section.id === "procurement" : index === 1) && !localAiPlacement && !hasInteractiveTools ? (
                      <EmailSignupCard
                        source={`insight-inline:${article.slug}`}
                        compact
                      />
                    ) : null}
                  </Fragment>
                ))}
                {article.referral?.repeatAtEnd ? (
                  <ReferralCta referral={article.referral} placement="article_end_primary" />
                ) : null}
                {article.series ? (
                  <section className="mt-12 rounded-[24px] border border-[#dfe3d9] bg-[#f4f5ef] p-6 sm:p-8">
                    <div className="flex flex-wrap items-end justify-between gap-3">
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#647456]">
                          Continue the series
                        </p>
                        <Link
                          href={article.series.href}
                          className="mt-2 inline-block font-serif text-2xl font-semibold text-[#111827] transition hover:text-[#526147]"
                        >
                          {article.series.name}
                        </Link>
                      </div>
                      <p className="text-sm font-medium text-[#6b7280]">
                        {article.series.label}
                      </p>
                    </div>
                    <div className="mt-6 grid gap-3 sm:grid-cols-2">
                      {article.series.previous ? (
                        <Link
                          href={article.series.previous.href}
                          className="rounded-[18px] border border-[#d7ddd1] bg-white px-5 py-4 transition hover:border-[#aab4a0]"
                        >
                          <span className="block text-xs font-medium uppercase tracking-[0.16em] text-[#7c8b6b]">
                            Previous
                          </span>
                          <span className="mt-2 block font-medium text-[#111827]">
                            {article.series.previous.title}
                          </span>
                        </Link>
                      ) : (
                        <div />
                      )}
                      {article.series.next ? (
                        <Link
                          href={article.series.next.href}
                          className="rounded-[18px] border border-[#d7ddd1] bg-white px-5 py-4 text-right transition hover:border-[#aab4a0]"
                        >
                          <span className="block text-xs font-medium uppercase tracking-[0.16em] text-[#7c8b6b]">
                            Next
                          </span>
                          <span className="mt-2 block font-medium text-[#111827]">
                            {article.series.next.title}
                          </span>
                        </Link>
                      ) : null}
                    </div>
                  </section>
                ) : null}
                {article.reportingNotes?.length ? (
                  <details className="border-t border-[#e8e4dc] pt-6">
                    <summary className="cursor-pointer text-sm font-semibold text-[#111827]">Reporting notes and sources</summary>
                    <div className="mt-5 space-y-4 text-sm leading-7 text-[#6b7280]">
                      {article.reportingNotes.map((note, index) => <p key={getParagraphKey(note, index)}>{renderParagraph(note)}</p>)}
                      {article.sourceLinksPlacement === "bottom" ? (
                        <ul className="space-y-2">
                          {article.sourceLinks?.map(source => (
                            <li key={source.url}>
                              <a href={source.url} target="_blank" rel="noreferrer" data-analytics-event="source-link" data-analytics-label={source.label} className="break-words transition hover:text-[#111827] hover:underline">{source.label}</a>
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </div>
                  </details>
                ) : null}
                {!isMhs && !hasInteractiveTools && article.sourceLinksPlacement === "bottom" && !article.reportingNotes?.length ? (
                  <section id="sources" className="border-t border-[#e8e4dc] pt-8">
                    <h2 className="text-2xl font-semibold">Sources</h2>
                    <ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-6 text-[#606975]">
                      {article.sourceLinks?.map(source => <li id={source.id} key={source.url} className="scroll-mt-8"><a href={source.url} target="_blank" rel="noreferrer" data-analytics-event="source-link" data-analytics-label={source.label} className="break-words underline underline-offset-4">{source.label}</a></li>)}
                    </ol>
                  </section>
                ) : null}
                {hasInteractiveTools && article.sourceLinksPlacement === "bottom" && !article.reportingNotes?.length ? (
                  <section id="sources" className="border-t border-[#e8e4dc] pt-8">
                    <h2 className="text-2xl font-semibold">Sources</h2>
                    <details className="mt-4"><summary className="min-h-11 cursor-pointer py-2 text-sm font-medium text-[#526147]">Official rules, guidance and provider documentation</summary><ol className="mt-5 list-decimal space-y-3 pl-5 text-sm leading-6 text-[#606975]">
                      {article.sourceLinks?.map(source => <li id={source.id} key={source.url} className="scroll-mt-8"><a href={source.url} target="_blank" rel="noreferrer" data-analytics-event="source-link" data-analytics-label={source.label} className="break-words underline underline-offset-4">{source.label}</a></li>)}
                    </ol></details>
                  </section>
                ) : null}
                {mhsRelatedGuides.includes(article.slug) ? <ModelHardwareStandardRelatedLink /> : null}
                {author ? (
                  <section className="mt-12 grid gap-6 rounded-[24px] border border-[#e3ded5] bg-[#faf8f3] p-6 sm:grid-cols-[112px_minmax(0,1fr)] sm:p-8">
                    <Image src={authorPortraitSrc} alt="Rodolfo Garcia Calderoni" width={112} height={112} sizes="112px" className="h-28 w-28 rounded-full object-cover" />
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#647456]">About the author</p>
                      <div className="mt-3 flex items-center gap-1">
                        <h2 className="text-xl font-semibold">{author.name}</h2>
                        <AuthorLinkedIn href={authorLinkedInUrl} />
                      </div>
                      <p className="mt-3 text-sm leading-7 text-[#606975]">Rodolfo is the founder of Black Scarab, where he covers the technologies and commercial signals shaping physical AI adoption.</p>
                      <Link href={author.href} className="mt-4 inline-block text-sm font-medium text-[#3f5137] underline decoration-[#b9c7b2] underline-offset-4">Meet Rodolfo</Link>
                    </div>
                  </section>
                ) : null}
              </div>

              {!isMhs ? <aside className={`${isBuyingGuide ? "hidden " : ""}${hasInteractiveTools ? "hidden lg:block " : ""}h-fit rounded-[24px] border border-[#e8e4dc] bg-[#fffdfa] p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)]`}>
                {!hasInteractiveTools ? (
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#7c8b6b]">
                  At a glance
                </p>
                ) : null}
                <div className={`${hasInteractiveTools ? "" : "mt-5 "}space-y-5`}>
                  {!hasInteractiveTools ? <>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7c8b6b]">
                      Industry
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#111827]">
                      {article.industry}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7c8b6b]">
                      Format
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#111827]">
                      {article.formatLabel ?? `Website-native ${typeLabel.toLowerCase()}`}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7c8b6b]">
                      Published
                    </p>
                    <p className="mt-2 text-sm font-medium text-[#111827]">
                      {formattedDate}
                    </p>
                  </div>
                  </> : null}
                  {hasInteractiveTools ? (
                    <nav aria-label="Report contents" className="hidden lg:block"><p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7c8b6b]">In this report</p><ul className="mt-3 space-y-3 text-sm leading-6">{article.sections.filter(section => section.id && section.heading).map(section => <li key={section.id}><a href={`#${section.id}`} className="text-[#526147] hover:underline">{section.heading}</a></li>)}<li><a href="#sources" className="text-[#526147] hover:underline">Sources</a></li></ul></nav>
                  ) : null}
                  {!article.reportingNotes?.length && article.sourceLinksPlacement !== "bottom" ? (
                  <div>
                    <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7c8b6b]">
                      Sources
                    </p>
                    <ul className="mt-2 space-y-2 text-sm leading-6 text-[#6b7280]">
                      {article.sourceLinks?.length
                        ? article.sourceLinks.map((source) => (
                            <li key={source.url}>
                              <a
                                href={source.url}
                                target="_blank"
                                rel="noreferrer"
                                data-analytics-event="source-link"
                                data-analytics-label={source.label}
                                className="transition hover:text-[#111827] hover:underline"
                              >
                                {source.label}
                              </a>
                            </li>
                          ))
                        : article.sources.map((source) => (
                            <li key={source}>{source}</li>
                          ))}
                    </ul>
                  </div>
                  ) : null}
                </div>
              </aside> : null}
            </div>
          </section>

          {article.affiliateDisclosure ? (
            <section className="px-6 pb-10 md:px-10 md:pb-12">
              <div className="mx-auto flex max-w-6xl flex-col gap-2 rounded-[20px] border border-[#dce6d6] bg-[#edf4e8] px-5 py-5 sm:flex-row sm:items-start sm:gap-5">
                <p className="shrink-0 text-xs font-semibold uppercase tracking-[0.18em] text-[#526147]">
                  Disclosure
                </p>
                <p className="text-sm leading-6 text-[#4b5563]">
                  {article.affiliateDisclosure}
                </p>
              </div>
            </section>
          ) : null}

          <section className="px-6 pb-14 md:px-10">
            <div className="mx-auto max-w-6xl">
              <EmailSignupCard source={`insight:${article.slug}`} />
            </div>
          </section>

          {relatedArticles.length > 0 ? (
            <section className="border-t border-[#efeae1] px-6 py-14 md:px-10">
              <div className="mx-auto max-w-6xl">
                <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#7c8b6b]">
                  {typeLabel === "Case Study" ? "Related Case Studies" : "Related Insights"}
                </p>
                <div className="mt-6 grid gap-5 md:grid-cols-3">
                  {relatedArticles.map((relatedArticle) => (
                    <Link
                      key={relatedArticle.slug}
                      href={`/insights/${relatedArticle.slug}`}
                      data-analytics-event="related-insight"
                      data-analytics-label={relatedArticle.slug}
                      className="rounded-[24px] border border-[#e8e4dc] bg-[#fffdfa] p-6 shadow-[0_10px_30px_rgba(15,23,42,0.04)] transition hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(15,23,42,0.08)]"
                    >
                      <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#7c8b6b]">
                        {relatedArticle.industry}
                      </p>
                      <h2 className="mt-4 text-xl font-semibold tracking-tight">
                        {relatedArticle.title}
                      </h2>
                      <p className="mt-4 text-sm leading-6 text-[#6b7280]">
                        {relatedArticle.summary}
                      </p>
                      <p className="mt-6 text-sm font-medium text-[#111827]">
                        Read related insight
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          ) : null}

        </article>

        <SiteFooter />
      </div>
    </main>
  );
}
