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
import { JsonLd } from "@/components/json-ld"
import { faqJsonLd } from "@/components/faq-list"
import { homeFaqs } from "@/lib/home-faqs"

export const metadata: Metadata = {
  alternates: { canonical: "/" },
}

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <JsonLd data={{ "@context": "https://schema.org", ...faqJsonLd(homeFaqs) }} />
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
