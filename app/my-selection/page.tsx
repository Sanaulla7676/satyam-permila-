import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { SelectionView } from "@/components/selection-view"

export const metadata: Metadata = {
  title: "Your Mehendi Cart — Satyam Mehndi Arts",
  description: "Review your chosen mehendi designs and send your enquiry on WhatsApp.",
}

export default function MySelectionPage() {
  return (
    <PageShell
      eyebrow="Your Cart"
      title="Your Mehendi Cart"
      description="Review the designs you picked, add your event details and continue to WhatsApp."
    >
      <SelectionView />
    </PageShell>
  )
}
