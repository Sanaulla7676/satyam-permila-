"use client"

import { useRef } from "react"
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react"
import { Magnetic, ScrollReveal } from "@/components/reactbits-effects"

const reviews = [
  {
    quote: "Wonderful place to have your mehendi done by professionals. At a reasonable price.",
    detail: "A customer review shared on Google",
    image: "/images/catalog/img22.jpg",
  },
  {
    quote: "I have been using their services for the last 15 years, from simple designs to heavy ones.",
    detail: "A returning customer review shared on Google",
    image: "/images/catalog/img24.jpg",
  },
  {
    quote: "The artists were very friendly and the designs were excellent.",
    detail: "A customer review shared on Google",
    image: "/images/catalog/img35.jpg",
  },
]

const googleReviewsUrl =
  "https://www.google.com/maps/search/?api=1&query=Satyam+Mehandi+Arts+Rajajinagar+Bengaluru"

export function TestimonialsSection() {
  const trackRef = useRef<HTMLDivElement>(null)

  const moveCarousel = (direction: -1 | 1) => {
    const track = trackRef.current
    if (!track) return
    track.scrollBy({ left: direction * Math.max(track.clientWidth * 0.72, 280), behavior: "smooth" })
  }

  return (
    <section id="temoignages" className="overflow-hidden bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-14 flex flex-col justify-between gap-8 lg:mb-16 lg:flex-row lg:items-end">
          <ScrollReveal className="max-w-3xl">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.2em] text-secondary">
              Kind words
            </p>
            <h2 className="font-serif text-4xl font-light leading-tight text-foreground text-balance md:text-6xl">
              Made memorable by <span className="text-secondary">our customers.</span>
            </h2>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-muted-foreground">
              A few words shared by people who have experienced Satyam Mehndi Arts.
            </p>
          </ScrollReveal>
          <Magnetic>
            <a
              href={googleReviewsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-full border border-border bg-card px-6 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 lg:self-auto"
            >
              Read Google reviews
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </Magnetic>
        </div>

        <ScrollReveal>
          <div className="mb-9 flex flex-wrap items-center gap-4 rounded-3xl bg-muted/50 p-6 sm:gap-6 sm:p-8">
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-4xl text-foreground">4.7</span>
              <span className="text-sm text-muted-foreground">out of 5</span>
            </div>
            <div className="h-8 w-px bg-border" />
            <p className="text-sm leading-relaxed text-muted-foreground">
              Based on 42 Google reviews
            </p>
          </div>
        </ScrollReveal>

        <div className="mb-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => moveCarousel(-1)}
            aria-label="Previous customer reviews"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => moveCarousel(1)}
            aria-label="Next customer reviews"
            className="flex h-11 w-11 items-center justify-center rounded-full border border-border bg-card text-foreground transition-colors hover:bg-muted"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <div
          ref={trackRef}
          className="scrollbar-hide flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-4"
          aria-label="Customer review carousel"
        >
          {reviews.map((review, index) => (
            <article
              key={review.quote}
              className="min-w-[88%] snap-start overflow-hidden rounded-3xl border border-border/60 bg-card shadow-lg shadow-primary/5 sm:min-w-[68%] lg:min-w-[calc((100%-1.25rem)/2)]"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-muted">
                <img src={review.image} alt="Mehendi design detail" loading="lazy" className="h-full w-full object-cover transition-transform duration-700 hover:scale-105" />
                <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm">
                  Google review
                </span>
              </div>
              <div className="p-7 lg:p-8">
                <blockquote className="min-h-[112px] font-serif text-xl leading-relaxed text-foreground">
                  “{review.quote}”
                </blockquote>
                <p className="mt-6 border-t border-border/60 pt-5 text-xs leading-relaxed text-muted-foreground">
                  {review.detail}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
