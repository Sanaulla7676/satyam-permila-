import Link from "next/link"
import { AddToSelectionButton } from "@/components/add-to-selection-button"
import { TiltCard } from "@/components/reactbits-effects"
import type { Design } from "@/lib/catalog"

export function DesignCard({ design }: { design: Design }) {
  return (
    <TiltCard className="design-tilt-card">
      <div data-fly-card className="group overflow-hidden rounded-3xl border border-border/50 bg-card shadow-lg shadow-primary/5 transition-shadow duration-500 hover:shadow-xl hover:shadow-primary/10">
        <Link href={`/design/${design.slug}`} className="relative block overflow-hidden bg-muted">
          <img
            src={design.mainImage || "/placeholder.svg"}
            alt={design.alt}
            loading="lazy"
            className="design-masonry-image block h-auto w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
          />
          <span className="absolute left-4 top-4 rounded-full bg-background/90 px-3 py-1.5 text-xs font-medium text-foreground backdrop-blur-sm">
            {design.id}
          </span>
        </Link>
        <div className="p-4 lg:p-6">
          <Link href={`/design/${design.slug}`}>
            <h3 className="mb-1 font-serif text-xl font-normal text-foreground">{design.title}</h3>
          </Link>
          <p className="mb-4 text-sm text-muted-foreground">{design.coverage}</p>
          <AddToSelectionButton designId={design.id} className="w-full" />
        </div>
      </div>
    </TiltCard>
  )
}
