export type EditorialArticle = {
  slug: string
  href: string
  category: string
  title: string
  excerpt: string
  image: string
  imageAlt: string
  featured?: boolean
}

// Add new published guides here as their copy and artwork references are supplied.
export const editorialArticles: EditorialArticle[] = [
  {
    slug: "mehndi-preparation-stain-aftercare",
    href: "/mehndi-guide",
    category: "Practical guide",
    title: "Mehndi Preparation, Stain Development & Aftercare",
    excerpt: "A research-informed guide to preparing the skin, understanding how henna stain develops, aftercare and questions to ask about product safety.",
    image: "/images/hero-bride.jpg",
    imageAlt: "Bridal mehndi artwork shown as the cover image for the preparation guide",
    featured: true,
  },
]
