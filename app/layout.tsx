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
    "Melyqra Tech is an independent technology company in Nairobi, Kenya, building custom software, AI-powered workflows and digital products for businesses in Kenya and across Africa.",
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
    images: [{ url: "/icons/icon-512.png", width: 512, height: 512, alt: "Melyqra Tech" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Melyqra Tech | Software, AI & Digital Products",
    description: "Software, AI and digital products engineered for real-world business.",
    images: ["/icons/icon-512.png"],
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
        "Independent technology company based in Nairobi, Kenya, building custom software, AI-powered workflows and digital products for businesses in Kenya and across Africa.",
      logo: {
        "@type": "ImageObject",
        url: "https://melyqratech.site/icons/icon-512.png",
      },
      email: "support@melyqratech.site",
      areaServed: [{ "@type": "Country", name: "Kenya" }, { "@type": "Continent", name: "Africa" }],
      address: { "@type": "PostalAddress", addressLocality: "Nairobi", addressCountry: "KE" },
      knowsAbout: [
        "Custom software development",
        "Artificial intelligence",
        "AI assistants",
        "Workflow automation",
        "AI security analytics",
        "Hotel and restaurant management software",
        "Customer relationship management",
        "Digital product engineering",
        "Business applications",
        "Systems integration",
      ],
      contactPoint: {
        "@type": "ContactPoint",
        telephone: "+254747325843",
        email: "support@melyqratech.site",
        contactType: "sales and customer support",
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
      inLanguage: "en-KE",
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://ihotel.melyqratech.site/#software",
      name: "iHotel Africa",
      alternateName: "iHotel",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://ihotel.melyqratech.site/",
      sameAs: ["https://appagg.com/windows/foodanddining/ihotel-africa-45829382.html"],
      description:
        "Hospitality management software for hotel and restaurant operations, including room workflows, staff tools, QR menus and stock visibility.",
      publisher: { "@id": "https://melyqratech.site/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://megan.melyqratech.site/#software",
      name: "Megan AI",
      applicationCategory: "AIApplication",
      operatingSystem: "Web",
      url: "https://megan.melyqratech.site/",
      description:
        "A private AI workspace for chat, research, coding, files, voice, memory and connected app workflows using user-selected AI providers.",
      publisher: { "@id": "https://melyqratech.site/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://mcrm.melyqratech.site/#software",
      name: "MCRM",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: "https://mcrm.melyqratech.site/",
      description:
        "A customer relationship and business messaging workspace for WhatsApp conversations, contacts, sales pipelines, team handovers and configurable automation.",
      publisher: { "@id": "https://melyqratech.site/#organization" },
    },
    {
      "@type": "SoftwareApplication",
      "@id": "https://melyqraguard.melyqratech.site/#software",
      name: "Melyqra Guard",
      applicationCategory: "SecurityApplication",
      operatingSystem: "Web",
      url: "https://melyqraguard.melyqratech.site/",
      description:
        "An AI security analytics platform in development, designed to add intelligent incident detection, escalation and staff attendance workflows to existing camera infrastructure.",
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
