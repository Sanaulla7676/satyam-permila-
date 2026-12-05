import { ArrowRight, BookOpen, Instagram, Sprout } from "lucide-react"
import { Magnetic, ScrollReveal } from "@/components/reactbits-effects"

export function ClassesSection() {
  return (
    <section id="classes" className="bg-muted/30 py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_0.95fr] lg:gap-20">
          <ScrollReveal>
            <div className="relative">
              <div className="relative overflow-hidden rounded-[2rem] bg-muted shadow-xl shadow-primary/10">
                <img
                  src="/images/catalog/img22.jpg"
                  alt="Intricate mehendi pattern on a hand"
                  loading="eager"
                  className="aspect-[4/5] w-full object-cover transition-transform duration-700 hover:scale-[1.025]"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/65 to-transparent p-7 pt-24">
                  <p className="text-sm font-medium uppercase tracking-[0.18em] text-background/80">
                    Learn the art of mehendi
                  </p>
                  <p className="mt-2 font-serif text-3xl text-background">Every design begins with a first stroke.</p>
                </div>
              </div>
              <div className="absolute -bottom-6 -right-3 rounded-2xl border border-border/60 bg-card px-5 py-4 shadow-lg sm:-right-6">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-muted text-secondary">
                    <Sprout className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-serif text-lg text-foreground">Learn step by step</p>
                    <p className="text-xs text-muted-foreground">Enquiries welcome</p>
                  </div>
                </div>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.12}>
            <div className="pt-2 lg:pt-0">
              <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-secondary">
                Mehendi classes
              </p>
              <h2 className="mb-6 font-serif text-4xl font-light leading-tight text-foreground text-balance md:text-6xl">
                Turn your interest into an <span className="text-secondary">art form.</span>
              </h2>
              <p className="mb-8 text-lg leading-relaxed text-muted-foreground">
                Curious about learning mehendi? Enquiries are welcome from beginners and anyone who wants to develop their design skills.
              </p>

              <div className="scroll-stack space-y-4">
                <div className="scroll-stack-card flex gap-4 rounded-2xl border border-border/60 bg-card/95 p-5 shadow-lg shadow-primary/5 backdrop-blur-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-secondary">
                    <BookOpen className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-medium text-foreground">Build your foundations</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Start with strokes, shapes and the small details that make a pattern flow.</p>
                  </div>
                </div>
                <div className="scroll-stack-card flex gap-4 rounded-2xl border border-border/60 bg-card/95 p-5 shadow-lg shadow-primary/5 backdrop-blur-sm">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-muted text-secondary">
                    <Sprout className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-medium text-foreground">Develop your own style</h3>
                    <p className="mt-1 text-sm leading-relaxed text-muted-foreground">Explore motifs and layouts, then practise bringing them together into a design.</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 flex flex-col gap-3 sm:flex-row">
                <Magnetic>
                  <a
                    href="https://wa.me/919986889733?text=Hello%20Satyam%20Mehndi%20Arts%2C%20I%20would%20like%20to%20enquire%20about%20mehendi%20classes."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full bg-primary px-7 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Enquire about classes
                    <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Magnetic>
                <Magnetic>
                  <a
                    href="https://www.instagram.com/sathyamehendiarts/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center rounded-full border border-border bg-card px-7 py-4 text-sm font-medium text-foreground transition-colors hover:border-primary/40"
                  >
                    <Instagram className="mr-2 h-4 w-4" />
                    @sathyamehendiarts
                  </a>
                </Magnetic>
              </div>
              <p className="mt-5 text-xs leading-relaxed text-muted-foreground">
                Message us to ask about class format, availability and fees.
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
