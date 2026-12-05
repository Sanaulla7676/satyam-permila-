import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { MessageCircle } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { DesignCard } from "@/components/design-card"
import { CollectionNav } from "@/components/collection-nav"
import { CollectionTile } from "@/components/collection-tile"
import { FaqList, faqJsonLd } from "@/components/faq-list"
import { JsonLd } from "@/components/json-ld"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { collections, getCollection, getRelated } from "@/lib/collections"
import { SITE_NAME, absoluteUrl } from "@/lib/site"
import { buildWhatsAppUrl } from "@/lib/whatsapp"

type Props = { params: Promise<{ categorySlug: string }> }

export function generateStaticParams() {
  return collections.map((c) => ({ categorySlug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorySlug } = await params
  const collection = getCollection(categorySlug)
  if (!collection) return {}
  const title = `${collection.metaTitle} — ${SITE_NAME}`
  const url = `/designs/${collection.slug}`
  return {
    title,
    description: collection.metaDescription,
    keywords: collection.keywords,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description: collection.metaDescription,
      url,
      siteName: SITE_NAME,
      images: [{ url: collection.coverImage, alt: `${collection.title} designs` }],
    },
    twitter: { card: "summary_large_image", title, description: collection.metaDescription, images: [collection.coverImage] },
  }
}

export default async function CategoryPage({ params }: Props) {
  const { categorySlug } = await params
  const collection = getCollection(categorySlug)
  if (!collection) notFound()

  const related = getRelated(collection)
  const pageUrl = absoluteUrl(`/designs/${collection.slug}`)
  const enquiry = buildWhatsAppUrl(
    `Hello ${SITE_NAME}, I would like to enquire about ${collection.title.toLowerCase()} designs. Please share your availability and quotation.`,
  )

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": pageUrl,
        url: pageUrl,
        name: collection.h1,
        description: collection.metaDescription,
        inLanguage: "en-IN",
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: collection.designs.length,
          itemListElement: collection.designs.map((d, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: absoluteUrl(`/design/${d.slug}`),
            name: `${d.title} (${d.id})`,
            image: absoluteUrl(d.mainImage),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Designs", item: absoluteUrl("/designs") },
          { "@type": "ListItem", position: 3, name: collection.title, item: pageUrl },
        ],
      },
      faqJsonLd(collection.faqs),
    ],
  }

  return (
    <PageShell eyebrow={collection.eyebrow} title={collection.h1} description={collection.tagline}>
      <JsonLd data={jsonLd} />

      <Breadcrumb className="mb-8 justify-center flex">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/">Home</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbLink asChild>
              <Link href="/designs">Designs</Link>
            </BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{collection.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="mb-12">
        <CollectionNav activeSlug={collection.slug} />
      </div>

      {/* Gallery */}
      <section aria-labelledby="gallery-heading">
        <Reveal>
          <h2 id="gallery-heading" className="sr-only">
            {collection.designs.length} {collection.title} designs
          </h2>
        </Reveal>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {collection.designs.map((design, index) => (
            <Reveal key={design.id} delay={(index % 4) * 100}>
              <DesignCard design={design} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* About this style */}
      <section className="mt-24 lg:mt-32">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <Reveal>
            <div className="rounded-3xl overflow-hidden border border-border/50 shadow-lg shadow-primary/5 bg-muted">
              <img
                src={collection.coverImage}
                alt={`${collection.title} design by ${SITE_NAME}`}
                loading="lazy"
                className="w-full max-h-[640px] object-cover"
              />
            </div>
          </Reveal>
          <Reveal delay={200}>
            <div className="bg-card rounded-3xl border border-border/50 shadow-lg shadow-primary/5 p-6 lg:p-10">
              <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-5 font-normal">
                About {collection.title.toLowerCase()} designs
              </h2>
              <div className="space-y-5 text-muted-foreground leading-relaxed">
                {collection.intro.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <div className="mt-8">
                <p className="text-sm uppercase tracking-[0.2em] text-secondary font-medium mb-3">Popular searches</p>
                <ul className="flex flex-wrap gap-2">
                  {collection.searchTerms.map((term) => (
                    <li
                      key={term}
                      className="rounded-full border border-border/50 bg-background px-4 py-1.5 text-sm text-muted-foreground"
                    >
                      {term}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="mt-24 lg:mt-32 max-w-3xl mx-auto" aria-labelledby="faq-heading">
        <Reveal>
          <div className="text-center mb-10">
            <p className="text-sm uppercase tracking-[0.2em] text-secondary font-medium mb-4">Good to know</p>
            <h2 id="faq-heading" className="font-serif text-3xl md:text-4xl text-foreground font-light text-balance">
              {collection.title} questions
            </h2>
          </div>
        </Reveal>
        <FaqList faqs={collection.faqs} />
      </section>

      {/* Related categories */}
      {related.length > 0 && (
        <section className="mt-24 lg:mt-32" aria-labelledby="related-heading">
          <Reveal>
            <h2
              id="related-heading"
              className="font-serif text-2xl md:text-3xl text-foreground text-center mb-10 font-light"
            >
              More mehndi styles to explore
            </h2>
          </Reveal>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {related.map((c, index) => (
              <Reveal key={c.slug} delay={(index % 4) * 100}>
                <CollectionTile collection={c} />
              </Reveal>
            ))}
          </div>
        </section>
      )}

      {/* Call to action */}
      <Reveal className="mt-24 lg:mt-32">
        <div className="bg-primary text-primary-foreground rounded-[48px] px-6 py-14 lg:py-16 text-center">
          <h2 className="font-serif text-3xl md:text-4xl font-light text-balance mb-4">Found a design you love?</h2>
          <p className="text-primary-foreground/80 max-w-xl mx-auto leading-relaxed mb-8">
            Add it to My Mehendi Selection, or message us directly with the design ID, your event date and location.
            We will confirm availability and share a quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" className="bg-background text-foreground hover:bg-background/90 rounded-full px-8">
              <a href={enquiry} target="_blank" rel="noopener noreferrer">
                <MessageCircle className="mr-2 w-4 h-4" />
                Enquire on WhatsApp
              </a>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="rounded-full px-8 border-primary-foreground/30 bg-transparent text-primary-foreground hover:bg-primary-foreground/10 hover:text-primary-foreground"
            >
              <Link href="/designs">Browse all designs</Link>
            </Button>
          </div>
        </div>
      </Reveal>
    </PageShell>
  )
}
