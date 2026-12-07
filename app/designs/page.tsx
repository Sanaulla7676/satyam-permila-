import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { DesignsBrowser } from "@/components/designs-browser"
import { OnThisPage, RelatedPageLinks } from "@/components/seo-editorial"

export const metadata: Metadata = {
  title: "Mehndi Designs in Bengaluru: Browse All Styles | Satyam Mehndi Arts",
  description: "Browse mehndi designs in Bengaluru by coverage and style, including bridal, feet, back-hand, Arabic, floral, simple and traditional collections.",
  alternates: { canonical: "/designs" },
}

export default function DesignsPage() {
  return (
    <PageShell
      eyebrow="The Design Library"
      title="Browse Mehndi Designs in Bengaluru"
      description="Explore bridal, hand, feet and style collections. Search by reference ID, compare designs and save favourites before enquiring."
    >
      <OnThisPage items={[
        { id: "design-browser", label: "Search designs" },
        { id: "design-help", label: "How to choose" },
      ]} />
      <section id="design-browser" className="scroll-mt-28" aria-label="Mehndi design browser">
        <DesignsBrowser />
      </section>
      <section id="design-help" className="mt-14 scroll-mt-28 rounded-3xl border border-border/70 bg-card p-5 sm:mt-20 sm:p-8">
        <h2 className="font-serif text-2xl font-light text-foreground sm:text-3xl">How to choose a mehndi design</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          <div><h3 className="font-semibold text-foreground">Choose a placement</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Compare front hand, back hand, full-hand, arm and feet collections.</p></div>
          <div><h3 className="font-semibold text-foreground">Compare a style</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Browse Arabic, floral, simple and traditional motifs before saving favourites.</p></div>
          <div><h3 className="font-semibold text-foreground">Save and enquire</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">Use the design ID when you contact the artist about your date and coverage.</p></div>
        </div>
      </section>
      <RelatedPageLinks links={[
        { label: "Browse occasion collections", href: "/#occasions" },
        { label: "Compare mehndi packages", href: "/#pricing" },
        { label: "Read the mehndi preparation guide", href: "/mehndi-guide" },
        { label: "Contact the artist", href: "/contact" },
      ]} />
    </PageShell>
  )
}
