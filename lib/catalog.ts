import data from "@/data/catalog.json"

export type Category = { id: string; slug: string; title: string; description: string; coverImage: string }
export type Design = {
  id: string
  slug: string
  title: string
  categoryId: string
  coverage: string
  mainImage: string
  alt: string
  description: string
  priceLabel: string
  sourceFile: string
  needsReview: boolean
}

export const categories = data.categories as Category[]
// Only designs that are not flagged for review are published.
export const designs = (data.designs as Design[]).filter((d) => !d.needsReview)

// A category is only shown when it has at least one published design.
export const publishedCategories = categories.filter((c) => designs.some((d) => d.categoryId === c.id))

export const getCategory = (slug: string) => publishedCategories.find((c) => c.slug === slug)
export const getDesign = (slug: string) => designs.find((d) => d.slug === slug)
export const getDesignById = (id: string) => designs.find((d) => d.id === id)
export const designsInCategory = (categoryId: string) => designs.filter((d) => d.categoryId === categoryId)
export const getCategoryOf = (design: Design) => categories.find((c) => c.id === design.categoryId)