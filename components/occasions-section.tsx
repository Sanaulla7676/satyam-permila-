"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { motion, useReducedMotion } from "framer-motion"
import { occasions } from "@/lib/occasion-data"

const featuredOccasionSlugs = [
  "bridal-wedding",
  "engagement-sangeet",
  "festivals-pooja",
]

export function OccasionsSection() {
  const prefersReducedMotion = useReducedMotion()

  // The edited Canva section currently contains these three occasion blocks.
  // Keep the full source data intact so the other occasion pages remain available.
  const featuredOccasions = featuredOccasionSlugs.flatMap((slug) => {
    const occasion = occasions.find((item) => item.slug === slug)
    return occasion ? [occasion] : []
  })

  const sectionReveal = prefersReducedMotion
    ? false
    : { opacity: 0, y: 24 }

  return (
    <section id="occasions" className="bg-[#F5F5F7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={sectionReveal}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between"
        >
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-secondary sm:text-sm">
              Mehendi for every moment
            </p>
            <h2 className="max-w-2xl font-serif text-4xl font-semibold leading-[1.04] tracking-[-0.045em] text-foreground text-balance sm:text-5xl lg:text-[3.5rem]">
              Made for the occasion.
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-6 text-muted-foreground sm:text-base md:pb-1">
            Explore a considered collection for every celebration, with each design ready to add to your cart.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3 xl:gap-6">
          {featuredOccasions.map((occasion, index) => (
            <motion.article
              key={occasion.slug}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 34, scale: 0.985 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.18 }}
              transition={{
                duration: prefersReducedMotion ? 0 : 0.68,
                delay: prefersReducedMotion ? 0 : index * 0.12,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={
                prefersReducedMotion
                  ? undefined
                  : { y: -7, transition: { duration: 0.24, ease: "easeOut" } }
              }
              className="group overflow-hidden rounded-[1.5rem] border border-[#E5E5EA] bg-white shadow-[0_8px_30px_rgba(29,29,31,0.035)] transition-colors duration-300 hover:border-[#D4D4D9] hover:shadow-[0_20px_48px_rgba(29,29,31,0.10)]"
            >
              <Link
                href={`/occasions/${occasion.slug}`}
                aria-label={`View ${occasion.count} ${occasion.title} designs`}
                className="group/image relative block aspect-[4/3] overflow-hidden bg-[#ECECEF] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#174B27]"
              >
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0.7, scale: 1.06 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: prefersReducedMotion ? 0 : 0.9,
                    delay: prefersReducedMotion ? 0 : index * 0.12,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src={occasion.image}
                    alt={occasion.alt}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover/image:scale-[1.07]"
                  />
                </motion.div>
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#111B13]/35 via-transparent to-transparent opacity-60 transition-opacity duration-500 group-hover/image:opacity-100" />
                <span className="absolute bottom-4 right-4 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/50 bg-white/90 text-[#174B27] shadow-sm backdrop-blur-sm transition-all duration-300 group-hover/image:scale-110 group-hover/image:bg-[#174B27] group-hover/image:text-white">
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover/image:translate-x-0.5 group-hover/image:-translate-y-0.5" />
                </span>
              </Link>

              <div className="flex min-h-[206px] flex-col p-5 sm:p-6">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#86868B] sm:text-[11px]">
                  {occasion.kicker}
                </p>
                <Link href={`/occasions/${occasion.slug}`} className="w-fit focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B27] focus-visible:ring-offset-4">
                  <h3 className="font-serif text-[1.35rem] font-semibold leading-tight tracking-[-0.035em] text-[#1D1D1F] transition-colors duration-300 group-hover:text-[#174B27] sm:text-2xl">
                    {occasion.title}
                  </h3>
                </Link>
                <p className="mt-2 text-[13px] leading-[1.6] text-[#6E6E73] sm:text-sm">
                  {occasion.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span className="text-xs tabular-nums text-[#86868B]">
                    {occasion.count} {occasion.count === 1 ? "design" : "designs"}
                  </span>
                  <Link
                    href={`/occasions/${occasion.slug}`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#174B27] px-4 text-xs font-semibold text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#10391D] hover:shadow-[0_8px_18px_rgba(23,75,39,0.2)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B27] focus-visible:ring-offset-2"
                  >
                    View designs
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}
