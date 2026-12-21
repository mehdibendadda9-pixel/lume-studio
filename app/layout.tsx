import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://lume-studio-sala-40a1.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "LUME STUDIO — Independent Creative Agency",
    template: "%s — LUME STUDIO",
  },
  description:
    "LUME STUDIO is an independent creative agency shaping distinctive brands, websites and digital experiences.",
  keywords: ["LUME STUDIO", "creative agency", "brand identity", "web design", "digital experiences", "art direction"],
  alternates: { canonical: "/" },
  openGraph: {
    title: "LUME STUDIO — Independent Creative Agency",
    description: "Distinctive brands, websites and digital experiences.",
    url: siteUrl,
    siteName: "LUME STUDIO",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "LUME STUDIO — Independent Creative Agency",
    description: "Distinctive brands, websites and digital experiences.",
  },
  icons: {
    icon: "/lume-mark.webp",
    shortcut: "/lume-mark.webp",
    apple: "/lume-mark.webp",
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "LUME STUDIO",
  url: siteUrl,
  logo: `${siteUrl}/lume-mark.webp`,
  description: "Independent creative agency shaping distinctive brands, websites and digital experiences.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        {children}
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </body>
    </html>
  );
}
