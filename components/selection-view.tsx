"use client"

import { useState } from "react"
import Link from "next/link"
import { Trash2 } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"
import { CheckoutDialog } from "@/components/checkout-dialog"
import { getCategoryOf, getDesignById, type Design } from "@/lib/catalog"
import { useSelection } from "@/lib/selection"

export function SelectionView() {
  const { ids, hydrated, remove, clear } = useSelection()
  const [removing, setRemoving] = useState<string | null>(null)
  const [checkoutOpen, setCheckoutOpen] = useState(false)

  const selected = ids.map((id) => getDesignById(id)).filter((d): d is Design => !!d)

  const handleRemove = (id: string) => {
    setRemoving(id)
    setTimeout(() => {
      remove(id)
      setRemoving(null)
    }, 250)
  }

  if (!hydrated) return <div className="min-h-[40vh]" />

  if (selected.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="font-serif text-2xl text-foreground mb-3 font-light">Your cart is empty</p>
        <p className="text-muted-foreground mb-8">Browse our designs and add your favourites to the cart.</p>
        <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-full px-8 py-6 text-base">
          <Link href="/designs">Browse Designs</Link>
        </Button>
      </div>
    )
  }

  return (
    <div className="grid lg:grid-cols-5 gap-10 lg:gap-12 items-start">
      <div className="lg:col-span-3">
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-muted-foreground">
            {selected.length} {selected.length === 1 ? "design" : "designs"} selected
          </p>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                Clear selection
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Clear your selection?</AlertDialogTitle>
                <AlertDialogDescription>This removes all saved designs from My Mehendi Selection.</AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Keep designs</AlertDialogCancel>
                <AlertDialogAction onClick={clear}>Clear all</AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>

        <ul className="space-y-4">
          {selected.map((d) => (
            <li
              key={d.id}
              className={`flex gap-4 bg-card rounded-2xl p-4 border border-border/50 shadow-lg shadow-primary/5 transition-all duration-300 motion-reduce:transition-none ${
                removing === d.id ? "opacity-0 -translate-x-4" : "opacity-100"
              }`}
            >
              <Link href={`/design/${d.slug}`} className="shrink-0">
                <img src={d.mainImage} alt={d.alt} loading="lazy" className="w-20 h-24 rounded-xl object-cover" />
              </Link>
              <div className="flex-1 min-w-0">
                <h3 className="font-serif text-lg text-foreground">{d.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {d.id} · {getCategoryOf(d)?.title} · {d.coverage}
                </p>
                <Link href={`/design/${d.slug}`} className="text-sm text-primary hover:underline">
                  View details
                </Link>
              </div>
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Remove ${d.title}`}
                onClick={() => handleRemove(d.id)}
                className="text-muted-foreground"
              >
                <Trash2 className="w-4 h-4" />
              </Button>
            </li>
          ))}
        </ul>
      </div>

      <div className="lg:col-span-2 bg-card rounded-3xl border border-border/50 shadow-lg shadow-primary/5 p-6 lg:p-8 space-y-5 lg:sticky lg:top-32">
        <h2 className="font-serif text-2xl text-foreground font-normal">Ready to book?</h2>
        <p className="text-muted-foreground">
          Your designs are saved. Add your event details and send the booking enquiry on WhatsApp.
        </p>
        <Button
          type="button"
          onClick={() => setCheckoutOpen(true)}
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full py-6 text-base"
        >
          Continue to booking
        </Button>
      </div>

      <CheckoutDialog open={checkoutOpen} onOpenChange={setCheckoutOpen} />
    </div>
  )
}
