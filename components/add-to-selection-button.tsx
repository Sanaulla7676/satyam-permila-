"use client"

import { useRef, useState } from "react"
import { Check, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { useSelection } from "@/lib/selection"
import { flyToCart } from "@/lib/fly-to-cart"

export function AddToSelectionButton({ designId, className }: { designId: string; className?: string }) {
  const { has, toggle } = useSelection()
  const [flying, setFlying] = useState(false)
  const ref = useRef<HTMLButtonElement>(null)
  const selected = has(designId)

  const handleClick = async () => {
    if (flying) return
    if (selected) {
      toggle(designId)
      return
    }
    // Prefer the photo on this button's own card, else the page's main photo for this design.
    const photo =
      ref.current?.closest("[data-fly-card]")?.querySelector("img") ??
      document.querySelector(`[data-fly-source="${designId}"]`)
    setFlying(true)
    await flyToCart(photo)
    toggle(designId)
    setFlying(false)
  }

  return (
    <Button
      ref={ref}
      type="button"
      size="sm"
      aria-pressed={selected}
      disabled={flying}
      onClick={handleClick}
      className={cn(
        "rounded-full px-5 transition-colors disabled:opacity-100",
        selected
          ? "bg-secondary text-secondary-foreground hover:bg-secondary/90"
          : "bg-primary text-primary-foreground hover:bg-primary/90",
        className,
      )}
    >
      {selected ? <Check className="mr-1.5 w-4 h-4" /> : <Plus className="mr-1.5 w-4 h-4" />}
      {selected ? "Added" : flying ? "Adding…" : "Add to Selection"}
    </Button>
  )
}
