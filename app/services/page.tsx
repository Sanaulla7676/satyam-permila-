import type { Metadata } from "next"
import { Button } from "@/components/ui/button"
import { PageShell } from "@/components/page-shell"
import { publishedCategories } from "@/lib/catalog"
import { BUSINESS_NAME, buildWhatsAppUrl } from "@/lib/whatsapp"

export const metadata: Metadata = {
  title: "Mehendi Services — Satyam Mehndi Arts",
  description: "Explore bridal, feet and back-hand mehendi collections by Satyam Mehndi Arts in Rajajinagar, Bengaluru.",
}

export default function ServicesPage() {
  return (
    <PageShell
      eyebrow="Our Services"
      title="Mehendi for your occasion"
      description="Explore the available design collections, choose the styles you like and enquire about availability and a quotation."
    >
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
        {publishedCategories.map((category) => {
          const enquiry = buildWhatsAppUrl(
            `Hello ${BUSINESS_NAME}, I would like to enquire about ${category.title.toLowerCase()}. Please share your availability and quotation.`,
          )

          return (
            <article
              key={category.id}
              className="bg-card rounded-3xl overflow-hidden border border-border/50 shadow-lg shadow-primary/5 transition-all duration-500"
            >
              <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                <img
                  src={category.coverImage}
                  alt={`${category.title} mehendi design`}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-6 lg:p-8">
                <h2 className="font-serif text-2xl text-foreground mb-3">{category.title}</h2>
                <p className="text-muted-foreground leading-relaxed mb-5">{category.description}</p>
                <p className="text-sm text-muted-foreground mb-6">Enquire for a quote</p>
                <div className="flex flex-col gap-3">
                  <Button asChild className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                    <a href={enquiry} target="_blank" rel="noopener noreferrer">Enquire on WhatsApp</a>
                  </Button>
                  <Button asChild variant="outline" className="rounded-full">
                    <a href={`/designs/${category.slug}`}>Explore designs</a>
                  </Button>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </PageShell>
  )
}
