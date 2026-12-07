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

// This is a booking enquiry, not a payment checkout. The final confirmation happens on WhatsApp.
export function CheckoutDialog({ open, onOpenChange }: { open: boolean; onOpenChange: (open: boolean) => void }) {
  const { ids } = useSelection()
  const [form, setForm] = useState<EnquiryForm>(emptyForm)
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryForm, string>>>({})
  const [opening, setOpening] = useState(false)
  const [copied, setCopied] = useState(false)

  const selected = ids.map((id) => getDesignById(id)).filter((design): design is Design => !!design)

  const set = (key: keyof EnquiryForm) => (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setForm((current) => ({ ...current, [key]: event.target.value }))

  const validate = () => {
    const next: Partial<Record<keyof EnquiryForm, string>> = {}
    if (!form.name.trim()) next.name = "Please enter your name."
    if (form.phone.replace(/\D/g, "").length < 10) next.phone = "Please enter a valid 10-digit phone number."
    if (!form.eventType.trim()) next.eventType = "Please tell us the type of event."
    setErrors(next)
    return Object.keys(next).length === 0
  }

  const message = () => buildEnquiryMessage(form, selected)

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault()
    if (!validate()) return
    setOpening(true)
    const url = buildWhatsAppUrl(message())
    window.location.href = url
    window.setTimeout(() => setOpening(false), 2500)
  }

  const handleCopy = async () => {
    if (!validate()) return
    try {
      await navigator.clipboard.writeText(message())
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2500)
    } catch {
      // Clipboard access is unavailable in some browsers; WhatsApp remains the primary action.
    }
  }

  const field = (key: keyof EnquiryForm, label: string, props: React.ComponentProps<"input"> = {}) => (
    <div className="min-w-0 space-y-1.5">
      <Label htmlFor={`booking-${key}`} className="text-xs font-medium text-foreground">
        {label}
      </Label>
      <Input
        id={`booking-${key}`}
        value={form[key]}
        onChange={set(key)}
        aria-invalid={!!errors[key]}
        aria-describedby={errors[key] ? `booking-${key}-error` : undefined}
        className="h-11 rounded-xl border-border/80 bg-background text-sm"
        {...props}
      />
      {errors[key] && (
        <p id={`booking-${key}-error`} className="text-xs text-destructive">
          {errors[key]}
        </p>
      )}
    </div>
  )

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[92svh] w-[calc(100vw-1rem)] overflow-y-auto rounded-[1.5rem] p-5 sm:max-w-xl sm:p-7">
        <DialogHeader className="space-y-2 text-left">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary">Booking enquiry</p>
          <DialogTitle className="font-sans text-2xl font-semibold tracking-[-0.035em] text-foreground">
            Start your booking
          </DialogTitle>
          <DialogDescription className="max-w-md text-sm leading-6">
            Share a few event details. We will confirm availability and the final price with you on WhatsApp.
          </DialogDescription>
        </DialogHeader>

        {selected.length > 0 && (
          <div className="rounded-2xl border border-border/70 bg-muted/30 p-3">
            <div className="mb-2 flex items-center justify-between gap-3">
              <p className="text-xs font-semibold text-foreground">Your selected designs</p>
              <p className="text-[11px] text-muted-foreground">
                {selected.length} {selected.length === 1 ? "design saved" : "designs saved"}
              </p>
            </div>
            <div className="flex gap-2 overflow-x-auto pb-1">
              {selected.slice(0, 6).map((design) => (
                <img
                  key={design.id}
                  src={design.mainImage}
                  alt={design.title}
                  className="h-14 w-12 shrink-0 rounded-lg object-cover"
                />
              ))}
              {selected.length > 6 && (
                <span className="flex h-14 min-w-12 shrink-0 items-center justify-center rounded-lg bg-background px-2 text-xs font-medium text-muted-foreground">
                  +{selected.length - 6}
                </span>
              )}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          <section className="space-y-3">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Your details</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">How should we contact you?</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {field("name", "Your name *", { autoComplete: "name", placeholder: "Enter your name", required: true })}
              {field("phone", "Phone number *", {
                type: "tel",
                inputMode: "tel",
                autoComplete: "tel",
                placeholder: "+91 98765 43210",
                required: true,
              })}
            </div>
          </section>

          <section className="space-y-3 rounded-2xl bg-muted/35 p-3.5 sm:p-4">
            <div>
              <h3 className="text-sm font-semibold text-foreground">Event details</h3>
              <p className="mt-0.5 text-xs text-muted-foreground">Only the event type is required to start.</p>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              {field("eventType", "What is the occasion? *", {
                placeholder: "Wedding, engagement, festival…",
                required: true,
              })}
              {field("eventDate", "Event date (optional)", { type: "date" })}
              {field("location", "Event location (optional)", { placeholder: "Area or city" })}
              {field("guests", "Number of people (optional)", { inputMode: "numeric", placeholder: "Approximate count" })}
            </div>
          </section>

          <div className="space-y-1.5">
            <Label htmlFor="booking-notes" className="text-xs font-medium text-foreground">
              Anything else? <span className="font-normal text-muted-foreground">(optional)</span>
            </Label>
            <Textarea
              id="booking-notes"
              value={form.notes}
              onChange={set("notes")}
              className="min-h-20 rounded-xl border-border/80 bg-background text-sm"
              rows={3}
              placeholder="Share preferred designs, coverage or any special requests."
            />
          </div>

          <div className="space-y-2 border-t border-border/70 pt-4">
            <Button
              type="submit"
              disabled={opening || selected.length === 0}
              className="h-12 w-full rounded-full bg-primary text-sm font-semibold text-primary-foreground hover:bg-primary/90"
            >
              {opening ? "Opening WhatsApp…" : "Continue on WhatsApp"}
            </Button>
            <p className="text-center text-[11px] leading-5 text-muted-foreground">
              No payment is collected here. WhatsApp opens with your enquiry ready to send.
            </p>
            <Button type="button" variant="ghost" onClick={handleCopy} className="h-10 w-full rounded-full text-xs">
              {copied ? <Check className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
              {copied ? "Enquiry copied" : "Copy enquiry instead"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}
