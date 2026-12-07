import type { Metadata } from "next"
import Link from "next/link"
import { PageShell } from "@/components/page-shell"
import { ContentTable, OnThisPage, RelatedPageLinks } from "@/components/seo-editorial"
import { FaqList } from "@/components/faq-list"
import { JsonLd } from "@/components/json-ld"
import { siteFaqs } from "@/lib/seo-content"
import { absoluteUrl } from "@/lib/site"

export const metadata: Metadata = {
  title: "Mehndi FAQs: Prices, Booking, Designs & Aftercare",
  description: "Answers to common mehndi questions about Satyam Mehndi Arts, Bengaluru: package prices, design selection, booking, stain development and skin safety.",
  alternates: { canonical: "/faq" },
  openGraph: {
    type: "website",
    title: "Mehndi FAQs | Satyam Mehndi Arts",
    description: "Find answers about mehndi packages, booking, designs, stain development and aftercare.",
    url: absoluteUrl("/faq"),
  },
}

const faqMap = {
  caption: "Find the answer for your question",
  headers: ["What you need to know", "Start with", "Next step"],
  rows: [
    ["Booking, dates and location", "How to book and what details to share", "Send the event date, time and Bengaluru locality"],
    ["Price and package coverage", "₹299, ₹499, ₹3,100 and ₹3,500 package pages", "Confirm application area, number of sides and people"],
    ["Choosing a design", "Occasion and style collections", "Save design IDs and send your references"],
    ["Stain development and aftercare", "Mehndi preparation and aftercare guide", "Follow paste-specific instructions from the artist"],
    ["Black henna and skin concerns", "The skin-safety section of the guide", "Ask about ingredients and disclose previous reactions"],
  ],
}

export default function FaqPage() {
  const bookingFaqs = siteFaqs.slice(0, 2)
  const priceFaqs = siteFaqs.slice(2, 5)
  const stainFaqs = siteFaqs.slice(5)

  const pageUrl = absoluteUrl("/faq")
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": pageUrl, url: pageUrl, name: "Mehndi Frequently Asked Questions", description: "Answers about mehndi designs, packages, booking and aftercare.", inLanguage: "en-IN" },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "FAQ", item: pageUrl },
      ] },
    ],
  }

  return (
    <PageShell
      eyebrow="A little clarity before you book"
      title="Mehndi Questions, Answered"
      description="Straightforward answers about designs, package prices, appointment planning, stain development and skin safety at Satyam Mehndi Arts."
    >
      <JsonLd data={jsonLd} />
      <OnThisPage items={[
        { id: "booking-questions", label: "Booking and location" },
        { id: "price-questions", label: "Prices and designs" },
        { id: "stain-questions", label: "Stain and safety" },
        { id: "more-help", label: "More help" },
      ]} />
      <div className="mx-auto max-w-4xl">
        <ContentTable table={faqMap} />
      </div>

      <section id="booking-questions" className="mx-auto mt-14 max-w-4xl scroll-mt-28 sm:mt-20">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Appointments</p>
        <h2 className="mt-2 font-serif text-2xl font-light text-foreground sm:text-3xl">Booking and location</h2>
        <div className="mt-6"><FaqList faqs={bookingFaqs} /></div>
      </section>

      <section id="price-questions" className="mx-auto mt-14 max-w-4xl scroll-mt-28 sm:mt-20">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Design selection</p>
        <h2 className="mt-2 font-serif text-2xl font-light text-foreground sm:text-3xl">Prices, packages and choosing designs</h2>
        <div className="mt-6"><FaqList faqs={priceFaqs} /></div>
      </section>

      <section id="stain-questions" className="mx-auto mt-14 max-w-4xl scroll-mt-28 sm:mt-20">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Before and after application</p>
        <h2 className="mt-2 font-serif text-2xl font-light text-foreground sm:text-3xl">Stain development and skin safety</h2>
        <div className="mt-6"><FaqList faqs={stainFaqs} /></div>
      </section>

      <section id="more-help" className="mt-14 rounded-3xl border border-border/70 bg-card p-5 sm:mt-20 sm:p-8">
        <h2 className="font-serif text-2xl font-light text-foreground sm:text-3xl">Need an answer for your event?</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-muted-foreground">Send the date, locality, number of people and any design references. The artist can confirm the practical details that depend on your specific booking.</p>
        <div className="mt-5 flex flex-col gap-3 sm:flex-row">
          <Link href="/contact" className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Contact the artist</Link>
          <Link href="/mehndi-guide" className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-6 text-sm font-semibold text-foreground transition-colors hover:bg-muted">Read the mehndi guide</Link>
        </div>
      </section>

      <RelatedPageLinks links={[
        { label: "Browse all mehndi occasions", href: "/#occasions" },
        { label: "Compare the four packages", href: "/#pricing" },
        { label: "See all design collections", href: "/designs" },
        { label: "Get in touch on the Contact page", href: "/contact" },
      ]} />
    </PageShell>
  )
}
