import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { DesignCollectionGrid } from "@/components/design-collection-grid"
import { ContentTable, EditorialSections, OnThisPage, PageFaqs, PrimaryCallToAction, RelatedPageLinks } from "@/components/seo-editorial"
import { JsonLd } from "@/components/json-ld"
import { occasions, getOccasion } from "@/lib/occasion-data"
import { occasionSeoContent } from "@/lib/seo-content"
import { absoluteUrl, SITE_NAME } from "@/lib/site"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

type Props = { params: Promise<{ occasionSlug: string }> }

export function generateStaticParams() {
  return occasions.map((occasion) => ({ occasionSlug: occasion.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { occasionSlug } = await params
  const occasion = getOccasion(occasionSlug)
  const seo = occasionSeoContent[occasionSlug]
  if (!occasion || !seo) return { title: "Occasion not found" }

  return {
    title: seo.metaTitle,
    description: seo.metaDescription,
    alternates: { canonical: `/occasions/${occasion.slug}` },
    openGraph: {
      type: "website",
      title: seo.metaTitle,
      description: seo.metaDescription,
      url: absoluteUrl(`/occasions/${occasion.slug}`),
      siteName: SITE_NAME,
      images: [{ url: occasion.image, alt: occasion.alt }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.metaTitle,
      description: seo.metaDescription,
      images: [occasion.image],
    },
  }
}

export default async function OccasionPage({ params }: Props) {
  const { occasionSlug } = await params
  const occasion = getOccasion(occasionSlug)
  const seo = occasionSeoContent[occasionSlug]
  if (!occasion || !seo) notFound()

  const pageUrl = absoluteUrl(`/occasions/${occasion.slug}`)
  const enquiryUrl = buildWhatsAppUrl(
    `Hello ${SITE_NAME}, I would like to enquire about ${occasion.title.toLowerCase()} mehndi. My event date and location are ready to share.`,
  )
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": pageUrl,
        url: pageUrl,
        name: seo.h1,
        description: seo.metaDescription,
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: occasion.designs.length,
          itemListElement: occasion.designs.map((design, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: `${design.title} (${design.id})`,
            url: absoluteUrl(`/design/${design.slug}`),
            image: absoluteUrl(design.mainImage),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Occasions", item: absoluteUrl("/#occasions") },
          { "@type": "ListItem", position: 3, name: occasion.title, item: pageUrl },
        ],
      },
    ],
  }

  return (
    <PageShell
      eyebrow={`${occasion.title} · ${occasion.count} designs`}
      title={seo.h1}
      description={occasion.description}
    >
      <JsonLd data={jsonLd} />
      <div className="mx-auto max-w-4xl">
        <p className="text-sm leading-7 text-muted-foreground sm:text-base">{seo.intro}</p>
      </div>

      <OnThisPage items={[
        { id: "design-gallery", label: "Design gallery" },
        { id: "occasion-planning", label: "How to choose" },
        { id: "occasion-table", label: "Quick guide" },
        ...seo.sections.map((section) => ({ id: section.id, label: section.title })),
        { id: "faqs", label: "FAQs" },
      ]} />

      <section id="design-gallery" className="scroll-mt-28" aria-labelledby="occasion-gallery-heading">
        <div className="mb-7 flex flex-col gap-3 border-b border-border/60 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#86868B]">{occasion.collectionTitle}</p>
            <h2 id="occasion-gallery-heading" className="mt-1 font-serif text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl">
              Browse {occasion.count} {occasion.title.toLowerCase()} designs
            </h2>
          </div>
          <Link
            href="/#occasions"
            className="inline-flex min-h-10 w-fit items-center gap-2 text-sm font-medium text-secondary transition-colors hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" />
            All occasions
          </Link>
        </div>
        <DesignCollectionGrid designs={occasion.designs} />
      </section>

      <section id="occasion-planning" className="mt-12 scroll-mt-28 rounded-3xl border border-border/70 bg-card p-5 sm:mt-16 sm:p-8" aria-labelledby="occasion-planning-heading">
        <h2 id="occasion-planning-heading" className="font-serif text-2xl font-light text-foreground sm:text-3xl">How to choose a design for {occasion.title.toLowerCase()}</h2>
        <p className="mt-4 max-w-4xl text-sm leading-7 text-muted-foreground sm:text-base">
          Compare the coverage, detail and event timing before making a selection. Open an individual design to review its reference ID, then save your favourites so you can share the exact examples with the artist.
        </p>
        <div className="mt-5 grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl bg-muted/60 p-4">
            <h3 className="font-semibold text-foreground">1. Decide the coverage</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Choose the hand, side, wrist or arm area you want covered.</p>
          </div>
          <div className="rounded-2xl bg-muted/60 p-4">
            <h3 className="font-semibold text-foreground">2. Save the references</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Keep the design IDs and images that match your preferred style.</p>
          </div>
          <div className="rounded-2xl bg-muted/60 p-4">
            <h3 className="font-semibold text-foreground">3. Confirm the details</h3>
            <p className="mt-2 text-sm leading-6 text-muted-foreground">Share your date, location and coverage request for availability and a quote.</p>
          </div>
        </div>
      </section>

      <div id="occasion-table" className="scroll-mt-28">
        <ContentTable table={seo.table} />
      </div>

      <EditorialSections sections={seo.sections} />
      <PageFaqs faqs={seo.faqs} title={`${occasion.title} questions`} />
      <RelatedPageLinks links={seo.relatedPages} />
      <PrimaryCallToAction
        title={`Found a ${occasion.title.toLowerCase()} design you like?`}
        description="Share the design reference, event date, location and preferred coverage. The artist will confirm availability and the final quotation."
        href={enquiryUrl}
        label="Enquire on WhatsApp"
      />
    </PageShell>
  )
}
