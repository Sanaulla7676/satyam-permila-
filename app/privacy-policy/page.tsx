import type { Metadata } from "next"
import { LegalPage } from "@/components/legal-page"
import { SITE_ADDRESS_LINE, SITE_PHONE_DISPLAY } from "@/lib/site"

export const metadata: Metadata = {
  title: "Privacy Policy — Satyam Mehndi Arts",
  description: "How Satyam Mehndi Arts handles your information: your selection stays in your browser and enquiries go through WhatsApp.",
  alternates: { canonical: "/privacy-policy" },
}

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      eyebrow="Legal"
      title="Privacy Policy"
      description="What this website stores, what it shares and the choices you have."
      updated="December 2026"
      sections={[
        {
          heading: "Who we are",
          body: (
            <p>
              This website is run by Satyam Mehndi Arts (also known as Parmila Mehandi Art), {SITE_ADDRESS_LINE}. You
              can reach us on {SITE_PHONE_DISPLAY}.
            </p>
          ),
        },
        {
          heading: "Your selection",
          body: (
            <p>
              When you add a design to My Mehendi Selection, only the design ID is saved, in your own browser. It is
              not sent to us or stored on a server, and it stays on your device until you remove the design, clear your
              selection or clear your browser data. No account is needed.
            </p>
          ),
        },
        {
          heading: "The checkout form",
          body: (
            <p>
              The details you type into the checkout form (name, phone, event details and notes) are kept in your
              browser&apos;s memory only while the form is open. They are used to prepare a WhatsApp message on your
              device and are not saved by this website. We receive only what you choose to send to us on WhatsApp.
            </p>
          ),
        },
        {
          heading: "Analytics",
          body: (
            <p>
              This website uses Vercel Web Analytics to count page views and understand which pages are visited. It
              provides aggregated statistics and does not use cookies to track you across other websites.
            </p>
          ),
        },
        {
          heading: "WhatsApp and other services",
          body: (
            <p>
              When you continue to WhatsApp, you leave this website and your message is handled by WhatsApp under its
              own terms and privacy policy. The same applies to Google Maps if you open directions to our studio.
            </p>
          ),
        },
        {
          heading: "Your choices and contact",
          body: (
            <p>
              You can clear your selection from the cart at any time, or clear your browser&apos;s site data to remove
              it. If you have questions about this policy or about messages you have sent us, call or message us on{" "}
              {SITE_PHONE_DISPLAY}.
            </p>
          ),
        },
      ]}
    />
  )
}