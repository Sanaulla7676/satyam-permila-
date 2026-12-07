import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, Images } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { ContentTable, EditorialSections, OnThisPage, RelatedPageLinks } from "@/components/seo-editorial"
import { JsonLd } from "@/components/json-ld"
import { editorialArticles } from "@/lib/editorial-articles"
import { absoluteUrl, SITE_NAME } from "@/lib/site"

export const metadata: Metadata = {
  title: "Mehndi Journal, Guides & Artwork References | Satyam Mehndi Arts",
  description: "Read practical mehndi guides and browse artwork references from Satyam Mehndi Arts in Bengaluru. Explore preparation, stain development, aftercare, occasion collections and design galleries.",
  alternates: { canonical: "/articles" },
  openGraph: { type: "website", title: "Mehndi Journal & Artwork References | Satyam Mehndi Arts", description: "Practical mehndi articles, preparation advice and curated artwork references.", url: absoluteUrl("/articles"), siteName: SITE_NAME, images: ["/images/og-share.jpg"] },
}

const articleSections = [
  {
    id: "using-artwork",
    title: "Use the artwork library as a visual reference",
    paragraphs: [
      "The design library is organised so you can explore artwork by placement and style. Open an individual design to review its reference details, then save the design ID or add it to My Mehendi Selection. This gives you and the artist a clear image to discuss.",
      "You can also begin with one of the occasion collections if you already know the event. Bridal, baby shower, engagement, festival and family celebration pages bring together artwork and planning notes related to that type of occasion.",
    ],
  },
  {
    id: "new-editorial",
    title: "A growing journal of articles and artwork",
    paragraphs: [
      "This journal is the home for practical guides, occasion explainers and artwork stories. Each published article is listed with its own page, summary and relevant visual reference, so the library can grow without making the main navigation confusing.",
      "New material can cover preparation, stain development, aftercare, occasion planning or a particular artwork reference. The aim is to answer one useful question at a time and connect readers to the matching designs or occasion collection.",
    ],
    bullets: [
      "Preparation, stain development and aftercare guides",
      "Occasion-specific planning and design inspiration",
      "Artwork stories with reference IDs and placement notes",
      "New collection explainers and practical booking information",
    ],
  },
]

export default function ArticlesPage() {
  const pageUrl = absoluteUrl("/articles")
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": pageUrl,
        url: pageUrl,
        name: "Mehndi Journal, Guides and Artwork References",
        description: "Articles and practical guides from Satyam Mehndi Arts.",
        mainEntity: {
          "@type": "ItemList",
          itemListElement: editorialArticles.map((article, index) => ({
            "@type": "ListItem", position: index + 1, name: article.title, url: absoluteUrl(article.href),
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
          { "@type": "ListItem", position: 2, name: "Articles", item: pageUrl },
        ],
      },
    ],
  }

  return (
    <PageShell
      eyebrow="The Satyam Mehndi Arts journal"
      title="Mehndi Articles, Guides & Artwork References"
      description="Explore practical mehndi knowledge, event inspiration and a growing library of visual references to help you prepare and choose a design."
    >
      <JsonLd data={jsonLd} />
      <OnThisPage items={[
        { id: "published-articles", label: "Published articles" },
        { id: "artwork-library", label: "Artwork library" },
        { id: "using-artwork", label: "Use references" },
        { id: "new-editorial", label: "New articles" },
      ]} />

      <section id="published-articles" className="scroll-mt-28" aria-labelledby="published-articles-heading">
        <div className="mb-6">
          <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Read and learn</p>
          <h2 id="published-articles-heading" className="mt-2 font-serif text-2xl font-light text-foreground sm:text-3xl">Published guides</h2>
        </div>
        <div className="grid gap-5">
          {editorialArticles.map((article) => (
            <article key={article.slug} className="grid overflow-hidden rounded-[1.5rem] border border-border/70 bg-card shadow-sm md:grid-cols-[0.8fr_1.2fr]">
              <Link href={article.href} className="relative block aspect-[16/10] min-h-48 overflow-hidden bg-muted md:aspect-auto" aria-label={`Read ${article.title}`}>
                <Image src={article.image} alt={article.imageAlt} fill sizes="(max-width: 767px) 100vw, 40vw" className="object-cover transition-transform duration-700 hover:scale-[1.035]" />
              </Link>
              <div className="flex flex-col justify-center p-5 sm:p-8">
                <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">{article.category}</p>
                <h2 className="mt-3 font-serif text-2xl text-foreground sm:text-3xl">{article.title}</h2>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{article.excerpt}</p>
                <Link href={article.href} className="mt-6 inline-flex min-h-11 w-fit items-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90">Read the guide <ArrowUpRight className="h-3.5 w-3.5" /></Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="artwork-library" className="mt-12 scroll-mt-28 rounded-[1.5rem] border border-border/70 bg-card p-5 sm:mt-16 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Images className="h-5 w-5" /></div>
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Browse visual references</p>
            <h2 className="mt-2 font-serif text-2xl text-foreground sm:text-3xl">Explore the mehndi artwork library</h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-muted-foreground">Find designs by placement or style, open their individual reference pages and save the artwork you would like to discuss with the artist.</p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Link href="/designs" className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-primary px-5 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"><Images className="h-4 w-4" /> Browse all designs</Link>
              <Link href="/my-selection" className="inline-flex min-h-11 items-center justify-center rounded-full border border-border px-5 text-xs font-semibold text-foreground transition-colors hover:bg-muted">Open saved selection</Link>
            </div>
          </div>
        </div>
      </section>

      <ContentTable table={{
        caption: "Where to start",
        headers: ["What you are looking for", "Recommended section", "What you can do next"],
        rows: [
          ["How to prepare for mehndi", "Mehndi preparation and aftercare guide", "Read stain and skin-safety notes"],
          ["Artwork by placement or style", "Design library", "Open a design and save its reference ID"],
          ["Wedding, baby shower or festival ideas", "Occasion collections", "Compare event-specific designs"],
          ["Published prices and sample packages", "Pricing and packages", "Open a package page and confirm coverage"],
        ],
      }} />

      <div className="mx-auto mt-12 max-w-4xl"><EditorialSections sections={articleSections} /></div>
      <RelatedPageLinks links={[
        { label: "Browse all occasion collections", href: "/occasions" },
        { label: "Compare mehndi prices and packages", href: "/pricing" },
        { label: "Read the mehndi preparation guide", href: "/mehndi-guide" },
        { label: "Contact the artist", href: "/contact" },
      ]} />
    </PageShell>
  )
}
