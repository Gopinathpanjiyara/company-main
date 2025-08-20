import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { baseMetadata } from "./metadata";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  ...baseMetadata,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="canonical" href={process.env.NEXT_PUBLIC_SITE_URL || "https://scarflow.com"} />
        {/* Structured data for organization */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Organization",
              "name": "Scarflow",
              "url": process.env.NEXT_PUBLIC_SITE_URL || "https://scarflow.com",
              "logo": `${process.env.NEXT_PUBLIC_SITE_URL || "https://scarflow.com"}/web-app-manifest-512x512.png`,
              "description": "Enterprise-grade cybersecurity solutions to protect your business from evolving threats.",
              "address": {
                "@type": "PostalAddress",
                "streetAddress": "123 Security Avenue",
                "addressLocality": "Cyber City",
                "addressRegion": "CS",
                "postalCode": "54321",
                "addressCountry": "US"
              },
              "contactPoint": {
                "@type": "ContactPoint",
                "telephone": "+91 73709 08539",
                "contactType": "customer service",
                "email": "support@scarflow.in"
              },
              "sameAs": [
                "https://twitter.com/scarflow",
                "https://linkedin.com/company/scarflow",
                "https://github.com/scarflow"
              ]
            })
          }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased font-sans`}
      >
        {children}
      </body>
    </html>
  );
}
