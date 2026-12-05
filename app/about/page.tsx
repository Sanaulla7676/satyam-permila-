import type { Metadata } from "next"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { PageShell } from "@/components/page-shell"

export const metadata: Metadata = {
  title: "About — Satyam Mehndi Arts",
  description: "Satyam Mehndi Arts, also known as Parmila Mehandi Art, is based in Rajajinagar, Bengaluru.",
}

export default function AboutPage() {
  return (
    <PageShell
      eyebrow="About the Artist"
      title="Satyam Mehndi Arts"
      description="Also known as Parmila Mehandi Art, based in Rajajinagar, Bengaluru."
    >
      <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div className="rounded-3xl overflow-hidden border border-border/50 shadow-lg shadow-primary/5 bg-muted">
          <img
            src="/images/mission-background.jpg"
            alt="A selection of mehendi designs from the portfolio"
            loading="lazy"
            className="w-full h-full object-cover"
          />
        </div>
        <div className="bg-card rounded-3xl border border-border/50 shadow-lg shadow-primary/5 p-6 lg:p-10">
          <h2 className="font-serif text-2xl md:text-3xl text-foreground mb-5">Designs for weddings and celebrations</h2>
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              Browse bridal, feet and hand mehendi references from the collection. Each design has its own reference ID, so you can share the exact styles you prefer.
            </p>
            <p>
              Add your favourites to My Mehendi Selection, include your event details and continue to WhatsApp to ask about availability and a quotation.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-4 mt-8">
            <Button asChild className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
              <Link href="/designs">Browse Designs</Link>
            </Button>
            <Button asChild variant="outline" className="rounded-full">
              <Link href="/contact">Contact the Artist</Link>
            </Button>
          </div>
        </div>
      </div>
    </PageShell>
  )
}
