import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { Tracking } from "@/components/Tracking";
import { faqs, services, site } from "@/content/site";
import { siteUrl } from "@/lib/url";
import "./globals.css";

const title = `${site.name} | Headlight retrofits & projector upgrades in ${site.city}`;

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description: site.description,
  applicationName: site.name,
  keywords: [
    `headlight upgrade ${site.city}`,
    `projector retrofit ${site.city}`,
    "bi-LED projector headlights",
    "car headlight retrofit",
    "LED headlight bulbs",
    "DRL installation",
    "auxiliary lights for cars",
    "fog lamp projectors",
    "Gurgaon headlight upgrade",
    "Delhi NCR car lighting",
  ],
  category: "Automotive",
  creator: site.name,
  publisher: site.name,
  formatDetection: { telephone: true, email: false, address: false },
  alternates: { canonical: "/" },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 },
  },
  other: {
    "geo.region": "IN-HR",
    "geo.placename": site.city,
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: site.name,
    title,
    description: site.description,
    url: "/",
  },
  twitter: { card: "summary_large_image", title, description: site.description },
};

export const viewport: Viewport = {
  themeColor: "#0d0d0e",
};

const businessData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: site.name,
      inLanguage: "en-IN",
      publisher: { "@id": `${siteUrl}/#business` },
    },
    {
      "@type": "AutoRepair",
      "@id": `${siteUrl}/#business`,
      name: site.name,
      description: site.description,
      slogan: site.motto,
      url: siteUrl,
      logo: `${siteUrl}/apple-icon.png`,
      image: `${siteUrl}/opengraph-image`,
      telephone: site.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: site.city,
        addressRegion: site.region,
        addressCountry: site.country,
      },
      areaServed: [
        { "@type": "City", name: site.city },
        { "@type": "Place", name: "Delhi NCR" },
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Car lighting upgrades",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.name, description: service.summary },
        })),
      },
      sameAs: [site.instagram.url, site.facebook.url],
    },
    {
      "@type": "FAQPage",
      "@id": `${siteUrl}/#faq`,
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.a },
      })),
    },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN">
      <body>
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData).replace(/</g, "\\u003c") }}
        />
        <Tracking />
        <Script id="eazbot-config" strategy="afterInteractive">
          {`window.eazbotConfig = { ndid: "74aada2e-3e12-4101-a935-abfad0382e3d", hid: "94927264" };`}
        </Script>
        <Script src="https://cb-script.dyq28lyxrazm2.amplifyapp.com/widget/lead-chatbot.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
