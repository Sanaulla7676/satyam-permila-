import Image from "next/image"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { occasions } from "@/lib/occasion-data"

export function OccasionsSection() {
  return (
    <section id="occasions" className="bg-[#F5F5F7] py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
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
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-6 xl:gap-5">
          {occasions.map((occasion, index) => (
            <article
              key={occasion.slug}
              className={`group overflow-hidden rounded-[1.35rem] border border-[#E5E5EA] bg-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_16px_40px_rgba(0,0,0,0.07)] ${index < 3 ? "xl:col-span-2" : "xl:col-span-3"}`}
            >
              <Link
                href={`/occasions/${occasion.slug}`}
                aria-label={`View ${occasion.count} ${occasion.title} designs`}
                className="relative block aspect-[16/10] overflow-hidden bg-[#F5F5F7]"
              >
                <Image
                  src={occasion.image}
                  alt={occasion.alt}
                  fill
                  sizes="(max-width: 639px) 100vw, (max-width: 1279px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.035]"
                />
              </Link>

              <div className="flex min-h-[190px] flex-col p-5 sm:p-6">
                <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#86868B] sm:text-[11px]">
                  {occasion.kicker}
                </p>
                <Link href={`/occasions/${occasion.slug}`} className="w-fit">
                  <h3 className="font-serif text-[1.35rem] font-semibold leading-tight tracking-[-0.035em] text-[#1D1D1F] sm:text-2xl">
                    {occasion.title}
                  </h3>
                </Link>
                <p className="mt-2 text-[13px] leading-[1.55] text-[#6E6E73] sm:text-sm">
                  {occasion.description}
                </p>

                <div className="mt-auto flex items-center justify-between gap-3 pt-5">
                  <span className="text-xs text-[#86868B]">
                    {occasion.count} {occasion.count === 1 ? "design" : "designs"}
                  </span>
                  <Link
                    href={`/occasions/${occasion.slug}`}
                    className="inline-flex min-h-10 items-center gap-1.5 rounded-full bg-[#174B27] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#10391D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#174B27] focus-visible:ring-offset-2"
                  >
                    View designs
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
