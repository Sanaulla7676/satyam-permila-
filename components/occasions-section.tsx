"use client"

import Image from "next/image"
import { ArrowUpRight } from "lucide-react"
import { SITE_PHONE } from "@/lib/site"

const occasions = [
  {
    id: "bridal",
    kicker: "The wedding edit",
    title: "Bridal & Wedding",
    description: "Intricate, fuller-coverage designs for the bride and the wedding celebrations around her.",
    image: "/images/pricing/3100/3100-05.jpg",
    alt: "Detailed bridal mehendi across hands and forearms",
  },
  {
    id: "baby-shower",
    kicker: "A little one on the way",
    title: "Baby Shower",
    description: "Personalised baby-themed mehendi for baby showers and Godh Bharai celebrations.",
    image: "/images/pricing/3500/3500-01.jpg",
    alt: "Personalised baby shower mehendi with baby-themed motifs",
  },
  {
    id: "engagement",
    kicker: "Before the big day",
    title: "Engagement & Sangeet",
    description: "Statement palms, elegant florals and detailed patterns for pre-wedding functions.",
    image: "/images/pricing/499/499-06.jpg",
    alt: "Detailed mehendi design for an engagement celebration",
  },
  {
    id: "festivals",
    kicker: "Celebrate together",
    title: "Festivals & Pooja",
    description: "Traditional designs for Eid, Diwali, Karwa Chauth, Teej and festive family gatherings.",
    image: "/images/pricing/299/299-04.jpg",
    alt: "Classic floral mehendi design suitable for festive occasions",
  },
  {
    id: "family",
    kicker: "Made for your moments",
    title: "Family Celebrations",
    description: "Thoughtful designs for anniversaries, naming ceremonies and other milestone days.",
    image: "/images/catalog/img23.jpg",
    alt: "Elegant floral back-hand mehendi design for a family celebration",
  },
]

function occasionHref(title: string) {
  const message = `Hello Satyam Mehndi Arts, I am enquiring about mehendi for ${title}. Please share suitable designs and availability.`
  return `https://wa.me/${SITE_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
}

export function OccasionsSection() {
  return (
    <section id="occasions" className="overflow-hidden bg-background py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-9 flex flex-col gap-5 md:mb-12 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-secondary sm:text-sm">
              Mehendi for every moment
            </p>
            <h2 className="max-w-2xl font-serif text-4xl font-light leading-[1.06] tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
              Made for the <span className="text-secondary">occasion.</span>
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-7 text-muted-foreground sm:text-base md:pb-1">
            From wedding rituals to intimate family milestones, find the kind of mehendi that belongs to your celebration.
          </p>
        </div>

        <div className="occasion-rail -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-4 scrollbar-hide sm:-mx-6 sm:px-6 md:mx-0 md:grid md:grid-cols-2 md:gap-5 md:overflow-visible md:px-0 md:pb-0 xl:grid-cols-6">
          {occasions.map((occasion, index) => (
            <article
              key={occasion.id}
              className={`group relative isolate min-w-[82vw] max-w-[22rem] snap-start overflow-hidden rounded-[1.6rem] bg-primary md:min-w-0 md:max-w-none ${index < 3 ? "xl:col-span-2" : "xl:col-span-3"}`}
            >
              <div className="relative aspect-[4/5] overflow-hidden md:aspect-[5/4] xl:aspect-[1.22/1]">
                <Image
                  src={occasion.image}
                  alt={occasion.alt}
                  fill
                  sizes="(max-width: 767px) 82vw, (max-width: 1279px) 48vw, 33vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-black/5" />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white sm:p-6">
                  <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-white/75">
                    {occasion.kicker}
                  </p>
                  <h3 className="font-serif text-2xl font-medium leading-tight sm:text-3xl">
                    {occasion.title}
                  </h3>
                  <p className="mt-2 max-w-md text-xs leading-5 text-white/80 sm:text-sm sm:leading-6">
                    {occasion.description}
                  </p>
                  <a
                    href={occasionHref(occasion.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-full border border-white/45 bg-white/10 px-4 text-xs font-medium text-white backdrop-blur-sm transition-colors hover:bg-white hover:text-primary"
                  >
                    Enquire for this occasion
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <p className="mt-3 text-center text-[11px] text-muted-foreground md:hidden">
          Swipe to explore all occasions
        </p>
      </div>
    </section>
  )
}
