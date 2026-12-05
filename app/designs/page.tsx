import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { DesignsBrowser } from "@/components/designs-browser"

export const metadata: Metadata = {
  title: "Mehendi Designs — Satyam Mehndi Arts",
  description: "Browse bridal, feet and back-hand mehendi designs by Satyam Mehndi Arts, Rajajinagar, Bengaluru.",
}

export default function DesignsPage() {
  return (
    <PageShell
      eyebrow="Our Designs"
      title="Browse all designs"
      description="Add the designs you love to your selection, then send them to us on WhatsApp."
    >
      <DesignsBrowser />
    </PageShell>
  )
}