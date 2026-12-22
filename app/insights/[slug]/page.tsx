import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { insightArticles } from "../articles";

type PageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return insightArticles.map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const article = insightArticles.find((item) => item.slug === slug);
  if (!article) return { title: "Insight not found", robots: { index: false, follow: false } };
  const url = `https://melyqratech.site/insights/${article.slug}`;
  return {
    title: { absolute: article.title },
    description: article.description,
    alternates: { canonical: `/insights/${article.slug}` },
    openGraph: {
      type: "article",
      siteName: "Melyqra Tech",
      title: article.title,
      description: article.description,
      url,
      publishedTime: "2026-12-22T00:00:00.000Z",
      images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Melyqra Tech" }],
    },
    twitter: { card: "summary_large_image", title: article.title, description: article.description, images: ["/opengraph-image"] },
  };
}

export default async function InsightArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = insightArticles.find((item) => item.slug === slug);
  if (!article) notFound();

  const canonical = `https://melyqratech.site/insights/${article.slug}`;
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Article",
    "@id": `${canonical}#article`,
    headline: article.title,
    description: article.description,
    datePublished: "2026-12-22",
    dateModified: "2026-12-22",
    mainEntityOfPage: canonical,
    author: { "@id": "https://melyqratech.site/#organization" },
    publisher: { "@id": "https://melyqratech.site/#organization" },
    about: { "@type": "SoftwareApplication", name: article.productName, url: article.productUrl },
    inLanguage: "en-KE",
  };

  return (
    <main className="min-h-screen bg-paper text-ink">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      <article className="section-pad">
        <div className="container-shell max-w-4xl">
          <p className="eyebrow">{article.category} · Melyqra Tech Insights</p>
          <h1 className="display-title mt-5 text-4xl font-semibold sm:text-6xl">{article.title}</h1>
          <p className="mt-6 text-lg leading-8 text-muted">{article.intro}</p>
          <div className="mt-10 border-y border-line py-5 text-sm text-muted">
            Published 22 December 2026 · Product context: <a className="focus-ring font-semibold text-forest" href={article.productUrl} target="_blank" rel="noopener noreferrer">{article.productName}</a>
          </div>
          <div className="mt-10 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-semibold tracking-tight">{section.heading}</h2>
                {section.paragraphs.map((paragraph) => <p key={paragraph} className="mt-4 text-base leading-8 text-muted">{paragraph}</p>)}
                {section.bullets && (
                  <ul className="mt-5 list-disc space-y-2 pl-6 text-sm leading-7 text-muted">
                    {section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                  </ul>
                )}
              </section>
            ))}
          </div>
          <section className="mt-12 border-t border-line pt-9">
            <h2 className="text-2xl font-semibold">Frequently asked questions</h2>
            <div className="mt-6 space-y-6">
              {article.faqs.map((faq) => (
                <div key={faq.question}>
                  <h3 className="font-semibold">{faq.question}</h3>
                  <p className="mt-2 text-sm leading-7 text-muted">{faq.answer}</p>
                </div>
              ))}
            </div>
          </section>
          <aside className="mt-12 border border-line bg-white/70 p-6 sm:p-8">
            <p className="eyebrow">Explore the product</p>
            <h2 className="mt-3 text-2xl font-semibold">{article.productName}</h2>
            <p className="mt-3 text-sm leading-7 text-muted">Review the current product information and confirm availability, setup requirements and feature scope with the product team.</p>
            <a className="focus-ring mt-5 inline-flex items-center gap-2 text-sm font-bold text-forest" href={article.productUrl} target="_blank" rel="noopener noreferrer">Visit {article.productName} <span aria-hidden="true">↗</span></a>
          </aside>
          <p className="mt-10 text-sm"><a className="focus-ring font-semibold text-forest" href="/insights">← All insights</a></p>
        </div>
      </article>
    </main>
  );
}
