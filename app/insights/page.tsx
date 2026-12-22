import type { Metadata } from "next";
import { insightArticles } from "./articles";

export const metadata: Metadata = {
  title: "Technology insights for Kenyan businesses",
  description: "Practical guides from Melyqra Tech on hospitality software, private AI workspaces, WhatsApp CRM and AI-assisted security analytics.",
  alternates: { canonical: "/insights" },
  openGraph: {
    type: "website",
    title: "Technology insights for Kenyan businesses | Melyqra Tech",
    description: "Practical, evidence-led guides to software, AI and business operations.",
    url: "https://melyqratech.site/insights",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Melyqra Tech insights" }],
  },
};

export default function InsightsPage() {
  return (
    <main className="min-h-screen bg-paper text-ink">
      <section className="section-pad">
        <div className="container-shell">
          <p className="eyebrow">Melyqra Tech · Insights</p>
          <h1 className="display-title mt-5 max-w-4xl text-5xl font-semibold sm:text-6xl">Practical technology guides for real work.</h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-muted">Clear explanations and decision checklists for businesses evaluating software, AI and digital operations in Kenya and across Africa.</p>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {insightArticles.map((article) => (
              <article key={article.slug} className="flex flex-col border border-line bg-white/70 p-6 sm:p-8">
                <p className="eyebrow">{article.category}</p>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight">{article.title}</h2>
                <p className="mt-4 flex-1 text-sm leading-7 text-muted">{article.description}</p>
                <a className="focus-ring mt-7 inline-flex items-center gap-2 text-sm font-bold text-forest" href={`/insights/${article.slug}`}>Read the guide <span aria-hidden="true">↗</span></a>
              </article>
            ))}
          </div>
          <p className="mt-10 text-sm text-muted"><a className="focus-ring font-semibold text-forest" href="/">← Back to Melyqra Tech</a></p>
        </div>
      </section>
    </main>
  );
}
