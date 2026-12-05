import data from "@/data/catalog.json"
import { pricePackages } from "@/lib/pricing"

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
const catalogDesigns = (data.designs as Design[]).filter((design) => !design.needsReview)

// Package photographs are also individual selectable designs. Give each one a stable
// ID so the same cart works from occasion galleries, package galleries and detail pages.
export const packageCategories: Category[] = pricePackages.map((item) => ({
  id: `package-${item.id}`,
  slug: item.slug,
  title: item.title,
  description: item.description,
  coverImage: item.cover,
}))

export const packageDesigns: Design[] = pricePackages.flatMap((item) =>
  item.images.map((image, index) => {
    const number = String(index + 1).padStart(2, "0")
    return {
      id: `PKG-${item.id}-${number}`,
      slug: `${item.slug}-design-${number}`,
      title: `${item.title} Design ${number}`,
      categoryId: `package-${item.id}`,
      coverage: item.title,
      mainImage: image,
      alt: `${item.title} mehendi design sample ${index + 1}`,
      description: item.description,
      priceLabel: `Included in the ${item.title} collection`,
      sourceFile: image.split("/").pop() ?? image,
      needsReview: false,
    }
  }),
)

export const designs = catalogDesigns
export const allDesigns = [...catalogDesigns, ...packageDesigns]

// Keep the main navigation category list focused on the reviewed catalogue.
// Package galleries remain accessible from pricing and occasion journeys.
export const publishedCategories = categories.filter((category) =>
  catalogDesigns.some((design) => design.categoryId === category.id),
)

export const getCategory = (slug: string) => publishedCategories.find((category) => category.slug === slug)
export const getDesign = (slug: string) => allDesigns.find((design) => design.slug === slug)
export const getDesignById = (id: string) => allDesigns.find((design) => design.id === id)
export const designsInCategory = (categoryId: string) => allDesigns.filter((design) => design.categoryId === categoryId)
export const designsInPackage = (packageId: string) => packageDesigns.filter((design) => design.categoryId === `package-${packageId}`)
export const getPackageDesign = (packageId: string, index: number) =>
  packageDesigns.find((design) => design.id === `PKG-${packageId}-${String(index + 1).padStart(2, "0")}`)
export const getCategoryOf = (design: Design) =>
  categories.find((category) => category.id === design.categoryId) ??
  packageCategories.find((category) => category.id === design.categoryId)
