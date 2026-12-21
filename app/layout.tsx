import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://melyqratech.site"),
  title: {
    default: "Melyqra Tech | Software, AI & Digital Products",
    template: "%s | Melyqra Tech",
  },
  description:
    "Melyqra Tech is an independent technology company in Kenya building custom software, AI-powered workflows and digital products for ambitious businesses.",
  applicationName: "Melyqra Tech",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: "https://melyqratech.site/",
    siteName: "Melyqra Tech",
    title: "Melyqra Tech | Software, AI & Digital Products",
    description:
      "We design, build and operate dependable software, AI-powered workflows and digital products for businesses in Kenya and across Africa.",
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Melyqra Tech — Custom Software, AI and Digital Products" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Melyqra Tech | Software, AI & Digital Products",
    description: "Software, AI and digital products engineered for real-world business.",
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [{ url: "/icons/icon.svg", type: "image/svg+xml" }, { url: "/icons/icon-512.png", sizes: "512x512" }],
    apple: "/icons/apple-touch-icon.png",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#173e32",
};

const organization = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://melyqratech.site/#organization",
      name: "Melyqra Tech",
      alternateName: "MelyqraTech",
      url: "https://melyqratech.site/",
      description:
        "Technology company offering custom software development, artificial intelligence and digital solutions for businesses in Kenya and across Africa.",
      logo: "https://melyqratech.site/icons/icon-512.png",
      areaServed: [{ "@type": "Country", name: "Kenya" }, { "@type": "Continent", name: "Africa" }],
      address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
      knowsAbout: [
        "Custom software development",
        "Artificial intelligence",
        "Workflow automation",
        "Digital product engineering",
        "Business applications",
        "Systems integration",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+254747325843",
        contactType: "sales",
        areaServed: "KE",
        availableLanguage: ["English", "Swahili"],
      },
    },
    {
      "@type": "WebSite",
      "@id": "https://melyqratech.site/#website",
      url: "https://melyqratech.site/",
      name: "Melyqra Tech",
      publisher: { "@id": "https://melyqratech.site/#organization" },
    },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organization) }} />
      </body>
    </html>
  );
}
