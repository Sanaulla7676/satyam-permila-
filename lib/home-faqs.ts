import type { Faq } from "@/lib/collections"
import { SITE_ADDRESS_LINE, SITE_PHONE_DISPLAY } from "@/lib/site"

const rupee = "\u20B9"

export const homeFaqs: Faq[] = [
  {
    q: "How do I book mehndi with Satyam Mehndi Arts?",
    a: "Browse the designs, add your favourites to My Mehendi Selection and press Checkout. Fill in your event details and continue to WhatsApp. We will confirm availability and share a quote.",
  },
  {
    q: "How much does mehndi cost?",
    a: `The listed packages are ${rupee}299, ${rupee}499, ${rupee}3,100 and ${rupee}3,500. Open a package to browse its matching design samples. Confirm the included coverage, event date, travel and any customisation with the artist before booking.`,
  },
  {
    q: "Can I choose a design that is not in the gallery?",
    a: "Yes. Send a reference photo on WhatsApp, or use the notes field at checkout to describe what you would like. We will confirm what can be done for your event.",
  },
  {
    q: "Which mehndi styles can I choose from?",
    a: "The gallery covers bridal, feet and back hand mehndi, as well as Arabic, floral and rose, simple and easy, full hand and arm, front hand and palm, traditional and mandala, and festival and engagement styles.",
  },
  {
    q: "How long does mehndi last, and how do I care for it?",
    a: "Mehndi typically lasts one to two weeks, depending on your skin and aftercare. Keep the paste on for as long as you can, scrape it off rather than washing it, and avoid water for the first several hours to help the stain develop.",
  },
  {
    q: "Where are you located?",
    a: `We are at ${SITE_ADDRESS_LINE}. You can also call us on ${SITE_PHONE_DISPLAY} or message us on WhatsApp.`,
  },
]
