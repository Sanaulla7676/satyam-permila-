import type { Metadata } from "next"
import { PageShell } from "@/components/page-shell"
import { ContentTable, EditorialSections, OnThisPage, PageFaqs, RelatedPageLinks } from "@/components/seo-editorial"
import { JsonLd } from "@/components/json-ld"
import { absoluteUrl, SITE_NAME } from "@/lib/site"
import type { Faq } from "@/lib/collections"

export const metadata: Metadata = {
  title: "Mehndi Preparation & Aftercare Guide | Satyam Mehndi Arts",
  description: "Learn how to prepare your hands for mehndi, how the stain develops, what warmth can and cannot do, and how to avoid unsafe black henna.",
  alternates: { canonical: "/mehndi-guide" },
  openGraph: {
    type: "article",
    title: "Mehndi Preparation & Aftercare Guide | Satyam Mehndi Arts",
    description: "Practical, research-informed advice on henna stain development, preparation, aftercare and skin safety.",
    url: absoluteUrl("/mehndi-guide"),
    images: ["/images/og-share.jpg"],
  },
}

const faqs: Faq[] = [
  { q: "What temperature should my hands be before applying mehndi?", a: "There is no established universal hand-temperature target in degrees Celsius for a good stain. Keep your skin comfortably warm and dry; do not use direct flames, heaters or very hot water to force a darker result." },
  { q: "Why does mehndi look orange after the paste is removed?", a: "The fresh stain commonly appears orange or orange-brown. It can deepen over the next day or two as the dye develops and oxidises." },
  { q: "How long does mehndi take to reach its deeper colour?", a: "The colour may continue to deepen for around 24 to 48 hours, but the exact result varies with the henna paste, application, skin and aftercare." },
  { q: "Should I wash the paste off with water?", a: "Follow the artist's instructions for the specific paste. Many artists advise letting the paste dry and gently scraping it away rather than immediately washing it, but the artist's product-specific directions should take priority." },
  { q: "Why are palms often darker than other areas?", a: "The skin on palms and soles has a thicker outer layer, which can take up more henna dye. Skin and application differences also affect the final shade." },
  { q: "Is black henna safe?", a: "Do not assume that a product marketed as black henna is natural henna. Black henna may contain PPD, a hair-dye ingredient associated with serious skin reactions. Ask about ingredients and avoid PPD-containing products for skin application." },
  { q: "Can I guarantee a very dark stain?", a: "No. Stain depth varies between people and depends on the paste, application conditions, skin and aftercare. A responsible artist should not promise an identical shade for everyone." },
]

const researchTable = {
  caption: "Henna stain facts at a glance",
  headers: ["Question", "What the evidence says", "Practical takeaway"],
  rows: [
    ["Why is the fresh stain orange?", "Henna's dye can first appear orange or orange-brown and deepen after application.", "Do not judge the final shade immediately after paste removal."],
    ["When does the colour deepen?", "A technical explainer describes further darkening over roughly the next 48 hours as oxidation continues.", "Allow time for the stain to develop before judging the result."],
    ["What hand temperature is best?", "There is no established, universal hand-temperature number in °C for clients to target.", "Keep hands comfortable; do not apply direct heat or very hot water."],
    ["Why can palms look darker?", "Palms and soles have a thicker outer skin layer and can take up more dye.", "Different parts of the same hand may stain differently."],
    ["What about black henna?", "The US FDA warns that products called black henna may contain PPD, which can cause dangerous skin reactions.", "Ask about ingredients and avoid PPD-containing products on skin."],
  ],
  note: "Research findings explain general behaviour, not a guaranteed result for every person or every paste. Timing and aftercare should be confirmed with the artist.",
}

