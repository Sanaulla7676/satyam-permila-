import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { ContentTable, EditorialSections, OnThisPage, PageFaqs, PrimaryCallToAction, RelatedPageLinks } from "@/components/seo-editorial"
import { JsonLd } from "@/components/json-ld"
import { occasions } from "@/lib/occasion-data"
import { absoluteUrl, SITE_NAME } from "@/lib/site"
import { buildWhatsAppUrl } from "@/lib/whatsapp"
import type { Faq } from "@/lib/collections"

export const metadata: Metadata = {
  title: "Mehndi Designs for Every Occasion in Bengaluru | Satyam Mehndi Arts",
  description: "Browse five Satyam Mehndi Arts occasion collections in Bengaluru: Bridal & Wedding, Baby Shower, Engagement & Sangeet, Festivals & Pooja and Family Celebrations.",
  alternates: { canonical: "/occasions" },
  openGraph: { type: "website", title: "Mehndi Designs for Every Occasion | Satyam Mehndi Arts", description: "Find occasion-led mehndi artwork for weddings, baby showers, festivals and family celebrations in Bengaluru.", url: absoluteUrl("/occasions"), siteName: SITE_NAME, images: ["/images/og-share.jpg"] },
}

const occasionTable = {
  caption: "Explore the five occasion collections",
  headers: ["Occasion", "Available references", "Collection focus"],
  rows: occasions.map((occasion) => [occasion.title, `${occasion.count} ${occasion.count === 1 ? "design" : "designs"}`, occasion.description]),
  note: "The sample counts describe the artwork currently shown in each collection. Custom requests, application coverage and appointment details are confirmed with the artist.",
}

const sections = [
  {
    id: "choosing-an-occasion",
    title: "Choose a collection that matches your celebration",
    paragraphs: [
      "Start with the event rather than scrolling through every design at random. Bridal and wedding references help you compare fuller and more coordinated layouts. Baby Shower gathers personalised Godh Bharai and celebration artwork. Engagement & Sangeet focuses on pre-wedding functions, while Festivals & Pooja and Family Celebrations bring together references for other meaningful occasions.",
      "These categories are starting points for discovery, not rigid design rules. You can still share a reference from another collection and ask whether its motifs can be adapted for your event.",
    ],
  },
  {
    id: "using-artwork-references",
    title: "How to use the artwork references",
    paragraphs: [
      "Open a collection and compare the full images, placement and density of the patterns. Select the individual design to view its reference details, then save the reference ID or add it to My Mehendi Selection. This makes it easier to discuss the exact artwork you have in mind.",
      "When combining references, explain what you like about each one. For example, you may prefer the floral border from one image and the central motif from another. The artist can confirm what can be combined and how it affects the time and final quotation.",
    ],
    bullets: ["Save the design IDs rather than sending only a general style name", "Mention the specific motif, border or coverage you want to discuss", "Share custom theme artwork before the appointment is finalised", "Confirm any personal names, dates or other details before application"],
  },
  {
    id: "planning-your-appointment",
    title: "Plan your mehndi appointment around the event",
    paragraphs: [
      "Share the date, venue locality and the time you need to be ready. Explain whether the design is for one person or a group and identify the areas you want covered. These details affect the practical plan and allow the artist to confirm whether the request can be accommodated.",
      "For weddings and larger celebrations, enquire once the event schedule is known. For festivals and smaller gatherings, share your preferred date and timing early enough to check availability. Do not assume that a design image alone confirms a booking or a final price.",
    ],
  },
]

const faqs: Faq[] = [
  { q: "Which occasion categories are available?", a: "The five published collections are Bridal & Wedding, Baby Shower, Engagement & Sangeet, Festivals & Pooja, and Family Celebrations. Each opens a dedicated page with artwork references and planning information." },
  { q: "Can I use a design from one occasion for another event?", a: "You can share any design reference you like, even if it appears under a different occasion. The artist can discuss whether the pattern can be adapted to your requested coverage and event." },
  { q: "Are baby shower and Godh Bharai designs included?", a: "Yes. The Baby Shower collection includes personalised celebration references. Share the theme or custom artwork idea before booking so the artist can confirm what is possible." },
  { q: "How do I share the artwork I like?", a: "Open the design page, note its reference ID or add it to My Mehendi Selection. Send the references with your event date, location and preferred coverage." },
  { q: "How do I check availability and price?", a: "Contact the artist with the date, time, venue locality, number of people and requested coverage. The artist will confirm availability and the final quotation directly." },
]

