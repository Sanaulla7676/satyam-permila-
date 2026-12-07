import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { ContentTable, EditorialSections, OnThisPage, PageFaqs, RelatedPageLinks } from "@/components/seo-editorial"
import { JsonLd } from "@/components/json-ld"
import { formatPackagePrice, packageWhatsAppUrl, pricePackages } from "@/lib/pricing"
import { absoluteUrl, SITE_NAME } from "@/lib/site"
import type { Faq } from "@/lib/collections"

export const metadata: Metadata = {
  title: "Mehndi Prices & Packages in Bengaluru | Satyam Mehndi Arts",
  description: "Compare the four published Satyam Mehndi Arts mehndi packages in Bengaluru: Classic Mehendi, Detailed Mehendi, Bridal Signature and Custom Celebration. View sample artwork and enquire.",
  alternates: { canonical: "/pricing" },
  openGraph: { type: "website", title: "Mehndi Prices & Packages in Bengaluru | Satyam Mehndi Arts", description: "Compare listed package prices, view sample designs and confirm details before booking.", url: absoluteUrl("/pricing"), siteName: SITE_NAME, images: ["/images/og-share.jpg"] },
}

const pricingTable = {
  caption: "Compare the published mehndi packages",
  headers: ["Package", "Listed price", "Sample images", "Collection focus"],
  rows: pricePackages.map((item) => [item.title, formatPackagePrice(item.price), String(item.images.length), item.description]),
  note: "The listed prices and sample galleries are published for comparison. Exact coverage, sides, number of people, travel, customisation and appointment availability must be confirmed directly with the artist.",
}

const sections = [
  {
    id: "understanding-packages",
    title: "How to understand the four packages",
    paragraphs: [
      "The four package pages organise the artwork into distinct collections, from classic motifs and more detailed patterns to bridal and personalised celebration references. Use the descriptions and sample galleries to find the collection closest to the look you have in mind.",
      "A package title or sample photograph does not by itself define the exact application area. Before booking, confirm whether the quoted work covers one or both sides of the hands, how far the design extends, whether feet are included and how many people are covered.",
    ],
    bullets: ["Classic Mehendi: floral, mandala and traditional references", "Detailed Mehendi: richer motifs and more intricate patterns", "Bridal Signature: a wedding-focused collection of detailed bridal artwork", "Custom Celebration: personalised, theme-led references including baby-shower examples"],
  },
  {
    id: "choosing-a-package",
    title: "Choose by artwork, not only by price",
    paragraphs: [
      "Open the package gallery and compare the actual reference images before deciding. A lower or higher listed price is not a substitute for checking whether the visual style, coverage and timing match your event.",
      "Save the individual artwork references you like. Sharing two or three examples with the artist is more useful than sending a broad description such as detailed or simple, because it shows the motifs, density and overall finish you are considering.",
    ],
  },
  {
    id: "before-booking",
    title: "What to confirm before booking",
    paragraphs: [
      "Send the event date, required application time, venue locality, number of people and the exact coverage you want. Include saved design IDs or reference images, then ask the artist to confirm availability and the final quotation.",
      "If you need a custom motif or a coordinated group design, share that request before the appointment is confirmed. Custom artwork and additional coverage should be discussed directly rather than assumed to be included in a listed package.",
    ],
    bullets: ["Event date and the time you need to be ready", "Venue or Bengaluru locality, plus any travel requirement", "Front-hand, back-hand, forearm, feet or other requested coverage", "Number of people and any timing constraints", "Saved design IDs, artwork references or personal motifs"],
  },
]

const faqs: Faq[] = [
  { q: "What mehndi packages are listed by Satyam Mehndi Arts?", a: "The published collections are Classic Mehendi at ₹299, Detailed Mehendi at ₹499, Bridal Signature at ₹3,100 and Custom Celebration at ₹3,500. Open each package page to view its sample artwork and confirm exact coverage with the artist." },
  { q: "Do the listed package prices guarantee a particular coverage?", a: "No. The pages show the supplied package prices and sample collections, but exact sides, application area, arm or feet coverage, number of people and travel requirements should be confirmed directly before booking." },
  { q: "Can I choose a design from the package gallery?", a: "Yes. Browse the gallery, open the individual design page and save the design ID or share the reference image with the artist. The artist can confirm whether the requested design and coverage fit the package." },
  { q: "Can I request custom or baby-shower artwork?", a: "The Custom Celebration collection includes baby-shower examples. Share the theme, wording or artwork reference before booking so the artist can discuss what can be created." },
  { q: "How do I get the final quotation?", a: "Send the package name, event date, location, number of people, preferred coverage and saved design references through the Contact page or WhatsApp. The artist can then confirm availability and the final price." },
]

