"use client"

import Link from "next/link"
import { DesignCollectionGrid } from "@/components/design-collection-grid"
import { designs } from "@/lib/catalog"
import { collections, getCollection } from "@/lib/collections"

export function DesignsBrowser({ categorySlug }: { categorySlug?: string }) {
  const collection = categorySlug ? getCollection(categorySlug) : undefined
  const pool = collection ? collection.designs : designs

  const tabClass = (active: boolean) =>
    `shrink-0 rounded-full px-4 py-2.5 text-xs font-medium transition-colors sm:px-5 sm:text-sm ${
      active
        ? "bg-primary text-primary-foreground"
        : "border border-border/50 bg-card text-muted-foreground hover:text-foreground"
    }`

  return (
    <div>
      <nav
        aria-label="Design categories"
        className="design-category-nav scrollbar-hide mb-6 flex flex-nowrap gap-2.5 sm:mb-8 sm:flex-wrap sm:justify-center sm:gap-3"
      >
        <Link href="/designs" className={tabClass(!categorySlug)}>
          All designs
        </Link>
        {collections.map((item) => (
          <Link
            key={item.slug}
            href={`/designs/${item.slug}`}
            aria-current={categorySlug === item.slug ? "page" : undefined}
            className={tabClass(categorySlug === item.slug)}
          >
            {item.title}
          </Link>
        ))}
      </nav>

      <DesignCollectionGrid designs={pool} />
    </div>
  )
}
