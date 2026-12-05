import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"

export const metadata: Metadata = {
  title: "Terms of Service — Satyam Mehndi Arts",
  description: "Terms for using the Satyam Mehndi Arts website, design references, enquiries and quotations.",
  alternates: { canonical: "/terms" },
}

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Terms of Service"
      description="Please read these terms before using this website or sending an enquiry."
      updated="December 2026"
      sections={[
        {
          heading: "Using this website",
          body: (
            <p>
              This website lets you browse mehndi design references, save them to My Mehendi Selection and send an
              enquiry to Satyam Mehndi Arts on WhatsApp. By using it you agree to these terms.
            </p>
          ),
        },
        {
          heading: "Designs are references",
          body: (
            <p>
              Designs are shown as references to help you choose a style. Each person&apos;s skin, the paste and the
              time available affect how a design turns out, so the finished result may differ in detail and colour
              from the photo.
            </p>
          ),
        },
        {
          heading: "Enquiries, quotes and bookings",
          body: (
            <p>
              Sending an enquiry is not a confirmed booking. Prices are shared as a quotation after you enquire, and a
              booking is confirmed only when we agree availability, price and event details with you on WhatsApp.
            </p>
          ),
        },
        {
          heading: "Images and content",
          body: (
            <p>
              The content of this website is provided for your personal browsing and enquiry. Please do not copy or
              republish it without permission.
            </p>
          ),
        },
        {
          heading: "Changes",
          body: (
            <p>
              We may update the website, the designs shown and these terms from time to time. The date at the top of
              this page shows when they were last changed.
            </p>
          ),
        },
      ]}
    />
  )
}