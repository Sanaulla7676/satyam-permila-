import type { Metadata } from "next"
import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { PricingSection } from "@/components/pricing-section"
import { OccasionsSection } from "@/components/occasions-section"
import { ProductSection } from "@/components/product-section"
import { StylesSection } from "@/components/styles-section"
import { ProblemSolutionSection } from "@/components/problem-solution-section"
import { ClassesSection } from "@/components/classes-section"
import { ScienceSection } from "@/components/science-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FaqSection } from "@/components/faq-section"
import { MissionSection } from "@/components/mission-section"
import { Footer } from "@/components/footer"
import { absoluteUrl, SITE_NAME } from "@/lib/site"

export const metadata: Metadata = {
  title: "Mehndi Designs in Rajajinagar, Bengaluru | Satyam Mehndi Arts",
  description: "Explore bridal, festival, engagement and celebration mehndi designs by Satyam Mehndi Arts in Rajajinagar, Bengaluru. Compare packages and enquire on WhatsApp.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    title: "Mehndi Designs in Rajajinagar, Bengaluru | Satyam Mehndi Arts",
    description: "Browse mehndi designs for weddings, festivals and celebrations in Bengaluru. View sample collections and enquire directly.",
    url: absoluteUrl("/"),
    siteName: SITE_NAME,
    images: ["/images/og-share.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Satyam Mehndi Arts | Mehndi Designs in Bengaluru",
    description: "Explore mehndi designs for weddings, festivals and celebrations in Bengaluru.",
    images: ["/images/og-share.jpg"],
  },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <PricingSection />
      <OccasionsSection />
      <ProductSection />
      <StylesSection />
      <ProblemSolutionSection />
      <ClassesSection />
      <ScienceSection />
      <TestimonialsSection />
      <FaqSection />
      <MissionSection />
      <Footer />
    </main>
  )
}
