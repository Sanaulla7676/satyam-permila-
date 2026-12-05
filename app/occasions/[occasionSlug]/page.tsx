import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { DesignCard } from "@/components/design-card"
import { Reveal } from "@/components/reveal"
import { occasions, getOccasion } from "@/lib/occasion-data"
import { SITE_NAME } from "@/lib/site"

type Props = { params: Promise<{ occasionSlug: string }> }

export function generateStaticParams() {
  return occasions.map((occasion) => ({ occasionSlug: occasion.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { occasionSlug } = await params
  const occasion = getOccasion(occasionSlug)
  if (!occasion) return { title: "Occasion not found" }

  const description = `Browse ${occasion.count} ${occasion.title.toLowerCase()} mehendi designs by ${SITE_NAME} in Bengaluru. Add your favourites to the cart and enquire on WhatsApp.`
  return {
    title: `${occasion.title} Mehendi Designs in Bengaluru | ${SITE_NAME}`,
    description,
    alternates: { canonical: `/occasions/${occasion.slug}` },
    openGraph: {
      type: "website",
      title: `${occasion.title} Mehendi Designs | ${SITE_NAME}`,
      description,
      images: [{ url: occasion.image, alt: occasion.alt }],
    },
  }
}

export default async function OccasionPage({ params }: Props) {
  const { occasionSlug } = await params
  const occasion = getOccasion(occasionSlug)
  if (!occasion) notFound()

  return (
    <PageShell
      eyebrow={`${occasion.kicker} · ${occasion.count} designs`}
      title={occasion.title}
      description={occasion.description}
    >
      <div className="mb-8 flex flex-col gap-3 border-b border-border/60 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#86868B]">
            {occasion.collectionTitle}
          </p>
          <h2 className="mt-1 font-serif text-2xl font-semibold tracking-[-0.035em] text-foreground sm:text-3xl">
            {occasion.count} designs to explore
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

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {occasion.designs.map((design, index) => (
          <Reveal key={design.id} delay={(index % 8) * 0.035}>
            <DesignCard design={design} />
          </Reveal>
        ))}
      </div>

      <div className="mt-12 rounded-[1.5rem] border border-border/70 bg-card px-5 py-8 text-center sm:px-8">
        <p className="text-sm text-muted-foreground">
          Choose your favourites and add them to your cart. You can review all selected designs together before sending your enquiry.
        </p>
      </div>
    </PageShell>
  )
}