export default function OccasionsPage() {
  const pageUrl = absoluteUrl("/occasions")
  const enquiryUrl = buildWhatsAppUrl(`Hello ${SITE_NAME}, I would like to enquire about mehndi for my occasion. I can share the event date, location and design references.`)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": pageUrl, url: pageUrl, name: "Mehndi Designs for Every Occasion in Bengaluru", description: "Five occasion-led mehndi artwork collections from Satyam Mehndi Arts.", inLanguage: "en-IN", mainEntity: { "@type": "ItemList", itemListElement: occasions.map((occasion, index) => ({ "@type": "ListItem", position: index + 1, name: occasion.title, url: absoluteUrl(`/occasions/${occasion.slug}`) })) } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Occasions", item: pageUrl }] },
    ],
  }

  return (
    <PageShell eyebrow="Occasion-led artwork collections" title="Mehndi Designs for Every Occasion in Bengaluru" description="Explore all five occasion collections, compare real artwork references and open a dedicated guide for your celebration.">
      <JsonLd data={jsonLd} />
      <OnThisPage items={[
        { id: "occasion-collections", label: "All occasions" },
        { id: "occasion-comparison", label: "Collection overview" },
        { id: "choosing-an-occasion", label: "Choose an occasion" },
        { id: "using-artwork-references", label: "Use artwork references" },
        { id: "planning-your-appointment", label: "Plan your appointment" },
        { id: "faqs", label: "FAQs" },
      ]} />
      <section id="occasion-collections" className="scroll-mt-28" aria-labelledby="occasion-collections-heading">
        <div className="mb-6"><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Five ways to explore</p><h2 id="occasion-collections-heading" className="mt-2 font-serif text-2xl font-light text-foreground sm:text-3xl">Find the right artwork collection</h2></div>
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {occasions.map((occasion) => (
            <article key={occasion.slug} className="group min-w-0 overflow-hidden rounded-[1.5rem] border border-border/70 bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
              <Link href={`/occasions/${occasion.slug}`} aria-label={`Explore ${occasion.title} mehndi designs`} className="relative block aspect-[4/3] overflow-hidden bg-muted">
                <Image src={occasion.image} alt={occasion.alt} fill sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </Link>
              <div className="p-5 sm:p-6">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-secondary">{occasion.kicker}</p>
                <h3 className="mt-2 font-serif text-2xl text-foreground">{occasion.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{occasion.description}</p>
                <div className="mt-5 flex items-center justify-between gap-3 border-t border-border/60 pt-4">
                  <span className="text-xs tabular-nums text-muted-foreground">{occasion.count} {occasion.count === 1 ? "design" : "designs"}</span>
                  <Link href={`/occasions/${occasion.slug}`} className="inline-flex min-h-11 items-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Explore collection <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <div id="occasion-comparison" className="scroll-mt-28"><ContentTable table={occasionTable} /></div>
      <EditorialSections sections={sections} />
      <PageFaqs faqs={faqs} title="Occasion and artwork questions" />
      <PrimaryCallToAction title="Have an occasion in mind?" description="Share your event date, Bengaluru locality, preferred coverage and the artwork references you like. The artist can confirm availability and the final quotation." href={enquiryUrl} label="Enquire on WhatsApp" />
      <RelatedPageLinks links={[
        { label: "Compare all mehndi prices and packages", href: "/pricing" },
        { label: "Browse every artwork reference", href: "/designs" },
        { label: "Read the preparation and aftercare guide", href: "/mehndi-guide" },
        { label: "Contact Satyam Mehndi Arts", href: "/contact" },
      ]} />
    </PageShell>
  )
}
