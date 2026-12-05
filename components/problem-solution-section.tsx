import { CalendarClock, MessageCircle, Palette, ScanSearch } from "lucide-react"
import { Magnetic, ScrollReveal } from "@/components/reactbits-effects"

const rupee = "\u20B9"

const needs = [
  {
    icon: ScanSearch,
    title: "Not sure which design to choose?",
    description: "Too many references can make the choice harder, especially when you are planning for a special day.",
    solution: "Explore the design gallery and shortlist the patterns you love.",
  },
  {
    icon: Palette,
    title: "Unsure what your budget will cover?",
    description: "Compare the four clearly listed packages and open each collection to see its matching design examples.",
    solution: `Choose from four packages, starting at ${rupee}299.`,
  },
  {
    icon: CalendarClock,
    title: "Need to plan around your event?",
    description: "Dates, venue and the number of people all matter when arranging mehendi.",
    solution: "Share your event details directly and check availability before confirming.",
  },
]

export function ProblemSolutionSection() {
  return (
    <section id="why-satyam" className="bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <ScrollReveal className="mx-auto mb-16 max-w-3xl text-center">
          <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-secondary">
            From confusion to clarity
          </p>
          <h2 className="mb-6 font-serif text-4xl font-light leading-tight text-foreground text-balance md:text-6xl">
            Planning your mehendi should feel <span className="text-secondary">simple.</span>
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            A few common planning hurdles, and a straightforward way to move past them.
          </p>
        </ScrollReveal>

        <div className="grid gap-5 lg:grid-cols-3">
          {needs.map((item, index) => {
            const Icon = item.icon
            return (
              <ScrollReveal key={item.title} delay={index * 0.1} className="h-full">
                <article className="h-full rounded-3xl border border-border/60 bg-card p-7 shadow-lg shadow-primary/5 transition-shadow duration-300 hover:shadow-xl hover:shadow-primary/10 lg:p-8">
                  <span className="mb-6 flex h-12 w-12 items-center justify-center rounded-2xl bg-muted text-secondary">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                    The challenge · 0{index + 1}
                  </p>
                  <h3 className="mb-4 font-serif text-2xl font-medium leading-snug text-foreground">
                    {item.title}
                  </h3>
                  <p className="min-h-[76px] leading-relaxed text-muted-foreground">
                    {item.description}
                  </p>
                  <div className="my-6 h-px bg-border" />
                  <p className="mb-2 text-xs font-medium uppercase tracking-[0.18em] text-secondary">
                    How we help
                  </p>
                  <p className="leading-relaxed text-foreground">{item.solution}</p>
                </article>
              </ScrollReveal>
            )
          })}
        </div>

        <ScrollReveal delay={0.18}>
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-3xl bg-muted/50 p-7 sm:flex-row lg:px-10">
            <div className="max-w-2xl">
              <h3 className="font-serif text-2xl font-medium text-foreground">Start with a conversation.</h3>
              <p className="mt-2 leading-relaxed text-muted-foreground">
                Tell us what you are celebrating, where it is happening and the style you have in mind.
              </p>
            </div>
            <Magnetic>
              <a
                href="https://wa.me/919986889733?text=Hello%20Satyam%20Mehndi%20Arts%2C%20I%20would%20like%20to%20discuss%20my%20mehendi%20requirements."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
              >
                Discuss your event
                <MessageCircle className="ml-2 h-4 w-4" />
              </a>
            </Magnetic>
          </div>
        </ScrollReveal>
      </div>
    </section>
  )
}