export default function PricingPage() {
  const pageUrl = absoluteUrl("/pricing")
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "CollectionPage", "@id": pageUrl, url: pageUrl, name: "Mehndi Prices and Packages in Bengaluru", description: "Compare Satyam Mehndi Arts published package prices and artwork collections.", inLanguage: "en-IN", mainEntity: { "@type": "ItemList", itemListElement: pricePackages.map((item, index) => ({ "@type": "ListItem", position: index + 1, name: item.title, url: absoluteUrl(`/packages/${item.slug}`) })) } },
      { "@type": "BreadcrumbList", itemListElement: [{ "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") }, { "@type": "ListItem", position: 2, name: "Pricing", item: pageUrl }] },
    ],
  }

  return (
    <PageShell eyebrow="Prices · Packages · Artwork" title="Mehndi Prices & Packages in Bengaluru" description="Explore the four published Satyam Mehndi Arts packages, compare their sample artwork and understand what to confirm before booking.">
      <JsonLd data={jsonLd} />
      <OnThisPage items={[
        { id: "package-options", label: "All packages" },
        { id: "package-comparison", label: "Price comparison" },
        { id: "understanding-packages", label: "Understand packages" },
        { id: "choosing-a-package", label: "Choose a package" },
        { id: "before-booking", label: "Before booking" },
        { id: "faqs", label: "FAQs" },
      ]} />
      <section id="package-options" className="scroll-mt-28" aria-labelledby="package-options-heading">
        <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div><p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Explore the collections</p><h2 id="package-options-heading" className="mt-2 font-serif text-2xl font-light text-foreground sm:text-3xl">Four packages, four sample galleries</h2></div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground">Each package opens its own page with sample designs, a quick guide, answers and enquiry links.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 min-[520px]:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {pricePackages.map((item) => (
            <article key={item.id} className={`group flex min-w-0 flex-col overflow-hidden rounded-[1.4rem] border bg-card shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg ${item.featured ? "border-secondary/60" : "border-border/70"}`}>
              <Link href={`/packages/${item.slug}`} aria-label={`Open ${item.title} package details`} className="relative block aspect-[4/3] overflow-hidden bg-muted">
                <Image src={item.cover} alt={`${item.title} mehndi artwork example`} fill sizes="(max-width: 519px) 100vw, (max-width: 1279px) 50vw, 25vw" className="object-cover transition-transform duration-700 group-hover:scale-[1.04]" />
              </Link>
              <div className="flex flex-1 flex-col p-4 sm:p-5">
                <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-secondary">{item.eyebrow}</p>
                <h3 className="mt-2 font-serif text-xl text-foreground sm:text-2xl">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted-foreground">{item.description}</p>
                <div className="mt-4 flex items-end justify-between gap-3 border-t border-border/60 pt-4">
                  <span className="font-serif text-3xl font-medium tabular-nums text-foreground">{formatPackagePrice(item.price)}</span>
                  <span className="text-right text-[10px] leading-4 text-muted-foreground">{item.images.length} sample images</span>
                </div>
                <p className="mt-2 text-xs leading-5 text-muted-foreground">{item.note}</p>
                <div className="mt-auto grid grid-cols-1 gap-2 pt-5">
                  <Link href={`/packages/${item.slug}`} className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-border px-3 text-xs font-semibold text-foreground transition-colors hover:border-primary/40 hover:bg-muted">View package details <ArrowUpRight className="h-3.5 w-3.5" /></Link>
                  <a href={packageWhatsAppUrl(item)} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center justify-center rounded-full bg-primary px-3 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Enquire on WhatsApp</a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <div id="package-comparison" className="scroll-mt-28"><ContentTable table={pricingTable} /></div>
      <EditorialSections sections={sections} />
      <PageFaqs faqs={faqs} title="Pricing and package questions" />
      <RelatedPageLinks links={[
        { label: "Explore all five occasion collections", href: "/occasions" },
        { label: "Browse the full mehndi design library", href: "/designs" },
        { label: "Read the mehndi preparation and aftercare guide", href: "/mehndi-guide" },
        { label: "Contact the artist about your event", href: "/contact" },
      ]} />
    </PageShell>
  )
}
