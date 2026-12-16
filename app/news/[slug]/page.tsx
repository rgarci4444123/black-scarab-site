import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import AuthorLinkedIn from "@/components/author-linkedin";
import EmailSignupCard from "@/components/email-signup-card";
import SiteHeader from "@/components/site-header";
import SiteFooter from "@/components/site-footer";
import ModelHardwareStandardRelatedLink from "@/components/model-hardware-standard/related-link";
import { PeerFinancials, MarketRevenue } from "@/components/agility-news-visuals";
import {
  getNewsUpdateBySlug,
  newsUpdates,
  type NewsComparisonTable,
  type NewsUpdate,
} from "@/lib/news";
import { authorLinkedInUrl, authorPortraitSrc } from "@/lib/site-author";
import newsSocialImages from "@/lib/news-social-images.json";

type Props = {
  params: Promise<{ slug: string }>;
};

const baseUrl = "https://www.blackscarab.ai";
const socialImages: Record<string, { path: string; width: number; height: number }> = newsSocialImages;
const inlineContentPattern = /\[([^\]]+)\]\((https:\/\/[^\s)]+)\)|\*\*([^*]+)\*\*|\*([^*]+)\*/g;

function renderParagraph(paragraph: string): ReactNode {
  const parts: ReactNode[] = [];
  let cursor = 0;
  for (const match of paragraph.matchAll(inlineContentPattern)) {
    parts.push(paragraph.slice(cursor, match.index));
    if (match[2]) {
      parts.push(
        <a key={match.index} href={match[2]} target="_blank" rel="noreferrer" className="font-medium text-[#3f5137] underline decoration-[#b9c7b2] underline-offset-4 transition hover:text-[#111827]">
          {match[1]}
        </a>,
      );
    } else if (match[3]) {
      parts.push(<strong key={match.index}>{match[3]}</strong>);
    } else {
      parts.push(<em key={match.index}>{match[4]}</em>);
    }
    cursor = match.index + match[0].length;
  }
  if (cursor === 0) return paragraph;
  parts.push(paragraph.slice(cursor));
  return parts;
}

