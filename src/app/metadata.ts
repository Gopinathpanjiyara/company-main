import type { Metadata } from "next";

// Base metadata that will be used across the site
export const baseMetadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || "https://scarflow.com"),
  title: {
    template: "%s | Scarflow",
    default: "Scarflow | Enterprise-Grade Cybersecurity Solutions",
  },
  description: "Protect your business with Scarflow's enterprise-grade cybersecurity solutions. Expert security services to defend against evolving digital threats.",
  keywords: [
    "cybersecurity", 
    "information security", 
    "penetration testing", 
    "security consulting", 
    "vulnerability assessment", 
    "cyber defense", 
    "security solutions"
  ],
  authors: [{ name: "Scarflow Security Team" }],
  creator: "Scarflow",
  publisher: "Scarflow",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/favicon-96x96.png", sizes: "96x96", type: "image/png" },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" },
    ],
    other: [
      { url: "/web-app-manifest-192x192.png", sizes: "192x192", type: "image/png" },
      { url: "/web-app-manifest-512x512.png", sizes: "512x512", type: "image/png" },
    ],
  },
  manifest: "/site.webmanifest",
  openGraph: {
    type: "website",
    siteName: "Scarflow",
    title: "Scarflow | Enterprise-Grade Cybersecurity Solutions",
    description: "Protect your business with Scarflow's enterprise-grade cybersecurity solutions. Expert security services to defend against evolving digital threats.",
    images: [
      {
        url: "/images/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Scarflow Cybersecurity",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Scarflow | Enterprise-Grade Cybersecurity Solutions",
    description: "Protect your business with Scarflow's enterprise-grade cybersecurity solutions. Expert security services to defend against evolving digital threats.",
    images: ["/images/twitter-image.jpg"],
    creator: "@scarflow",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
}; 