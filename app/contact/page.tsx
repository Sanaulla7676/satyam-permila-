import type { Metadata } from "next"
import { MapPin, MessageCircle, Phone } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { Button } from "@/components/ui/button"
import { ContentTable, OnThisPage, PageFaqs, RelatedPageLinks } from "@/components/seo-editorial"
import { JsonLd } from "@/components/json-ld"
import { absoluteUrl, SITE_ADDRESS_LINE, SITE_PHONE, SITE_PHONE_DISPLAY, SITE_NAME } from "@/lib/site"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import type { Faq } from "@/lib/collections"

export const metadata: Metadata = {
  title: "Contact Satyam Mehndi Arts | Rajajinagar, Bengaluru",
  description: "Contact Satyam Mehndi Arts in Rajajinagar, Bengaluru to enquire about bridal, festival and celebration mehndi designs, package prices and appointments.",
  alternates: { canonical: "/contact" },
  openGraph: {
    type: "website",
    title: "Contact Satyam Mehndi Arts | Bengaluru",
    description: "Call, message or get directions to Satyam Mehndi Arts in Rajajinagar, Bengaluru.",
    url: absoluteUrl("/contact"),
  },
}

const enquiryFaqs: Faq[] = [
  { q: "What details should I send in my first enquiry?", a: "Share the occasion, date, preferred time, Bengaluru locality, number of people, preferred coverage and any saved design references. The artist can then check availability and explain the next steps." },
  { q: "Can I enquire about a specific package?", a: "Yes. Include the package name or price and the design references you prefer. Confirm exactly what coverage and number of people the package includes before booking." },
  { q: "Can I visit the Rajajinagar address without an appointment?", a: "Contact the artist first to confirm whether a visit or appointment is available at the listed address. Do not assume walk-in availability." },
  { q: "How do I share my saved design choices?", a: "Open the individual design pages, note the design IDs or add favourites to My Mehendi Selection, then send those references with your event details." },
]

const enquiryTable = {
  caption: "What to include in your mehndi enquiry",
  headers: ["Information", "What to send", "Why it helps"],
  rows: [
    ["Occasion and date", "Wedding, engagement, festival or family event plus the date", "Helps check availability and event-specific requirements"],
    ["Location and timing", "Venue or Bengaluru locality and the time you need to be ready", "Helps discuss the appointment plan"],
    ["Design preference", "Design IDs, saved images or a clear reference photo", "Makes the requested style easier to understand"],
    ["Coverage and group size", "Front/back hand, forearm, feet and number of people", "Allows the artist to confirm the actual scope and quotation"],
  ],
  note: "Share only the information needed to plan your appointment. Final coverage, availability and price are confirmed directly with the artist.",
}

export default function ContactPage() {
  const whatsappUrl = buildWhatsAppUrl("Hello Satyam Mehndi Arts, I would like to enquire about mehndi designs. My event date, location and preferred coverage are ready to share.")
  const directionsUrl = "https://www.google.com/maps/search/?api=1&query=56+Cross+12th+Main+Rd+3rd+Block+Rajajinagar+Bengaluru+Karnataka+560010"
  const pageUrl = absoluteUrl("/contact")
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ContactPage", "@id": pageUrl, url: pageUrl, name: `Contact ${SITE_NAME}`, mainEntity: { "@type": "LocalBusiness", "@id": absoluteUrl("/#business"), name: SITE_NAME, telephone: SITE_PHONE, address: { "@type": "PostalAddress", streetAddress: "56 Cross, 12th Main Rd, 3rd Block, Rajajinagar", addressLocality: "Bengaluru", addressRegion: "Karnataka", postalCode: "560010", addressCountry: "IN" } } },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Contact", item: pageUrl },
      ] },
    ],
  }

  return (
    <PageShell
      eyebrow="Get in Touch"
      title="Contact Satyam Mehndi Arts in Bengaluru"
      description="Share your event date, location and the mehndi designs you like. Enquiries are handled directly by phone or WhatsApp."
    >
      <JsonLd data={jsonLd} />
      <OnThisPage items={[
        { id: "contact-options", label: "Contact details" },
        { id: "enquiry-checklist", label: "Enquiry checklist" },
        { id: "contact-faqs", label: "Contact FAQs" },
      ]} />

      <section id="contact-options" className="scroll-mt-28" aria-label="Contact options">
        <div className="grid gap-6 md:grid-cols-3">
          <article className="rounded-3xl border border-border/50 bg-card p-6 shadow-lg shadow-primary/5 lg:p-8">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Phone className="h-5 w-5" /></div>
            <h2 className="mb-3 font-serif text-xl text-foreground">Call</h2>
            <p className="mb-6 text-muted-foreground">{SITE_PHONE_DISPLAY}</p>
            <Button asChild variant="outline" className="w-full rounded-full"><a href={`tel:${SITE_PHONE}`}>Call the Artist</a></Button>
          </article>
          <article className="rounded-3xl border border-border/50 bg-card p-6 shadow-lg shadow-primary/5 lg:p-8">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><MessageCircle className="h-5 w-5" /></div>
            <h2 className="mb-3 font-serif text-xl text-foreground">WhatsApp</h2>
            <p className="mb-6 text-muted-foreground">Send an enquiry about your occasion, package and preferred designs.</p>
            <Button asChild className="w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"><a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp</a></Button>
          </article>
          <article className="rounded-3xl border border-border/50 bg-card p-6 shadow-lg shadow-primary/5 lg:p-8">
            <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-primary/10 text-primary"><MapPin className="h-5 w-5" /></div>
            <h2 className="mb-3 font-serif text-xl text-foreground">Location</h2>
            <p className="mb-6 leading-relaxed text-muted-foreground">{SITE_ADDRESS_LINE}</p>
            <Button asChild variant="outline" className="w-full rounded-full"><a href={directionsUrl} target="_blank" rel="noopener noreferrer">Get Directions</a></Button>
          </article>
        </div>
      </section>

      <div id="enquiry-checklist" className="scroll-mt-28 mt-12 sm:mt-16">
        <ContentTable table={enquiryTable} />
      </div>

      <section id="contact-faqs" className="mx-auto mt-14 max-w-4xl scroll-mt-28 sm:mt-20">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Before you message</p>
        <h2 className="mt-2 font-serif text-2xl font-light text-foreground sm:text-3xl">Contact and booking questions</h2>
        <div className="mt-6"><PageFaqs faqs={enquiryFaqs} title="Useful details before you enquire" /></div>
      </section>

      <RelatedPageLinks links={[
        { label: "Browse bridal and wedding mehndi", href: "/occasions/bridal-wedding" },
        { label: "View all four price packages", href: "/#pricing" },
        { label: "Choose a mehndi design", href: "/designs" },
        { label: "Read preparation and aftercare advice", href: "/mehndi-guide" },
      ]} />
    </PageShell>
  )
}
