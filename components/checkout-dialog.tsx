"use client"

import { useState } from "react"
import { Check, Copy } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { getDesignById, type Design } from "@/lib/catalog"
import { useSelection } from "@/lib/selection"
import { buildEnquiryMessage, buildWhatsAppUrl, type EnquiryForm } from "@/lib/whatsapp"

const emptyForm: EnquiryForm = { name: "", phone: "", eventType: "", eventDate: "", location: "", guests: "", notes: "" }

// The checkout form opens as a popup on top of the current page (no page change).
export function CheckoutDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { ids } = useSelection()
  // Form values stay in memory only; they are never written to storage.
  const [form, setForm] = useState<EnquiryForm>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryForm, string>>>({})
  const [opening, setOpening] = useState(false)
  const [copied, setCopied] = useState(false)

  const selected = ids.map((id) => getDesignById(id)).filter((d): d is Design => !!d)

  const set = (key: keyof EnquiryForm) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [key]: e.target.value }))

  const validate = () => {
    const next: Partial<Record<keyof EnquiryForm, string>> = {}
    if (!form.name.trim()) next.name = "Please enter your name."
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Please enter a valid phone number."
    if (!form.eventType.trim()) next.eventType = "Please tell us the type of event."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const message = () => buildEnquiryMessage(form, selected)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setOpening(true)
    const url = buildWhatsAppUrl(message())
    setTimeout(() => {
      window.location.href = url
      setTimeout(() => setOpening(false), 2500)
    }, 500)
  }

  const handleCopy = async () => {
    if (!validate()) return
    try {
      await navigator.clipboard.writeText(message())
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      // clipboard unavailable
    }
  }

  const field = (key: keyof EnquiryForm, label: string, props: React.ComponentProps<"input"> = {}) => (
    <div className="space-y-2">
      <Label htmlFor={`checkout-${key}`}>{label}</Label>
      <Input
        id={`checkout-${key}`}
        value={form[key]}
        onChange={set(key)}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `checkout-${key}-error` : undefined}
        className="rounded-xl"
        {...props}
      />
      {errors[key] && (
        <p id={`checkout-${key}-error`} className="text-sm text-destructive">
          {errors[key]}
        </p>
      )}
    </div>
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92vh] overflow-y-auto rounded-3xl sm:max-w-lg">
        <DialogHeader>
          <DialogTitle className="font-serif text-2xl font-normal">Checkout</DialogTitle>
          <DialogDescription>
            {selected.length} {selected.length === 1 ? "design" : "designs"} selected. Add your event details and we will
            continue on WhatsApp.
          </DialogDescription>
        </DialogHeader>

        {selected.length > 0 && (
          <div className="flex gap-2 overflow-x-auto py-1">
            {selected.map((d) => (
              <img key={d.id} src={d.mainImage} alt={d.title} className="w-12 h-14 rounded-lg object-cover shrink-0" />
            ))}
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-4">
          {field("name", "Name", { autoComplete: "name" })}
          {field("phone", "Phone", { type: "tel", autoComplete: "tel" })}
          {field("eventType", "Event type", { placeholder: "e.g. Wedding, Engagement, Festival" })}
          {field("eventDate", "Event date (optional)", { type: "date" })}
          {field("location", "Event location (optional)")}
          {field("guests", "Number of people (optional)", { inputMode: "numeric" })}
          <div className="space-y-2">
            <Label htmlFor="checkout-notes">Notes or customisations (optional)</Label>
            <Textarea id="checkout-notes" value={form.notes} onChange={set("notes")} className="rounded-xl" rows={3} />
          </div>

          <Button
            type="submit"
            disabled={opening || selected.length === 0}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 rounded-full py-6 text-base"
          >
            {opening ? "Opening WhatsApp…" : "Continue to WhatsApp"}
          </Button>
          <p className="text-sm text-muted-foreground">
            WhatsApp will open with your enquiry ready. Please press Send in WhatsApp.
          </p>
          <Button type="button" variant="outline" onClick={handleCopy} className="w-full rounded-full">
            {copied ? <Check className="mr-2 w-4 h-4" /> : <Copy className="mr-2 w-4 h-4" />}
            {copied ? "Message copied" : "Copy message instead"}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  )
}
