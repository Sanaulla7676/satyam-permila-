import { SITE_PHONE } from "@/lib/site"

const rupee = "\u20B9"

export type PricePackage = {
  id: string
  slug: string
  price: string
  eyebrow: string
  title: string
  description: string
  note: string
  cover: string
  images: string[]
  featured?: boolean
}

export const pricePackages: PricePackage[] = [
  {
    id: "299",
    slug: "classic-mehendi-299",
    price: "299",
    eyebrow: "The everyday edit",
    title: "Classic Mehendi",
    description: "A graceful selection of floral trails, mandalas and traditional hand or feet motifs.",
    note: "Simple, classic patterns",
    cover: "/images/pricing/299/299-04.jpg",
    images: [
      "/images/pricing/299/299-01.jpg",
      "/images/pricing/299/299-02.jpg",
      "/images/pricing/299/299-04.jpg",
      "/images/pricing/299/299-05.jpg",
      "/images/pricing/299/299-06.jpg",
      "/images/pricing/299/299-07.jpg",
      "/images/pricing/299/299-08.jpg",
    ],
  },
  {
    id: "499",
    slug: "detailed-mehendi-499",
    price: "499",
    eyebrow: "The detailed edit",
    title: "Detailed Mehendi",
    description: "Richer motifs and more intricate hand and feet patterns for a fuller, more detailed finish.",
    note: "More detail, more coverage",
    cover: "/images/pricing/499/499-03.jpg",
    images: [
      "/images/pricing/499/499-02.jpg",
      "/images/pricing/499/499-03.jpg",
      "/images/pricing/499/499-04.jpg",
      "/images/pricing/499/499-05.jpg",
      "/images/pricing/499/499-06.jpg",
      "/images/pricing/499/499-07.jpg",
      "/images/pricing/499/499-08.jpg",
      "/images/pricing/499/499-09.jpg",
      "/images/pricing/499/499-10.jpg",
    ],
  },
  {
    id: "3100",
    slug: "bridal-signature-3100",
    price: "3,100",
    eyebrow: "The bridal edit",
    title: "Bridal Signature",
    description: "Dense, detailed bridal work with coordinated motifs across the hands and forearms.",
    note: "Intricate bridal coverage",
    cover: "/images/pricing/3100/3100-01.jpg",
    images: [
      "/images/pricing/3100/3100-01.jpg",
      "/images/pricing/3100/3100-02.jpg",
      "/images/pricing/3100/3100-03.jpg",
      "/images/pricing/3100/3100-04.jpg",
      "/images/pricing/3100/3100-05.jpg",
      "/images/pricing/3100/3100-06.jpg",
      "/images/pricing/3100/3100-07.jpg",
      "/images/pricing/3100/3100-08.jpg",
      "/images/pricing/3100/3100-09.jpg",
      "/images/pricing/3100/3100-10.jpg",
    ],
    featured: true,
  },
  {
    id: "3500",
    slug: "custom-celebration-3500",
    price: "3,500",
    eyebrow: "The personalised edit",
    title: "Custom Celebration",
    description: "Theme-led and personalised designs, including the baby-shower artwork shown in this collection.",
    note: "Personalised details",
    cover: "/images/pricing/3500/3500-01.jpg",
    images: [
      "/images/pricing/3500/3500-01.jpg",
      "/images/pricing/3500/3500-02.jpg",
      "/images/pricing/3500/3500-03.jpg",
      "/images/pricing/3500/3500-04.jpg",
    ],
  },
]

export function getPricePackage(slug: string) {
  return pricePackages.find((item) => item.slug === slug)
}

export function packageWhatsAppUrl(item: PricePackage) {
  const message = `Hello Satyam Mehndi Arts, I would like to enquire about the ${rupee}${item.price} ${item.title} package. Please share availability and coverage details.`
  return `https://wa.me/${SITE_PHONE.replace(/\D/g, "")}?text=${encodeURIComponent(message)}`
}

export function formatPackagePrice(price: string) {
  return `${rupee}${price}`
}
