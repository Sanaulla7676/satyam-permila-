import Link from "next/link"
import { AddToSelectionButton } from "@/components/add-to-selection-button"
import type { Design } from "@/lib/catalog"

export function DesignCard({ design }: { design: Design }) {
  return (
    <article
      data-fly-card
      className="group h-full overflow-hidden rounded-[1.15rem] border border-border/70 bg-card transition-all duration-300 hover:-translate-y-0.5 hover:border-border hover:shadow-[0_12px_32px_rgba(0,0,0,0.07)]"
    >
      <Link href={`/design/${design.slug}`} className="relative block aspect-[4/5] overflow-hidden bg-muted">
        <img
          src={design.mainImage || "/placeholder.svg"}
          alt={design.alt}
          loading="lazy"
          className="block h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]"
        />
        <span className="absolute left-3 top-3 rounded-full border border-white/70 bg-white/90 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-[#1D1D1F] backdrop-blur-sm">
          {design.id}
        </span>
      </Link>
      <div className="flex h-[132px] flex-col p-3 sm:p-4">
        <Link href={`/design/${design.slug}`} className="w-fit">
          <h3 className="line-clamp-1 text-sm font-semibold tracking-[-0.02em] text-foreground sm:text-base">
            {design.title}
          </h3>
        </Link>
        <p className="mt-1 line-clamp-1 text-xs text-muted-foreground">{design.coverage}</p>
        <div className="mt-auto pt-3">
          <AddToSelectionButton designId={design.id} className="h-10 w-full rounded-full text-[12px] font-medium tracking-[-0.01em] sm:text-sm" />
        </div>
      </div>
    </article>
  )
}
