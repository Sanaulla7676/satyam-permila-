import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { SITE_ADDRESS_LINE, SITE_ALT_NAME, SITE_NAME, SITE_PHONE_DISPLAY } from "@/lib/site"

export const metadata: Metadata = {
  title: "Legal Notice — Satyam Mehndi Arts",
  description: "Business details for Satyam Mehndi Arts (Parmila Mehandi Art), Rajajinagar, Bengaluru.",
  alternates: { canonical: "/legal-notice" },
}

export default function LegalNoticePage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Legal Notice"
      description="Who operates this website and how to contact us."
      updated="December 2026"
      sections={[
        {
          heading: "Website operator",
          body: (
            <p>
              {SITE_NAME}, also known as {SITE_ALT_NAME}.
            </p>
          ),
        },
        {
          heading: "Address",
          body: <p>{SITE_ADDRESS_LINE}</p>,
        },
        {
          heading: "Contact",
          body: (
            <p>
              Phone and WhatsApp: {SITE_PHONE_DISPLAY}. Enquiries are handled directly by phone or WhatsApp.
            </p>
          ),
        },
        {
          heading: "Content",
          body: (
            <p>
              We take care to keep the information on this website accurate, but designs, availability and quotations
              are confirmed only through direct conversation with us.
            </p>
          ),
        },
      ]}
    />
  )
}