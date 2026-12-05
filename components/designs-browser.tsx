"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { DesignCard } from "@/components/design-card"
import { ScrollReveal } from "@/components/reactbits-effects"
import { designs } from "@/lib/catalog"
import { collections, getCollection } from "@/lib/collections"

const PAGE_SIZE = 12

export function DesignsBrowser({ categorySlug }: { categorySlug?: string }) {
  const [query, setQuery] = useState("")
  const [visible, setVisible] = useState(PAGE_SIZE)

  const list = useMemo(() => {
    const collection = categorySlug ? getCollection(categorySlug) : undefined
    const pool = collection ? collection.designs : designs
    const q = query.trim().toLowerCase()
    return pool.filter(
      (d) =>
        (!q ||
          d.title.toLowerCase().includes(q) ||
          d.id.toLowerCase().includes(q) ||
          d.coverage.toLowerCase().includes(q)),
    )
  }, [categorySlug, query])

  const tabClass = (active: boolean) =>
    `rounded-full px-5 py-2 text-sm transition-colors ${
      active
        ? "bg-primary text-primary-foreground"
        : "border border-border/50 bg-card text-muted-foreground hover:text-foreground"
    }`

  return (
    <div>
      <div className="mb-10 flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <nav aria-label="Design categories" className="design-category-nav scrollbar-hide flex flex-wrap gap-3">
          <Link href="/designs" className={tabClass(!categorySlug)}>
            All designs
          </Link>
          {collections.map((c) => (
            <Link key={c.slug} href={`/designs/${c.slug}`} className={tabClass(categorySlug === c.slug)}>
              {c.title}
            </Link>
          ))}
        </nav>
        <div className="relative w-full md:w-72">
          <Search className="absolute left-4 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value)
              setVisible(PAGE_SIZE)
            }}
            placeholder="Search by name or ID"
            aria-label="Search designs"
            className="rounded-full pl-10"
          />
        </div>
      </div>

      {list.length === 0 ? (
        <p className="py-16 text-center text-muted-foreground">No designs match your search.</p>
      ) : (
        <div className="design-masonry">
          {list.slice(0, visible).map((design, index) => (
            <ScrollReveal key={design.id} delay={index % 8 * 0.035} className="design-masonry-item">
              <DesignCard design={design} />
            </ScrollReveal>
          ))}
        </div>
      )}

      {visible < list.length && (
        <div className="mt-12 text-center">
          <Button variant="outline" className="rounded-full px-8" onClick={() => setVisible((v) => v + PAGE_SIZE)}>
            Load more
          </Button>
        </div>
      )}
    </div>
  )
}
