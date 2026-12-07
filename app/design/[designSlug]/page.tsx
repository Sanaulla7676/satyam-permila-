import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageShell } from "@/components/page-shell"
import { AddToSelectionButton } from "@/components/add-to-selection-button"
import { DesignCard } from "@/components/design-card"
import { Button } from "@/components/ui/button"
import { JsonLd } from "@/components/json-ld"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/components/ui/breadcrumb"
import { allDesigns, designsInCategory, getCategoryOf, getDesign } from "@/lib/catalog"
import { BUSINESS_NAME, buildWhatsAppUrl } from "@/lib/whatsapp"
import { absoluteUrl } from "@/lib/site"

type Props = { params: Promise<{ designSlug: string }> }

export function generateStaticParams() {
  return allDesigns.map((design) => ({ designSlug: design.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { designSlug } = await params
  const design = getDesign(designSlug)
  if (!design) return { title: "Mehndi design not found" }

  const title = `${design.title} (${design.id}) Mehndi Design | Satyam Mehndi Arts`
  const description = `${design.coverage} mehndi design reference ${design.id} by Satyam Mehndi Arts, Bengaluru. View the image, save this design and enquire about availability.`
  const url = `/design/${design.slug}`

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      url: absoluteUrl(url),
      images: [{ url: design.mainImage, alt: design.alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [design.mainImage] },
  }
}

export default async function DesignPage({ params }: Props) {
  const { designSlug } = await params
  const design = getDesign(designSlug)
  if (!design) notFound()

  const category = getCategoryOf(design)
  const siblings = designsInCategory(design.categoryId)
  const index = siblings.findIndex((item) => item.id === design.id)
  const related = [...siblings.slice(index + 1), ...siblings.slice(0, index)].slice(0, 4)
  const enquiry = buildWhatsAppUrl(
    `Hello ${BUSINESS_NAME},\nI would like to enquire about design ${design.id} - ${design.title}.\nPlease share your availability and quotation.`,
  )
  const pageUrl = absoluteUrl(`/design/${design.slug}`)
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": pageUrl, url: pageUrl, name: design.title, description: `${design.coverage} mehndi design reference ${design.id} by Satyam Mehndi Arts, Bengaluru.`, primaryImageOfPage: absoluteUrl(design.mainImage), inLanguage: "en-IN" },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Designs", item: absoluteUrl("/designs") },
        ...(category ? [{ "@type": "ListItem", position: 3, name: category.title, item: absoluteUrl(category.id.startsWith("package-") ? `/packages/${category.slug}` : `/designs/${category.slug}`) }] : []),
        { "@type": "ListItem", position: category ? 4 : 3, name: design.title, item: pageUrl },
      ] },
    ],
  }

  return (
    <PageShell eyebrow={category?.title ?? "Design"} title={design.title} description={`Design reference ${design.id} · ${design.coverage}`}>
      <JsonLd data={jsonLd} />
      <Breadcrumb className="mb-10 flex justify-center">
        <BreadcrumbList>
          <BreadcrumbItem><BreadcrumbLink asChild><Link href="/">Home</Link></BreadcrumbLink></BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbLink asChild><Link href="/designs">Designs</Link></BreadcrumbLink></BreadcrumbItem>
          {category && (
            <>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href={category.id.startsWith("package-") ? `/packages/${category.slug}` : `/designs/${category.slug}`}>{category.title}</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
            </>
          )}
          <BreadcrumbSeparator />
          <BreadcrumbItem><BreadcrumbPage>{design.title}</BreadcrumbPage></BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="overflow-hidden rounded-3xl border border-border/50 bg-muted shadow-lg shadow-primary/5">
          <img src={design.mainImage} alt={design.alt} data-fly-source={design.id} className="max-h-[80vh] w-full object-contain" />
        </div>

        <div className="rounded-3xl border border-border/50 bg-card p-6 shadow-lg shadow-primary/5 lg:p-8">
          <h2 className="mb-6 font-serif text-2xl font-light text-foreground">Design details</h2>
          <dl className="mb-8 space-y-4 text-sm">
            <div className="flex justify-between gap-6 border-b border-border/30 pb-4"><dt className="text-muted-foreground">Design ID</dt><dd className="font-medium text-foreground">{design.id}</dd></div>
            <div className="flex justify-between gap-6 border-b border-border/30 pb-4"><dt className="text-muted-foreground">Category</dt><dd className="font-medium text-foreground">{category?.title}</dd></div>
            <div className="flex justify-between gap-6 border-b border-border/30 pb-4"><dt className="text-muted-foreground">Coverage</dt><dd className="font-medium text-foreground">{design.coverage}</dd></div>
            <div className="flex justify-between gap-6"><dt className="text-muted-foreground">Price reference</dt><dd className="font-medium text-foreground">{design.priceLabel}</dd></div>
          </dl>
          <div className="flex flex-col gap-4 sm:flex-row">
            <AddToSelectionButton designId={design.id} className="py-5 sm:flex-1" />
            <Button asChild variant="outline" className="rounded-full py-5 sm:flex-1"><a href={enquiry} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a></Button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 lg:mt-28" aria-labelledby="related-design-heading">
          <h2 id="related-design-heading" className="mb-10 text-center font-serif text-2xl font-light text-foreground md:text-3xl">More from {category?.title}</h2>
          <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
            {related.map((item) => <DesignCard key={item.id} design={item} />)}
          </div>
        </section>
      )}
    </PageShell>
  )
}
