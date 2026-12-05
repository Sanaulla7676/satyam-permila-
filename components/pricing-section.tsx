"use client"

import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight, BadgeCheck, ChevronDown } from "lucide-react"
import { formatPackagePrice, packageWhatsAppUrl, pricePackages } from "@/lib/pricing"

export function PricingSection() {
  return (
    <section id="pricing" className="bg-muted/30 py-20 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 grid gap-5 lg:mb-14 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
              Clear packages · Real design examples
            </p>
            <h2 className="max-w-3xl font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
              Find the finish that feels <span className="text-secondary">right for you.</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base lg:justify-self-end">
            Choose a price point to see its complete design collection. Every package page includes all the matching samples.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4 xl:gap-5">
          {pricePackages.map((tier, index) => (
            <article
              key={tier.id}
              className={`group flex min-w-0 flex-col overflow-hidden rounded-[1.6rem] border bg-card shadow-sm transition-all duration-500 hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10 ${tier.featured ? "border-secondary/60 ring-1 ring-secondary/20" : "border-border/70"}`}
            >
              <Link
                href={`/packages/${tier.slug}`}
                aria-label={`View all ${tier.title} designs for ${formatPackagePrice(tier.price)}`}
                className="relative block aspect-[4/3] overflow-hidden bg-muted"
              >
                <Image
                  src={tier.cover}
                  alt={`${tier.title} mehendi design example`}
                  fill
                  priority={index < 2}
                  sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute left-3 top-3 rounded-full border border-white/30 bg-black/45 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-white backdrop-blur-sm">
                  {tier.eyebrow}
                </span>
                {tier.featured && (
                  <span className="absolute bottom-3 left-3 rounded-full bg-primary px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary-foreground">
                    Bridal favourite
                  </span>
                )}
              </Link>

              <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
                <div className="mb-2 flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-secondary">
                  <BadgeCheck className="h-3.5 w-3.5 shrink-0" />
                  {tier.note}
                </div>
                <Link href={`/packages/${tier.slug}`} className="w-fit">
                  <h3 className="font-serif text-xl font-medium leading-tight text-foreground transition-colors hover:text-secondary sm:text-2xl">
                    {tier.title}
                  </h3>
                </Link>
                <p className="mt-2 min-h-[3.5rem] text-xs leading-6 text-muted-foreground sm:text-sm">
                  {tier.description}
                </p>

                <div className="mt-auto pt-5">
                  <div className="flex items-baseline gap-2">
                    <span className="font-serif text-4xl font-medium leading-none tracking-tight text-foreground">
                      {formatPackagePrice(tier.price)}
                    </span>
                    <span className="text-[10px] uppercase tracking-[0.12em] text-muted-foreground">package</span>
                  </div>
                  <Link
                    href={`/packages/${tier.slug}`}
                    className="mt-4 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 text-xs font-semibold text-primary transition-colors hover:border-primary hover:bg-primary hover:text-primary-foreground"
                  >
                    View all {tier.images.length} designs
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={packageWhatsAppUrl(tier)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full bg-primary px-4 text-xs font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
                  >
                    Enquire on WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <details className="border-t border-border/70">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 px-4 text-[11px] font-medium text-muted-foreground transition-colors hover:bg-muted/60 hover:text-foreground [&::-webkit-details-marker]:hidden sm:px-5 sm:text-xs">
                  <span>Quick preview · {tier.images.length} samples</span>
                  <ChevronDown className="h-4 w-4 shrink-0 transition-transform duration-300 group-open:rotate-180" />
                </summary>
                <div className="grid grid-cols-2 gap-2 border-t border-border/60 bg-muted/30 p-3 sm:grid-cols-3 sm:p-4">
                  {tier.images.map((src, imageIndex) => (
                    <Link
                      href={`/packages/${tier.slug}`}
                      key={src}
                      aria-label={`Open ${tier.title} design collection, sample ${imageIndex + 1}`}
                      className="relative aspect-[4/5] overflow-hidden rounded-xl bg-muted"
                    >
                      <Image
                        src={src}
                        alt={`${tier.title} sample design ${imageIndex + 1}`}
                        fill
                        sizes="(max-width: 639px) 40vw, 18vw"
                        loading="lazy"
                        className="object-cover transition-transform duration-500 hover:scale-105"
                      />
                    </Link>
                  ))}
                </div>
              </details>
            </article>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3 border-y border-border/70 py-5 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="font-serif text-xl text-foreground sm:text-2xl">20 years of mehendi artistry.</p>
          <p className="text-xs leading-5 text-muted-foreground sm:max-w-lg sm:text-right">
            Package prices are displayed as supplied. Confirm exact coverage, date, travel and customisation with the artist before booking.
          </p>
        </div>
      </div>
    </section>
  )
}
