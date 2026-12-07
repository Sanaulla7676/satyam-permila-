"use client"

import { useMemo, useState } from "react"
import { Search, X } from "lucide-react"
import { Input } from "@/components/ui/input"
import { DesignCard } from "@/components/design-card"
import { ScrollReveal } from "@/components/reactbits-effects"
import type { Design } from "@/lib/catalog"

const PAGE_SIZE = 12

type SortOption = "recommended" | "name" | "id"

export function DesignCollectionGrid({ designs }: { designs: Design[] }) {
  const [query, setQuery] = useState("")
  const [coverage, setCoverage] = useState("all")
  const [sort, setSort] = useState<SortOption>("recommended")
  const [visible, setVisible] = useState(PAGE_SIZE)

  const coverages = useMemo(
    () => Array.from(new Set(designs.map((design) => design.coverage).filter(Boolean))).sort((a, b) => a.localeCompare(b)),
    [designs],
  )

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    const result = designs.filter((design) => {
      const matchesQuery =
        !q ||
        design.title.toLowerCase().includes(q) ||
        design.id.toLowerCase().includes(q) ||
        design.coverage.toLowerCase().includes(q)
      const matchesCoverage = coverage === "all" || design.coverage === coverage
      return matchesQuery && matchesCoverage
    })

    if (sort === "name") result.sort((a, b) => a.title.localeCompare(b.title))
    if (sort === "id") result.sort((a, b) => a.id.localeCompare(b.id))
    return result
  }, [designs, query, coverage, sort])

  const hasFilters = query.trim().length > 0 || coverage !== "all" || sort !== "recommended"

  const resetFilters = () => {
    setQuery("")
    setCoverage("all")
    setSort("recommended")
    setVisible(PAGE_SIZE)
  }

  return (
    <div>
      <div className="mb-6 rounded-2xl border border-border/70 bg-card/90 p-3 shadow-sm shadow-primary/[0.03] sm:mb-8 sm:flex sm:items-center sm:gap-3 sm:p-4">
        <div className="relative min-w-0 flex-1">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setVisible(PAGE_SIZE)
            }}
            placeholder="Search designs or ID"
            aria-label="Search designs by name or ID"
            className="h-11 rounded-xl border-border/70 bg-background pl-10 text-sm sm:rounded-full"
          />
        </div>

        <div className={`mt-2 grid gap-2 sm:mt-0 sm:flex sm:shrink-0 ${coverages.length > 1 ? "grid-cols-2" : "grid-cols-1"}`}>
          {coverages.length > 1 && (
            <label className="sr-only" htmlFor="design-coverage-filter">
              Filter by coverage
            </label>
          )}
          {coverages.length > 1 && (
            <select
              id="design-coverage-filter"
              aria-label="Filter by coverage"
              value={coverage}
              onChange={(event) => {
                setCoverage(event.target.value)
                setVisible(PAGE_SIZE)
              }}
              className="h-11 min-w-0 rounded-xl border border-border/70 bg-background px-3 text-xs font-medium text-foreground outline-none transition-colors focus:border-primary sm:rounded-full sm:px-4"
            >
              <option value="all">All coverage</option>
              {coverages.map((option) => (
                <option key={option} value={option}>{option}</option>
              ))}
            </select>
          )}

          <label className="sr-only" htmlFor="design-sort">
            Sort designs
          </label>
          <select
            id="design-sort"
            aria-label="Sort designs"
            value={sort}
            onChange={(event) => {
              setSort(event.target.value as SortOption)
              setVisible(PAGE_SIZE)
            }}
            className="h-11 min-w-0 rounded-xl border border-border/70 bg-background px-3 text-xs font-medium text-foreground outline-none transition-colors focus:border-primary sm:rounded-full sm:px-4"
          >
            <option value="recommended">Sort: Featured</option>
            <option value="name">Name: A–Z</option>
            <option value="id">Design ID</option>
          </select>
        </div>

        <div className="mt-3 flex items-center justify-between gap-3 border-t border-border/60 pt-3 sm:mt-0 sm:shrink-0 sm:border-0 sm:pt-0">
          <p className="text-xs text-muted-foreground" aria-live="polite">
            {filtered.length} {filtered.length === 1 ? "design" : "designs"}
          </p>
          {hasFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex min-h-8 items-center gap-1 rounded-full px-2 text-xs font-medium text-primary transition-colors hover:bg-primary/5"
            >
              <X className="h-3.5 w-3.5" />
              Clear
            </button>
          )}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-border px-5 py-16 text-center">
          <p className="font-medium text-foreground">No designs found</p>
          <p className="mt-2 text-sm text-muted-foreground">Try another search or clear the filters.</p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-4 inline-flex min-h-10 items-center justify-center rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="design-masonry">
          {filtered.slice(0, visible).map((design, index) => (
            <ScrollReveal key={design.id} delay={(index % 8) * 0.035} className="design-masonry-item">
              <DesignCard design={design} />
            </ScrollReveal>
          ))}
        </div>
      )}

      {visible < filtered.length && (
        <div className="mt-10 text-center sm:mt-12">
          <button
            type="button"
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-border bg-card px-8 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted"
            onClick={() => setVisible((count) => count + PAGE_SIZE)}
          >
            Load more designs
          </button>
        </div>
      )}
    </div>
  )
}
