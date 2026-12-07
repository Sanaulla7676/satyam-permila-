"use client"

import Image from "next/image"
import Link from "next/link"
import { formatPackagePrice, packageWhatsAppUrl, pricePackages } from "@/lib/pricing"

export function PricingSection() {
  return (
    <section id="pricing" className="bg-muted/30 py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-8 grid gap-4 sm:mb-10 lg:mb-14 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <div>
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary sm:text-sm sm:tracking-[0.22em]">
              Clear packages · Real design examples
            </p>
            <h2 className="max-w-3xl font-serif text-[2rem] font-light leading-[1.06] tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
              Find the finish that feels <span className="text-secondary">right for you.</span>
            </h2>
          </div>
          <p className="max-w-xl text-xs leading-6 text-muted-foreground sm:text-sm sm:leading-7 lg:justify-self-end lg:text-base">
            Choose a price point to see its complete design collection. Every package page includes all the matching samples.
          </p>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4 xl:gap-5">
          {pricePackages.map((tier, index) => (
            <article
              key={tier.id}
              className={`group flex min-w-0 flex-col overflow-hidden rounded-[1.2rem] border bg-card shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-primary/5 sm:rounded-[1.5rem] ${
                tier.featured ? "border-secondary/45" : "border-border/70"
              }`}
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
                  sizes="(max-width: 639px) 50vw, (max-width: 1279px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col p-2.5 sm:p-5">
                <div className="flex items-start justify-between gap-1.5">
                  <Link href={`/packages/${tier.slug}`} className="min-w-0">
                    <h3 className="font-serif text-[15px] font-medium leading-tight text-foreground transition-colors hover:text-secondary sm:text-2xl">
                      {tier.title}
                    </h3>
                  </Link>
                  {tier.featured && (
                    <span className="mt-0.5 shrink-0 rounded-full bg-primary/8 px-1.5 py-1 text-[8px] font-semibold tracking-wide text-primary sm:px-2.5 sm:text-[9px]">
                      Popular
                    </span>
                  )}
                </div>

                <p className="mt-2 min-h-[3.8rem] text-[10px] leading-[1.5] text-muted-foreground sm:min-h-[4.25rem] sm:text-sm sm:leading-6">
                  {tier.description}
                </p>

                <div className="mt-auto pt-3 sm:pt-4">
                  <div className="flex min-h-[2.8rem] items-end justify-end text-right sm:min-h-[3.9rem]">
                    <span className="font-serif text-[clamp(1.85rem,7.5vw,2.6rem)] font-medium leading-none tracking-tight tabular-nums text-foreground sm:text-[3.2rem]">
                      {formatPackagePrice(tier.price)}
                    </span>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-1.5 sm:mt-4 sm:gap-2">
                    <Link
                      href={`/packages/${tier.slug}`}
                      className="inline-flex min-h-10 min-w-0 items-center justify-center rounded-full border border-border/80 bg-muted/70 px-1 text-center text-[9px] font-semibold leading-tight text-foreground transition-colors hover:border-primary/30 hover:bg-muted sm:min-h-11 sm:px-2 sm:text-[10px]"
                    >
                      <span className="sm:hidden">View designs</span>
                      <span className="hidden sm:inline">View all {tier.images.length} designs</span>
                    </Link>
                    <a
                      href={packageWhatsAppUrl(tier)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-10 min-w-0 items-center justify-center rounded-full bg-primary px-1 text-center text-[9px] font-semibold leading-tight text-primary-foreground transition-colors hover:bg-primary/90 sm:min-h-11 sm:px-2 sm:text-[10px]"
                    >
                      <span className="sm:hidden">WhatsApp</span>
                      <span className="hidden sm:inline">Enquire on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-7 flex flex-col gap-2 border-y border-border/70 py-5 text-center sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:text-left">
          <p className="font-serif text-lg text-foreground sm:text-2xl">20 years of mehendi artistry.</p>
          <p className="text-[10px] leading-5 text-muted-foreground sm:max-w-lg sm:text-right sm:text-xs">
            Package prices are displayed as supplied. Confirm exact coverage, date, travel and customisation with the artist before booking.
          </p>
        </div>
      </div>
    </section>
  )
}
