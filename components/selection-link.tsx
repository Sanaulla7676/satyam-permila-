"use client"

import { useState } from "react"
import { ShoppingBag, Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetDescription, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { CheckoutDialog } from "@/components/checkout-dialog"
import { getCategoryOf, getDesignById, type Design } from "@/lib/catalog"
import { useSelection } from "@/lib/selection"

// The desktop header and the mobile floating dock open the same cart sheet.
// Product photos fly to the visible cart target for the current viewport.
export function SelectionLink() {
  const { ids, count, hydrated, remove } = useSelection()
  const [cartOpen, setCartOpen] = useState(false)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const selected = ids.map((id) => getDesignById(id)).filter((d): d is Design => !!d)

  return (
    <>
      <button
        type="button"
        data-cart-target-desktop
        onClick={() => setCartOpen(true)}
        aria-label={`Your Mehendi Cart, ${hydrated ? count : 0} items`}
        className="relative hidden min-h-11 min-w-11 items-center justify-center p-2 text-foreground transition-colors hover:text-primary lg:inline-flex"
      >
        <ShoppingBag className="h-5 w-5" />
        {hydrated && count > 0 && (
          <span
            key={count}
            className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1 text-[11px] font-medium text-primary-foreground animate-in zoom-in-50 duration-300 motion-reduce:animate-none"
          >
            {count}
          </span>
        )}
      </button>

      {!cartOpen && !checkoutOpen && (
        <button
          type="button"
          data-cart-target-mobile
          onClick={() => setCartOpen(true)}
          aria-label={`Open your mehendi cart, ${hydrated ? count : 0} items`}
          className="fixed bottom-5 right-5 z-[60] inline-flex h-14 w-14 items-center justify-center rounded-full border border-primary/15 bg-primary text-primary-foreground shadow-[0_12px_36px_rgba(0,0,0,0.2)] transition-transform duration-200 hover:scale-105 active:scale-95 lg:hidden"
        >
          <ShoppingBag className="h-6 w-6" />
          {hydrated && count > 0 && (
            <span
              key={count}
              className="absolute -right-1 -top-1 flex h-6 min-w-6 items-center justify-center rounded-full border-2 border-background bg-foreground px-1 text-[10px] font-semibold text-background animate-in zoom-in-50 duration-300 motion-reduce:animate-none"
            >
              {count}
            </span>
          )}
          <span className="sr-only">Your cart</span>
        </button>
      )}

      <Sheet open={cartOpen} onOpenChange={setCartOpen}>
        <SheetContent side="right" className="flex w-full flex-col gap-0 sm:max-w-md">
          <SheetHeader className="border-b border-border/50">
            <SheetTitle className="font-serif text-2xl font-normal">Your Mehendi Cart</SheetTitle>
            <SheetDescription>
              {selected.length} {selected.length === 1 ? "design" : "designs"} selected
            </SheetDescription>
          </SheetHeader>

          <div className="flex-1 overflow-y-auto p-4">
            {selected.length === 0 ? (
              <p className="py-16 text-center text-muted-foreground">Your cart is empty. Add designs you love.</p>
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
              Continue to booking
            </Button>
          </div>
        </SheetContent>
      </Sheet>

      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </>
  )
}
