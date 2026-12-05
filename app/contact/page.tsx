import type { Metadata } from "next"
import { MapPin, MessageCircle, Phone } from "lucide-react"
import { PageShell } from "@/components/page-shell"
import { Button } from "@/components/ui/button"

const phoneDisplay = "099868 89733"
const whatsappUrl = "https://wa.me/919986889733?text=Hello%20Satyam%20Mehndi%20Arts%2C%20I%20would%20like%20to%20enquire%20about%20mehendi."
const address = "56 Cross, 12th Main Rd, 3rd Block, Rajajinagar, Bengaluru, Karnataka 560010"
const directionsUrl = "https://www.google.com/maps/search/?api=1&query=56+Cross+12th+Main+Rd+3rd+Block+Rajajinagar+Bengaluru+Karnataka+560010"

export const metadata: Metadata = {
  title: "Contact — Satyam Mehndi Arts",
  description: "Contact Satyam Mehndi Arts in Rajajinagar, Bengaluru by phone or WhatsApp.",
}

export default function ContactPage() {
  return (
    <PageShell
      eyebrow="Get in Touch"
      title="Contact the Artist"
      description="Share your event details and the design references you like. Enquiries are handled directly by phone or WhatsApp."
    >
      <div className="grid md:grid-cols-3 gap-6">
        <article className="bg-card rounded-3xl border border-border/50 shadow-lg shadow-primary/5 p-6 lg:p-8">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
            <Phone className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-xl text-foreground mb-3">Call</h2>
          <p className="text-muted-foreground mb-6">{phoneDisplay}</p>
          <Button asChild variant="outline" className="rounded-full w-full">
            <a href="tel:+919986889733">Call the Artist</a>
          </Button>
        </article>
        <article className="bg-card rounded-3xl border border-border/50 shadow-lg shadow-primary/5 p-6 lg:p-8">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
            <MessageCircle className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-xl text-foreground mb-3">WhatsApp</h2>
          <p className="text-muted-foreground mb-6">Send an enquiry about your event and preferred designs.</p>
          <Button asChild className="rounded-full w-full bg-primary text-primary-foreground hover:bg-primary/90">
            <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">Open WhatsApp</a>
          </Button>
        </article>
        <article className="bg-card rounded-3xl border border-border/50 shadow-lg shadow-primary/5 p-6 lg:p-8">
          <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center mb-6">
            <MapPin className="w-5 h-5" />
          </div>
          <h2 className="font-serif text-xl text-foreground mb-3">Location</h2>
          <p className="text-muted-foreground leading-relaxed mb-6">{address}</p>
          <Button asChild variant="outline" className="rounded-full w-full">
            <a href={directionsUrl} target="_blank" rel="noopener noreferrer">Get Directions</a>
          </Button>
        </article>
      </div>
    </PageShell>
  )
}
