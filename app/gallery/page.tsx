import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { DesignsBrowser } from "@/components/designs-browser"

export const metadata: Metadata = {
  title: "Mehendi Gallery — Satyam Mehndi Arts",
  description: "Browse mehendi design references by category and save your favourites to My Mehendi Selection.",
}

export default function GalleryPage() {
  return (
    <PageShell
      eyebrow="Our Work"
      title="Mehendi Gallery"
      description="Explore the design collection, filter by category and open a design to see it in more detail."
    >
      <DesignsBrowser />
    </PageShell>
  )
}