const sections = [
  {
    id: "stain-basics",
    title: "How mehndi stain develops",
    paragraphs: [
      "Henna contains a plant dye called lawsone. When henna paste is applied, the dye stains the outer layer of the skin. The fresh mark often looks orange or orange-brown; the colour can deepen over the following day or two as the stain develops.",
      "A deeper-looking result is not determined by one trick. Henna quality, paste preparation, how the design is applied, the skin area and individual skin differences all matter. The palms and soles can appear darker than other areas because their outer skin layer is thicker.",
    ],
    bullets: ["Fresh stain may look orange at first", "The shade can deepen over roughly 24–48 hours", "Palms and soles may stain more deeply than thinner skin areas", "Results vary; no shade can be guaranteed"],
  },
  {
    id: "hand-temperature",
    title: "What temperature should your hands be?",
    paragraphs: [
      "There is no reliable universal hand-temperature target in degrees Celsius that clients should reach before applying mehndi. Scientific and technical sources describe temperature as one factor that can influence henna chemistry or stain appearance, but they do not establish a safe client-facing temperature range.",
      "The practical advice is simple: let your hands remain comfortably warm and dry. Do not hold them over a flame, use a heater close to the skin or apply very hot water in an attempt to force a darker stain. Excessive heat can injure skin and is not a sensible shortcut.",
    ],
  },
  {
    id: "before-appointment",
    title: "How to prepare your hands before an appointment",
    paragraphs: [
      "Arrive with clean, dry skin at the area where the design will be applied. Avoid leaving a heavy layer of lotion, cream or oil on the application area immediately beforehand unless the artist has specifically instructed you to use a product.",
      "If you have had a previous reaction to henna, hair dye or a temporary tattoo, tell the artist before the appointment. Do not hide a known sensitivity just to keep the booking moving.",
    ],
    bullets: ["Wash the application area and dry it completely", "Keep lotion and oil off the area immediately before application unless instructed", "Remove jewellery that could get in the way", "Share known skin sensitivities or previous reactions before the session"],
  },
  {
    id: "aftercare",
    title: "Aftercare: what to do once the paste is on",
    paragraphs: [
      "Follow the artist's instructions for the specific paste and design. Many traditional application routines ask clients to leave the paste in place until it has dried and then gently scrape it away instead of immediately washing it off. The recommended time can vary with the paste, weather and application area.",
      "After paste removal, protect the design from unnecessary rubbing and follow the artist's advice about water, bathing and moisturising. Avoid using harsh household chemicals or abrasive scrubbing on the fresh stain. No aftercare routine can guarantee a specific final colour.",
    ],
    bullets: ["Follow the artist's paste-specific removal instructions", "Avoid rubbing or scrubbing the fresh design", "Ask when it is appropriate to wash or moisturise the area", "Allow the stain time to develop before judging the shade"],
  },
  {
    id: "skin-safety",
    title: "Natural henna, black henna and skin safety",
    paragraphs: [
      "Natural henna usually leaves an orange, reddish-brown or brown stain. Products marketed as black henna may contain p-phenylenediamine (PPD), a chemical used in some hair dyes. The US Food and Drug Administration warns that PPD can cause dangerous skin reactions and is not permitted in cosmetics intended to be applied to skin in the United States.",
      "Ask the artist what is in the paste rather than relying on labels such as natural, herbal or instant. If you experience burning, swelling, blistering or a spreading rash, remove the product if it is still present and seek medical advice promptly. Severe or rapidly worsening symptoms need urgent medical attention.",
    ],
    bullets: ["Ask for ingredient information before application", "Avoid products containing PPD for skin application", "Do not apply henna to broken or irritated skin", "Stop if you notice burning or an unusual reaction and seek appropriate medical advice"],
  },
]

export default function MehndiGuidePage() {
  const pageUrl = absoluteUrl("/mehndi-guide")
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "WebPage", "@id": pageUrl, url: pageUrl, name: "Mehndi Preparation & Aftercare Guide", description: "Research-informed guidance on henna stain development, preparation and skin safety.", inLanguage: "en-IN" },
      { "@type": "BreadcrumbList", itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: absoluteUrl("/") },
        { "@type": "ListItem", position: 2, name: "Mehndi guide", item: pageUrl },
      ] },
    ],
  }

  return (
    <PageShell
      eyebrow="The Mehndi Knowledge Guide"
      title="Mehndi Preparation, Stain Development & Aftercare"
      description="Understand how henna stain develops, how to prepare your hands, what warmth can and cannot do, and which skin-safety questions to ask before application."
    >
      <JsonLd data={jsonLd} />
      <OnThisPage items={[
        { id: "stain-basics", label: "How stain develops" },
        { id: "hand-temperature", label: "Hand temperature" },
        { id: "before-appointment", label: "Before your appointment" },
        { id: "aftercare", label: "Aftercare" },
        { id: "skin-safety", label: "Skin safety" },
        { id: "research-sources", label: "Research sources" },
        { id: "faqs", label: "FAQs" },
      ]} />
      <div className="mx-auto max-w-4xl">
        <ContentTable table={researchTable} />
      </div>
      <EditorialSections sections={sections} />

      <section id="research-sources" className="mt-14 scroll-mt-28 border-t border-border/60 pt-10 sm:mt-20" aria-labelledby="research-sources-heading">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Further reading</p>
        <h2 id="research-sources-heading" className="mt-2 font-serif text-2xl font-light text-foreground sm:text-3xl">Research and safety references</h2>
        <ul className="mt-5 space-y-3 text-sm leading-6 text-muted-foreground">
          <li><a className="font-medium text-primary underline-offset-4 hover:underline" href="https://cen.acs.org/articles/84/i6/Henna.html" target="_blank" rel="noopener noreferrer">Chemical & Engineering News: What’s that stuff? Henna</a> — a technical explainer on lawsone, staining and colour development.</li>
          <li><a className="font-medium text-primary underline-offset-4 hover:underline" href="https://www.fda.gov/cosmetics/cosmetic-products/temporary-tattoos-hennamehndi-and-black-henna-fact-sheet" target="_blank" rel="noopener noreferrer">US FDA: Temporary Tattoos, Henna/Mehndi and Black Henna</a> — safety information about products marketed as black henna and PPD.</li>
          <li><a className="font-medium text-primary underline-offset-4 hover:underline" href="https://pmc.ncbi.nlm.nih.gov/articles/PMC6659674/" target="_blank" rel="noopener noreferrer">Scientific Reports: The henna pigment lawsone and skin biology</a> — a peer-reviewed study of lawsone and skin-cell models.</li>
        </ul>
        <p className="mt-4 text-xs leading-6 text-muted-foreground">This page provides general educational information, not medical advice. Product ingredients and individual skin responses vary. For a skin condition or suspected allergic reaction, speak with a qualified healthcare professional.</p>
      </section>

      <PageFaqs faqs={faqs} title="Mehndi preparation and stain FAQs" />
      <RelatedPageLinks links={[
        { label: "Browse bridal and wedding mehndi", href: "/occasions/bridal-wedding" },
        { label: "Browse festival mehndi designs", href: "/occasions/festivals-pooja" },
        { label: "View all mehndi packages", href: "/#pricing" },
        { label: "Contact Satyam Mehndi Arts", href: "/contact" },
      ]} />
    </PageShell>
  )
}
