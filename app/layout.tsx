import type React from "react"
import type { Metadata } from "next"
import { Geist, Geist_Mono } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import "./globals.css"

const _geist = Geist({ subsets: ["latin"] })
const _geistMono = Geist_Mono({ subsets: ["latin"] })

export const metadata: Metadata = {
  title: "Lickety Split 662 | Handyman DeSoto Marshall Tate Tunica Benton Coahoma",
  description:
    "Fast. Reliable. Done Right. Lickety Split 662 provides professional handyman services across 6 Mississippi Delta counties. Same-day service, flat-rate pricing, 100% satisfaction guarantee.",
  generator: "v0.app",
  openGraph: {
    title: "Lickety Split 662 | Professional Handyman Services",
    description:
      "Fast. Reliable. Done Right. Expert handyman services in DeSoto, Marshall, Tate, Tunica, Benton, and Coahoma counties.",
    type: "website",
    url: "https://licketysplit662.com",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-touch-icon.png",
  },
}

// <CHANGE> Added JSON-LD LocalBusiness schema for SEO
const structuredData = {
  "@context": "https://schema.org/",
  "@type": "LocalBusiness",
  name: "Lickety Split 662",
  image: "/images/lickety-removebg-preview.png",
  description: "Professional handyman services available same-day across 6 Mississippi Delta counties",
  address: {
    "@type": "PostalAddress",
    addressRegion: "MS",
    addressCountry: "US",
  },
  telephone: "662-980-2609",
  email: "licketysplit662@gmail.com",
  areaServed: ["Benton", "Coahoma", "DeSoto", "Marshall", "Tate", "Tunica"],
  priceRange: "$$",
  url: "https://licketysplit662.com",
  serviceType: ["Home Repairs", "Furniture Assembly", "Plumbing", "Electrical Work", "Painting"],
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body className={`font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
