import type { Metadata, Viewport } from "next";
import { ReactNode } from "react";

import { MouseGlow } from "@/components/animations/mouse-glow";
import { Providers } from "@/components/providers";
import { siteConfig } from "@/lib/constants";

import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "ExplainMyCode AI | Your AI Code Architect",
    template: "%s | ExplainMyCode AI",
  },
  description: siteConfig.description,
  applicationName: siteConfig.name,
  keywords: [
    "AI code review",
    "repository analysis",
    "architecture intelligence",
    "technical debt",
    "AI developer tools",
    "production readiness",
  ],
  authors: [{ name: "ExplainMyCode AI" }],
  creator: "ExplainMyCode AI",
  openGraph: {
    title: "ExplainMyCode AI",
    description: siteConfig.description,
    url: siteConfig.url,
    siteName: siteConfig.name,
    type: "website",
    images: [
      {
        url: "/og.svg",
        width: 1200,
        height: 630,
        alt: "ExplainMyCode AI architecture intelligence dashboard",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "ExplainMyCode AI",
    description: siteConfig.description,
    images: ["/og.svg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#14213D",
  colorScheme: "light",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  const softwareSchema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: siteConfig.name,
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Web",
    description: siteConfig.description,
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
  };

  return (
    <html lang="en">
      <head>
        <link rel="manifest" href="/manifest.json" />
        <link rel="apple-touch-icon" href="/favicon.svg" />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="ExplainMyCode" />
      </head>
      <body>
        <Providers>
          <MouseGlow />
          {children}
        </Providers>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchema) }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `if('serviceWorker' in navigator){window.addEventListener('load',()=>navigator.serviceWorker.register('/sw.js'))}`
          }}
        />
      </body>
    </html>
  );
}
