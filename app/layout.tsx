import type React from "react"
import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/sonner"
import { JsonLd } from "@/components/json-ld"
import { SelectionProvider } from "@/lib/selection"
import { SITE_ADDRESS, SITE_ALT_NAME, SITE_NAME, SITE_PHONE, SITE_URL, absoluteUrl } from "@/lib/site"
import "./globals.css"

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
})

const TITLE = "Satyam Mehndi Arts — Mehendi Designer in Bengaluru"
const DESCRIPTION =
  "Bridal, front-hand, back-hand and feet mehendi designs by Satyam Mehndi Arts (Parmila Mehandi Art), Rajajinagar, Bengaluru. Enquire on WhatsApp."

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "mehndi designer in Bengaluru",
    "mehendi artist Rajajinagar",
    "bridal mehndi Bengaluru",
    "mehndi designs",
    "Satyam Mehndi Arts",
  ],
  openGraph: {
    type: "website",
    siteName: SITE_NAME,
    locale: "en_IN",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/og-share.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: ["/images/og-share.jpg"],
  },
  robots: { index: true, follow: true },
  icons: {
    icon: [
      { url: "/favicon.ico?v=3", sizes: "16x16 32x32 48x48", type: "image/x-icon" },
      { url: "/icon.svg?v=3", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico?v=3",
    apple: [{ url: "/apple-icon.png?v=3", sizes: "180x180", type: "image/png" }],
  },
}

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
}

const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": absoluteUrl("/#business"),
  name: SITE_NAME,
  alternateName: SITE_ALT_NAME,
  description: DESCRIPTION,
  url: absoluteUrl("/"),
  image: absoluteUrl("/images/og-share.jpg"),
  logo: absoluteUrl("/images/satyam-mehndi-logo.webp"),
  telephone: SITE_PHONE,
  address: {
    "@type": "PostalAddress",
    streetAddress: SITE_ADDRESS.street,
    addressLocality: SITE_ADDRESS.city,
    addressRegion: SITE_ADDRESS.region,
    postalCode: SITE_ADDRESS.postalCode,
    addressCountry: SITE_ADDRESS.country,
  },
  areaServed: { "@type": "City", name: "Bengaluru" },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} font-sans antialiased`}>
        <noscript>
          <style>{".reveal{opacity:1!important}"}</style>
        </noscript>
        <JsonLd data={localBusiness} />
        <SelectionProvider>{children}</SelectionProvider>
        <Toaster />
        <Analytics />
      </body>
    </html>
  )
}