function ComparisonTable({ table, heading }: { table: NewsComparisonTable; heading: string }) {
  return (
    <div className="overflow-hidden rounded-2xl border border-[#d9e4d3]">
      <table aria-label={heading} className="w-full table-fixed border-collapse text-left text-sm leading-5 text-[#374235] sm:text-base">
        <thead className="bg-[#eef4ea] text-[#253927]">
          <tr>
            <th scope="col" className="w-1/2 px-3 py-3 font-semibold sm:px-4">{table.headers[0]}</th>
            <th scope="col" className="px-3 py-3 text-right font-semibold sm:px-4">{table.headers[1]}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-[#d9e4d3]">
          {table.rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row" className="px-3 py-3 font-medium sm:px-4">{label}</th>
              <td className="whitespace-nowrap px-3 py-3 text-right tabular-nums sm:px-4">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function getFallbackSocialImage() {
  const fallbackUrl = `${baseUrl}/icon.png`;

  return {
    url: fallbackUrl,
    secureUrl: fallbackUrl,
    width: 325,
    height: 512,
    type: "image/png",
    alt: "Black Scarab",
  };
}

function getSocialImage(update: NewsUpdate) {
  if (!update.image) {
    return getFallbackSocialImage();
  }

  const image = socialImages[update.image];
  if (!image) {
    throw new Error(`Missing News share image: ${update.image}`);
  }

  const imageUrl = `${baseUrl}${image.path}`;

  return {
    url: imageUrl,
    secureUrl: imageUrl,
    width: image.width,
    height: image.height,
    type: "image/jpeg",
    alt: update.imageAlt,
  };
}

export function generateStaticParams() {
  return newsUpdates.map((update) => ({ slug: update.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const update = getNewsUpdateBySlug(slug);

  if (!update) {
    return { title: "News Article Not Found" };
  }

  const articleUrl = `${baseUrl}/news/${update.slug}`;
  const socialImage = getSocialImage(update);

  return {
    title: update.title,
    description: update.summary,
    authors: [{ name: update.author.name, url: update.author.href }],
    alternates: { canonical: articleUrl },
    openGraph: {
      type: "article",
      url: articleUrl,
      siteName: "Black Scarab",
      title: update.title,
      description: update.summary,
      publishedTime: update.publishedAt,
      modifiedTime: update.modifiedAt ?? update.publishedAt,
      authors: [update.author.name],
      images: [socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: update.title,
      description: update.summary,
      images: [socialImage],
    },
  };
}

export default async function NewsArticlePage({ params }: Props) {
  const { slug } = await params;
  const update = getNewsUpdateBySlug(slug);

  if (!update) notFound();

  const articleUrl = `${baseUrl}/news/${update.slug}`;
  const authorName = update.author.name.replace(/,\s*CFA$/, "");
  const hasCfaCredential = authorName !== update.author.name;
  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: update.title,
    description: update.summary,
    datePublished: update.publishedAt,
    dateModified: update.modifiedAt ?? update.publishedAt,
    articleSection: update.category,
    mainEntityOfPage: articleUrl,
    image: update.image ? [`${baseUrl}${update.image}`] : undefined,
    author: {
      "@type": "Person",
      name: authorName,
      honorificSuffix: hasCfaCredential ? "CFA" : undefined,
      url: `${baseUrl}${update.author.href}`,
      sameAs: [authorLinkedInUrl],
    },
    publisher: {
      "@type": "Organization",
      name: "Black Scarab",
      url: baseUrl,
      logo: { "@type": "ImageObject", url: `${baseUrl}/icon.png` },
    },
    citation: update.sources.map((source) => source.url),
  };

  return (
    <main className="min-h-screen bg-[#f5f5f7] px-4 py-4 text-[#111827] sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema).replace(/</g, "\\u003c") }}
      />
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[32px] border border-[#e7e3da] bg-white shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
        <SiteHeader homeHref="/" />

        <article>
          <header className="border-b border-[#e8e3da] bg-white px-6 py-12 md:px-10 md:py-16 lg:px-14 lg:py-20">
            <div className="mx-auto max-w-4xl">
              <Link href="/news" className="text-sm font-medium text-[#526147] transition hover:text-[#111827]">
                Back to Physical AI News
              </Link>
              <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-semibold uppercase tracking-[0.16em] text-[#647456]">
                <span>{update.category}</span>
                <span aria-hidden="true" className="text-[#c7bfb3]">·</span>
                <time dateTime={update.publishedDate}>{update.publishedLabel}</time>
                <span aria-hidden="true" className="text-[#c7bfb3]">·</span>
                <span>{update.readingTime}</span>
              </div>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.06] tracking-[-0.045em] sm:text-5xl lg:text-[4rem]">
                {update.title}
              </h1>
              <p className="mt-7 max-w-3xl text-lg leading-8 text-[#58636e] sm:text-xl">
                {update.summaryEmphasis ? <em>{update.summary}</em> : update.summary}
              </p>
              <div className="mt-8 inline-flex max-w-full items-center gap-1">
                <Link href={update.author.href} className="inline-flex items-center gap-3 text-sm font-medium text-[#111827] transition hover:text-[#526147]">
                  <Image src={authorPortraitSrc} alt="" width={40} height={40} sizes="40px" className="h-10 w-10 rounded-full object-cover ring-1 ring-[#ded9cf]" />
                  <span>By {update.author.name}</span>
                </Link>
                <AuthorLinkedIn href={authorLinkedInUrl} />
              </div>
            </div>
          </header>

          <div className="px-6 py-10 md:px-10 md:py-14 lg:px-14 lg:py-16">
            <div className="mx-auto max-w-4xl">
              {update.image ? (
                <figure>
                  <div className="relative aspect-[16/9] overflow-hidden rounded-[24px] bg-[#dce7d7]">
                    <Image src={update.image} alt={update.imageAlt ?? ""} fill priority sizes="(min-width: 1024px) 896px, calc(100vw - 48px)" className="object-cover" />
                  </div>
                  {update.imageCaption ? <figcaption className="mt-3 text-sm leading-6 text-[#727a84]">{update.imageCaption}</figcaption> : null}
                </figure>
              ) : null}

              {update.keyPoints.length > 0 ? (
                <section className="mt-10 rounded-[22px] border border-[#d9e4d3] bg-[#eef4ea] p-6 sm:p-8">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#647456]">At a glance</p>
                  <ul className="mt-5 space-y-3 text-base leading-7 text-[#374235]">
                    {update.keyPoints.map((point) => <li key={point} className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#718064]" aria-hidden="true" />{point}</li>)}
                  </ul>
                </section>
              ) : null}

              <div className="mt-12 space-y-11">
                {update.sections.map((section, index) => (
                  <Fragment key={section.heading}>
                    <section>
                      {section.heading ? <h2 className="text-2xl font-semibold tracking-[-0.03em] sm:text-3xl">{section.heading}</h2> : null}
                      <div className={`${section.heading ? "mt-5 " : ""}space-y-5 text-base leading-8 text-[#3f4954] sm:text-lg`}>
                        {section.paragraphs.map((paragraph, paragraphIndex) => (
                          <Fragment key={paragraph}>
                            <p>{renderParagraph(paragraph)}</p>
                            {section.table?.afterParagraph === paragraphIndex ? <ComparisonTable table={section.table} heading={section.heading} /> : null}
                            {paragraphIndex === section.visualAfterParagraph && section.visual === "agility-financials" ? <PeerFinancials /> : null}
                            {paragraphIndex === section.visualAfterParagraph && section.visual === "agility-revenue-applications" ? <MarketRevenue /> : null}
                          </Fragment>
                        ))}
                      </div>
                      {section.image ? (
                        <figure className="mt-8">
                          <Image src={section.image.src} alt={section.image.alt} width={section.image.width} height={section.image.height} sizes="(min-width: 1024px) 896px, calc(100vw - 80px)" className="h-auto w-full rounded-[20px]" />
                          <figcaption className="mt-3 text-sm leading-6 text-[#727a84]">{section.image.caption}</figcaption>
                        </figure>
                      ) : null}
                    </section>
                    {index === 1 ? (
                      <EmailSignupCard
                        source={`news-inline:${update.slug}`}
                        compact
                      />
                    ) : null}
                  </Fragment>
                ))}
              </div>

              {update.slug === "claude-enters-factory-manufacturing" ? <ModelHardwareStandardRelatedLink /> : null}

              <section className="mt-12 border-y border-[#e8e3da] py-8">
                <h2 className="text-xl font-semibold tracking-[-0.02em]">Sources and further reading</h2>
                <ol className="mt-5 space-y-3 text-sm leading-6 text-[#58636e]">
                  {update.sources.map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer" className="font-medium text-[#3f5137] underline decoration-[#b9c7b2] underline-offset-4 transition hover:text-[#111827]">{source.label}</a></li>)}
                </ol>
              </section>

              <section className="mt-12 grid gap-6 rounded-[24px] border border-[#e3ded5] bg-[#faf8f3] p-6 sm:grid-cols-[112px_minmax(0,1fr)] sm:p-8">
                <Image src={authorPortraitSrc} alt="Rodolfo Garcia Calderoni" width={112} height={112} sizes="112px" className="h-28 w-28 rounded-full object-cover" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#647456]">About the author</p>
                  <div className="mt-3 flex items-center gap-1">
                    <h2 className="text-xl font-semibold">Rodolfo Garcia Calderoni, CFA</h2>
                    <AuthorLinkedIn href={authorLinkedInUrl} />
                  </div>
                  <p className="mt-3 text-sm leading-7 text-[#606975]">Rodolfo is the founder of Black Scarab, where he covers the technologies and commercial signals shaping physical AI adoption.</p>
                  <Link href="/about" className="mt-4 inline-block text-sm font-medium text-[#3f5137] underline decoration-[#b9c7b2] underline-offset-4">Meet Rodolfo</Link>
                </div>
              </section>
            </div>
          </div>
        </article>

        <section className="border-t border-[#efeae1] px-6 py-14 md:px-10 md:py-20 lg:px-14">
          <div className="mx-auto max-w-5xl"><EmailSignupCard source={`news-${update.slug}`} /></div>
        </section>
        <SiteFooter />
      </div>
    </main>
  );
}
