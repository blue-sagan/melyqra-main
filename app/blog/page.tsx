import type { Metadata } from "next";
import { insightArticles } from "../insights/articles";

export const metadata: Metadata = {
  title: "Blog | Technology, AI & business insights",
  description:
    "Ideas, practical guides and updates from Melyqra Tech on software, artificial intelligence, hospitality technology and business operations in Kenya.",
  alternates: { canonical: "/blog" },
  openGraph: {
    type: "website",
    title: "Melyqra Tech Blog | Technology, AI & business insights",
    description:
      "Practical ideas and perspectives on software, AI and digital business from Melyqra Tech.",
    url: "https://melyqratech.site/blog",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Melyqra Tech Blog",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Melyqra Tech Blog",
    description:
      "Practical ideas and perspectives on software, AI and digital business.",
    images: ["/opengraph-image"],
  },
};

const blogStructuredData = {
  "@context": "https://schema.org",
  "@type": "Blog",
  "@id": "https://melyqratech.site/blog#blog",
  name: "Melyqra Tech Blog",
  description:
    "Ideas, practical guides and updates on software, AI and digital business from Melyqra Tech.",
  url: "https://melyqratech.site/blog",
  publisher: { "@id": "https://melyqratech.site/#organization" },
  inLanguage: "en-KE",
  blogPost: insightArticles.map((article) => ({
    "@type": "BlogPosting",
    headline: article.title,
    description: article.description,
    url: `https://melyqratech.site/insights/${article.slug}`,
    mainEntityOfPage: `https://melyqratech.site/insights/${article.slug}`,
    author: { "@id": "https://melyqratech.site/#organization" },
    publisher: { "@id": "https://melyqratech.site/#organization" },
    inLanguage: "en-KE",
  })),
};

export default function BlogPage() {
  const [featured, ...articles] = insightArticles;

  return (
    <main className="min-h-screen bg-paper text-ink">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogStructuredData) }}
      />
      <section className="section-pad">
        <div className="container-shell">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="eyebrow">Melyqra Tech · The blog</p>
            <a
              href="/"
              className="focus-ring text-sm font-semibold text-forest"
            >
              ← Back to Melyqra Tech
            </a>
          </div>

          <div className="mt-8 max-w-4xl">
            <p className="text-xs font-bold uppercase tracking-[.18em] text-[#8a967e]">
              Ideas for what comes next
            </p>
            <h1 className="display-title mt-4 text-5xl font-semibold sm:text-7xl">
              Technology, explained for real work.
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-8 text-muted">
              Practical perspectives, useful guides and updates on software,
              artificial intelligence and the digital tools shaping business
              in Kenya and across Africa.
            </p>
          </div>

          {featured && (
            <article className="mt-14 grid overflow-hidden border border-[#cbd4c7] bg-[#173e32] text-white md:grid-cols-[1.1fr_.9fr]">
              <div className="flex flex-col justify-between p-7 sm:p-10">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[.17em] text-lime">
                    Featured article · {featured.category}
                  </p>
                  <h2 className="mt-6 max-w-2xl text-3xl font-semibold tracking-[-.045em] sm:text-4xl">
                    {featured.title}
                  </h2>
                  <p className="mt-5 max-w-xl text-sm leading-7 text-white/70">
                    {featured.description}
                  </p>
                </div>
                <a
                  href={`/insights/${featured.slug}`}
                  className="focus-ring mt-9 inline-flex w-fit items-center gap-3 border-b border-lime pb-2 text-sm font-bold text-lime"
                >
                  Read the article <span aria-hidden="true">↗</span>
                </a>
              </div>
              <div className="surface-grid flex min-h-[240px] flex-col justify-between border-t border-white/15 bg-[#214b3c] p-7 sm:p-10 md:border-l md:border-t-0">
                <span className="text-[10px] font-semibold uppercase tracking-[.16em] text-white/55">
                  From the Melyqra Tech team
                </span>
                <div>
                  <span className="block text-7xl font-semibold tracking-[-.1em] text-lime sm:text-8xl">
                    MT<span className="text-white/45">/</span>
                  </span>
                  <p className="mt-3 max-w-xs text-sm leading-6 text-white/65">
                    Clear thinking on the technology behind better business.
                  </p>
                </div>
              </div>
            </article>
          )}

          <div className="mt-16 flex flex-wrap items-end justify-between gap-4 border-b border-line pb-5">
            <div>
              <p className="eyebrow">Explore the latest</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-.04em]">
                More from the blog
              </h2>
            </div>
            <p className="text-xs font-semibold uppercase tracking-[.12em] text-muted">
              {insightArticles.length} articles
            </p>
          </div>

          <div className="mt-7 grid gap-4 md:grid-cols-2">
            {articles.map((article, index) => (
              <article
                key={article.slug}
                className="product-card flex min-h-[280px] flex-col border border-line bg-white/75 p-6 sm:p-8"
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="text-[10px] font-bold uppercase tracking-[.15em] text-forest">
                    {article.category}
                  </span>
                  <span className="text-xs font-semibold text-[#9aa399]">
                    {String(index + 2).padStart(2, "0")}
                  </span>
                </div>
                <h3 className="mt-7 text-2xl font-semibold leading-tight tracking-[-.04em]">
                  {article.title}
                </h3>
                <p className="mt-4 flex-1 text-sm leading-7 text-muted">
                  {article.description}
                </p>
                <a
                  href={`/insights/${article.slug}`}
                  className="focus-ring mt-7 inline-flex items-center gap-2 border-t border-line pt-5 text-sm font-bold text-forest"
                >
                  Read article <span aria-hidden="true">↗</span>
                </a>
              </article>
            ))}
          </div>

          <div className="mt-16 flex flex-col justify-between gap-6 border-t border-line pt-8 sm:flex-row sm:items-center">
            <div>
              <p className="text-xl font-semibold tracking-tight">
                Have a project in mind?
              </p>
              <p className="mt-2 text-sm text-muted">
                Talk to Melyqra Tech about software, AI or digital solutions.
              </p>
            </div>
            <a href="/#contact" className="button-dark focus-ring w-fit">
              Start a conversation <span aria-hidden="true">↗</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
