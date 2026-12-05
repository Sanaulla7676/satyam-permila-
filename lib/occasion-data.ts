import { getCollection } from "@/lib/collections"
import { designsInPackage, type Design } from "@/lib/catalog"

export type Occasion = {
  slug: string
  kicker: string
  title: string
  description: string
  image: string
  alt: string
  collectionTitle: string
  designs: Design[]
  count: number
}

type OccasionConfig = Omit<Occasion, "designs" | "count"> & {
  collectionSlug?: string
  packageId?: string
}

const occasionConfigs: OccasionConfig[] = [
  {
    slug: "bridal-wedding",
    kicker: "The wedding edit",
    title: "Bridal & Wedding",
    description: "Intricate, fuller-coverage designs for the bride and the wedding celebrations around her.",
    image: "/images/pricing/3100/3100-05.jpg",
    alt: "Detailed bridal mehendi across hands and forearms",
    collectionTitle: "Bridal Mehendi",
    collectionSlug: "bridal",
  },
  {
    slug: "baby-shower",
    kicker: "A little one on the way",
    title: "Baby Shower",
    description: "Personalised baby-themed mehendi for baby showers and Godh Bharai celebrations.",
    image: "/images/pricing/3500/3500-01.jpg",
    alt: "Personalised baby shower mehendi with baby-themed motifs",
    collectionTitle: "Custom Celebration",
    packageId: "3500",
  },
  {
    slug: "engagement-sangeet",
    kicker: "Before the big day",
    title: "Engagement & Sangeet",
    description: "Statement palms, elegant florals and detailed patterns for pre-wedding functions.",
    image: "/images/pricing/499/499-06.jpg",
    alt: "Detailed mehendi design for an engagement celebration",
    collectionTitle: "Festival & Engagement Mehndi",
    collectionSlug: "festival",
  },
  {
    slug: "festivals-pooja",
    kicker: "Celebrate together",
    title: "Festivals & Pooja",
    description: "Traditional designs for Eid, Diwali, Karwa Chauth, Teej and festive family gatherings.",
    image: "/images/pricing/299/299-04.jpg",
    alt: "Classic floral mehendi design suitable for festive occasions",
    collectionTitle: "Traditional & Mandala Mehndi",
    collectionSlug: "traditional",
  },
  {
    slug: "family-celebrations",
    kicker: "Made for your moments",
    title: "Family Celebrations",
    description: "Thoughtful designs for anniversaries, naming ceremonies and other milestone days.",
    image: "/images/catalog/img23.jpg",
    alt: "Elegant floral back-hand mehendi design for a family celebration",
    collectionTitle: "Back Hand Designs",
    collectionSlug: "back-hand",
  },
]

function buildOccasion(config: OccasionConfig): Occasion {
  const designs = config.packageId
    ? designsInPackage(config.packageId)
    : getCollection(config.collectionSlug ?? "")?.designs ?? []

  return {
    slug: config.slug,
    kicker: config.kicker,
    title: config.title,
    description: config.description,
    image: config.image,
    alt: config.alt,
    collectionTitle: config.collectionTitle,
    designs,
    count: designs.length,
  }
}

export const occasions = occasionConfigs.map(buildOccasion).filter((occasion) => occasion.count > 0)
export const getOccasion = (slug: string) => occasions.find((occasion) => occasion.slug === slug)
