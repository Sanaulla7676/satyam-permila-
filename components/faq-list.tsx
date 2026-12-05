import { ChevronDown } from "lucide-react"
import { Reveal } from "@/components/reveal"
import type { Faq } from "@/lib/collections"

// Native <details> keeps every answer in the page HTML (good for search engines)
// and works without JavaScript.
export function FaqList({ faqs }: { faqs: Faq[] }) {
  return (
    <div className="space-y-4">
      {faqs.map((faq, index) => (
        <Reveal key={faq.q} delay={(index % 3) * 100}>
          <details className="group bg-card rounded-2xl border border-border/50 shadow-lg shadow-primary/5 open:shadow-xl open:shadow-primary/10 transition-shadow duration-500">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-6 p-6 [&::-webkit-details-marker]:hidden">
              <h3 className="font-serif text-lg md:text-xl text-foreground font-normal">{faq.q}</h3>
              <ChevronDown className="w-5 h-5 shrink-0 text-primary transition-transform duration-300 group-open:rotate-180" />
            </summary>
            <p className="px-6 pb-6 text-muted-foreground leading-relaxed">{faq.a}</p>
          </details>
        </Reveal>
      ))}
    </div>
  )
}

export function faqJsonLd(faqs: Faq[]) {
  return {
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  }
}