"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { ScrollBlurText } from "@/components/scroll-blur-text"
import { CollectionTile } from "@/components/collection-tile"
import { styleCollections } from "@/lib/collections"
import { designs } from "@/lib/catalog"

// Home page section: mehndi styles grouped by what people search for.
// Each tile opens its own category page with a full gallery.
export function StylesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  const delay = (i: number) => (i % 4 === 1 ? "animation-delay-200" : i % 4 === 2 ? "animation-delay-400" : i % 4 === 3 ? "animation-delay-600" : "")

  return (
    <section ref={sectionRef} id="styles" className="py-24 lg:py-32 bg-background">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-12 lg:mb-16">
          <p className="reveal opacity-0 text-sm uppercase tracking-[0.2em] text-secondary font-medium mb-4">
            Popular Styles
          </p>
          <ScrollBlurText
            text="Find your style"
            className="font-serif text-3xl text-foreground text-balance mb-6 md:text-7xl font-light"
          />
          <p className="reveal opacity-0 animation-delay-400 text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            From Arabic trails to rose florals and festival-ready looks, open a style to see every design in it.
          </p>
        </div>

        {/* Popular searches */}
        <div className="reveal opacity-0 animation-delay-400 mb-12 lg:mb-16">
          <p className="text-center text-sm text-muted-foreground mb-4">Popular searches</p>
          <ul className="flex flex-wrap justify-center gap-3">
            {styleCollections.map((c) => (
              <li key={c.slug}>
                <Link
                  href={`/designs/${c.slug}`}
                  className="inline-block rounded-full border border-border/50 bg-card px-5 py-2 text-sm text-muted-foreground hover:text-foreground hover:border-primary/40 transition-colors"
                >
                  {c.searchTerms[0]}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Style tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
          {styleCollections.map((c, index) => (
            <div key={c.slug} className={`reveal opacity-0 ${delay(index)}`}>
              <CollectionTile collection={c} />
            </div>
          ))}

          <div className={`reveal opacity-0 ${delay(styleCollections.length)}`}>
            <Link
              href="/designs"
              className="group flex h-full min-h-[240px] aspect-[4/5] flex-col justify-between rounded-3xl bg-primary p-6 lg:p-8 text-primary-foreground shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500"
            >
              <span className="text-sm uppercase tracking-[0.2em] text-primary-foreground/70 font-medium">
                Full collection
              </span>
              <div>
                <p className="font-serif text-3xl lg:text-4xl font-light leading-tight mb-4">
                  All {designs.length} designs
                </p>
                <span className="inline-flex items-center text-sm">
                  Browse everything
                  <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </span>
              </div>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
