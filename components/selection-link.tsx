"use client"

import { useState } from "react"
import { ShoppingBag, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { CheckoutDialog } from "@/components/checkout-dialog"
import { getCategoryOf, getDesignById, type Design } from "@/lib/catalog"
import { useSelection } from "@/lib/selection"

// Cart icon in the header: the add-to-cart photo flies into this button,
// and clicking it slides the cart open without leaving the page.
export function SelectionLink() {
  const { ids, count, hydrated, remove } = useSelection()
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const selected = ids.map((id) => getDesignById(id)).filter((d): d is Design => !!d)

  return (
    <>
      <button
        type="button"
        data-cart-target
        onClick={() => setCartOpen(true)}
        aria-label={`My Mehendi Selection, ${hydrated ? count : 0} selected`}
        className="relative inline-flex min-h-11 min-w-11 items-center justify-center p-2 text-foreground transition-colors hover:text-primary"
      >
        <ShoppingBag className="w-5 h-5" />
        {hydrated && count > 0 && (
          <span
            key={count}
            className="absolute -top-0.5 -right-0.5 min-w-5 h-5 px-1 rounded-full bg-primary text-primary-foreground text-[11px] font-medium flex items-center justify-center animate-in zoom-in-50 duration-300 motion-reduce:animate-none"
          >
            {count}
          </span>
        )}
      </button>

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="right" className="flex w-full flex-col gap-0 sm:max-w-md">
          <SheetHeader className="border-b border-border/50">
            <SheetTitle className="font-serif text-2xl font-normal">My Mehendi Selection</SheetTitle>
            <SheetDescription>
              {selected.length} {selected.length === 1 ? "design" : "designs"} selected
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-4">
            {selected.length === 0 ? (
              <p className="py-16 text-center text-muted-foreground">Your selection is empty. Add designs you love.</p>
            ) : (
              <ul className="space-y-3">
                {selected.map((d) => (
                  <li key={d.id} className="flex gap-3 rounded-2xl border border-border/50 bg-card p-3">
                    <img src={d.mainImage} alt={d.alt} className="h-20 w-16 shrink-0 rounded-xl object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="font-serif text-base text-foreground">{d.title}</p>
                      <p className="text-xs text-muted-foreground">
                        {d.id} · {getCategoryOf(d)?.title}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      aria-label={`Remove ${d.title}`}
                      onClick={() => remove(d.id)}
                      className="text-muted-foreground"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <div className="border-t border-border/50 p-4">
            <Button
              disabled={selected.length === 0}
              onClick={() => {
                setCartOpen(false)
                setCheckoutOpen(true)
              }}
              className="w-full rounded-full bg-primary py-6 text-base text-primary-foreground hover:bg-primary/90"
            >
              Checkout
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  )
}
