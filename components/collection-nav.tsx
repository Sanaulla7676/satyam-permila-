import Link from "next/link"
import { collections } from "@/lib/collections"

// Pill navigation between all categories. Server-rendered so every link is crawlable.
export function CollectionNav({ activeSlug }: { activeSlug?: string }) {
  const pill = (active: boolean) =>
    `rounded-full px-5 py-2 text-sm transition-colors ${
      active
        ? "bg-primary text-primary-foreground"
        : "border border-border/50 bg-card text-muted-foreground hover:text-foreground"
    }`

  return (
    <nav aria-label="Design categories" className="design-category-nav scrollbar-hide flex flex-wrap justify-center gap-3">
      <Link href="/designs" className={pill(false)}>
        All designs
      </Link>
      {collections.map((c) => (
        <Link
          key={c.slug}
          href={`/designs/${c.slug}`}
          aria-current={activeSlug === c.slug ? "page" : undefined}
          className={pill(activeSlug === c.slug)}
        >
          {c.title}
        </Link>
      ))}
    </nav>
  )
}