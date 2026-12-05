import { ArrowRight, BadgeCheck } from "lucide-react"
import { CountUp, Magnetic, ScrollReveal, SilkBackdrop } from "@/components/reactbits-effects"

const whatsappUrl =
  "https://wa.me/919986889733?text=Hello%20Satyam%20Mehndi%20Arts%2C%20I%20would%20like%20a%20price%20quote."

export function PricingSection() {
  return (
    <section id="pricing" className="bg-muted/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="mb-14 max-w-3xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-secondary">
              Thoughtful pricing
            </p>
            <h2 className="mb-6 font-serif text-4xl font-light leading-tight text-foreground text-balance md:text-6xl">
              Beautiful mehendi, <span className="text-secondary">made personal.</span>
            </h2>
            <p className="max-w-2xl text-lg leading-relaxed text-muted-foreground">
              Start with a clear price point, then choose the design and coverage that feel right for your occasion.
            </p>
          </div>
        </ScrollReveal>

        <div className="grid gap-6 lg:grid-cols-[0.9fr_1.1fr]">
          <ScrollReveal className="h-full">
            <div className="h-full rounded-3xl border border-border/60 bg-card p-8 shadow-lg shadow-primary/5 lg:p-10">
              <p className="text-sm font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Mehendi services from
              </p>
              <div className="mt-3 flex items-start gap-2">
                <span className="pt-2 font-serif text-3xl text-secondary">â‚¹</span>
                <span className="font-serif text-7xl font-medium leading-none tracking-tight text-foreground md:text-8xl">
                  <CountUp value={499} />
                </span>
              </div>
              <p className="mt-4 max-w-sm leading-relaxed text-muted-foreground">
                A starting point for your mehendi enquiry. Your final quote is tailored to the design, coverage, event and location.
              </p>
              <div className="my-8 h-px bg-border" />
              <div className="mb-7 flex items-start gap-3 text-sm leading-relaxed text-muted-foreground">
                <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-secondary" />
                <span>Share your occasion and preferred design to receive a personalised quote before confirming.</span>
              </div>
              <Magnetic>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                >
                  Get a price quote
                  <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </Magnetic>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12} className="h-full">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-3xl bg-primary p-8 text-primary-foreground shadow-lg shadow-primary/10 lg:p-10">
              <SilkBackdrop />
              <div className="pointer-events-none absolute -right-12 -top-12 h-56 w-56 rounded-full border border-primary-foreground/10" />
              <div className="pointer-events-none absolute -right-2 -top-2 h-36 w-36 rounded-full border border-primary-foreground/10" />
              <div className="relative z-10">
                <p className="mb-2 text-sm font-medium uppercase tracking-[0.2em] text-primary-foreground/65">
                  Experience in every detail
                </p>
                <div className="flex flex-wrap items-end gap-x-4 gap-y-1">
                  <span className="font-serif text-8xl font-medium leading-[0.9] tracking-tight">
                    <CountUp value={20} />
                  </span>
                  <span className="pb-2 font-serif text-3xl font-light">years</span>
                </div>
                <h3 className="mt-7 max-w-lg font-serif text-3xl font-medium leading-tight md:text-4xl">
                  Serving celebrations with mehendi artistry for two decades.
                </h3>
                <p className="mt-5 max-w-xl leading-relaxed text-primary-foreground/75">
                  A long-standing love for the craft, from elegant minimal patterns to detailed bridal designs.
                </p>
              </div>
              <div className="relative z-10 mt-10 border-t border-primary-foreground/20 pt-6 text-sm text-primary-foreground/65">
                Satyam Mehndi Arts Â· Rajajinagar, Bengaluru
              </div>
            </div>
          </ScrollReveal>
        </div>
        <p className="mt-6 text-center text-xs leading-relaxed text-muted-foreground">
          Prices are indicative starting prices. The final amount is confirmed after discussing your design and event details.
        </p>
      </div>
    </section>
  )
}
