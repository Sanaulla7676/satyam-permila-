import Link from "next/link"
import { ArrowRight } from "lucide-react"
import type { Collection } from "@/lib/collections"

// Image tile that links to a category page. Same card language as the rest of the site.
export function CollectionTile({ collection, className = "" }: { collection: Collection; className?: string }) {
  return (
    <Link
      href={`/designs/${collection.slug}`}
      className={`group relative block aspect-[4/5] overflow-hidden rounded-3xl border border-border/50 bg-muted shadow-lg shadow-primary/5 hover:shadow-xl hover:shadow-primary/10 transition-all duration-500 ${className}`}
    >
      <img
        src={collection.coverImage}
        alt={`${collection.title} designs`}
        loading="lazy"
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />
      <span className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm text-foreground text-xs font-medium px-3 py-1.5 rounded-full">
        {collection.designs.length} designs
      </span>
      <div className="absolute bottom-0 left-0 right-0 p-5 lg:p-6">
        <h3 className="font-serif text-xl lg:text-2xl text-background font-normal leading-tight mb-2">{collection.title}</h3>
        <span className="inline-flex items-center text-sm text-background/90">
          View designs
          <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </span>
      </div>
    </Link>
  )
}