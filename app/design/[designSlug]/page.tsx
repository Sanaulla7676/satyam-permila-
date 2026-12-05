import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { PageShell } from "@/components/page-shell"
import { AddToSelectionButton } from "@/components/add-to-selection-button"
import { DesignCard } from "@/components/design-card"
import { Button } from "@/components/ui/button"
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

type Props = { params: Promise<{ designSlug: string }> }

export function generateStaticParams() {
  return allDesigns.map((d) => ({ designSlug: d.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { designSlug } = await params
  const design = getDesign(designSlug)
  if (!design) return {}
  return {
    title: `${design.title} (${design.id}) — Satyam Mehndi Arts`,
    description: `${design.coverage} mehendi design ${design.id} by Satyam Mehndi Arts, Bengaluru. Add it to your selection and enquire on WhatsApp.`,
  }
}

export default async function DesignPage({ params }: Props) {
  const { designSlug } = await params
  const design = getDesign(designSlug)
  if (!design) notFound()

  const category = getCategoryOf(design)
  const siblings = designsInCategory(design.categoryId)
  const index = siblings.findIndex((d) => d.id === design.id)
  const related = [...siblings.slice(index + 1), ...siblings.slice(0, index)].slice(0, 4)
  const enquiry = buildWhatsAppUrl(
    `Hello ${BUSINESS_NAME},\nI would like to enquire about design ${design.id} - ${design.title}.\nPlease share your availability and quotation.`,
  )

  return (
    <PageShell eyebrow={category?.title ?? "Design"} title={design.title}>
      <Breadcrumb className="mb-10 justify-center flex">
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
          <BreadcrumbItem>
            <BreadcrumbPage>{design.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-start">
        <div className="bg-muted rounded-3xl overflow-hidden border border-border/50 shadow-lg shadow-primary/5">
          <img src={design.mainImage} alt={design.alt} data-fly-source={design.id} className="w-full max-h-[80vh] object-contain" />
        </div>

        <div className="bg-card rounded-3xl border border-border/50 shadow-lg shadow-primary/5 p-6 lg:p-8">
          <dl className="space-y-4 text-sm mb-8">
            <div className="flex justify-between gap-6 border-b border-border/30 pb-4">
              <dt className="text-muted-foreground">Design ID</dt>
              <dd className="text-foreground font-medium">{design.id}</dd>
            </div>
            <div className="flex justify-between gap-6 border-b border-border/30 pb-4">
              <dt className="text-muted-foreground">Category</dt>
              <dd className="text-foreground font-medium">{category?.title}</dd>
            </div>
            <div className="flex justify-between gap-6 border-b border-border/30 pb-4">
              <dt className="text-muted-foreground">Coverage</dt>
              <dd className="text-foreground font-medium">{design.coverage}</dd>
            </div>
            <div className="flex justify-between gap-6">
              <dt className="text-muted-foreground">Price</dt>
              <dd className="text-foreground font-medium">{design.priceLabel}</dd>
            </div>
          </dl>
          <div className="flex flex-col sm:flex-row gap-4">
            <AddToSelectionButton designId={design.id} className="py-5 sm:flex-1" />
            <Button asChild variant="outline" className="rounded-full py-5 sm:flex-1">
              <a href={enquiry} target="_blank" rel="noopener noreferrer">
                Enquire on WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <div className="mt-20 lg:mt-28">
          <h2 className="font-serif text-2xl md:text-3xl text-foreground text-center mb-10 font-light">
            More from {category?.title}
          </h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {related.map((d) => (
              <DesignCard key={d.id} design={d} />
            ))}
          </div>
        </div>
      )}
    </PageShell>
  )
}