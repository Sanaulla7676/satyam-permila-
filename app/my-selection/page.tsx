import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { SelectionView } from "@/components/selection-view"

export const metadata: Metadata = {
  title: "My Mehendi Selection — Satyam Mehndi Arts",
  description: "Review your chosen mehendi designs and send your enquiry on WhatsApp.",
}

export default function MySelectionPage() {
  return (
    <PageShell
      eyebrow="Your Shortlist"
      title="My Mehendi Selection"
      description="Review the designs you picked, add your event details and continue to WhatsApp."
    >
      <SelectionView />
    </PageShell>
  )
}