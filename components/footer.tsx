import Link from "next/link"
import { MessageCircle, MapPin, Phone } from "lucide-react"
import { areaCollections, styleCollections } from "@/lib/collections"

const footerLinks = {
  produits: [
    ...areaCollections.map((c) => ({ label: c.title, href: `/designs/${c.slug}` })),
    { label: "All designs", href: "/designs" },
  ],
  styles: styleCollections.map((c) => ({ label: c.title, href: `/designs/${c.slug}` })),
  entreprise: [
    { label: "About us", href: "/about" },
    { label: "How it works", href: "/#science" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
    { label: "FAQ", href: "/#faq" },
    { label: "Find us", href: "/#temoignages" },
    { label: "Contact", href: "/contact" },
  ],
  ressources: [
    { label: "WhatsApp", href: "https://wa.me/919986889733?text=Hello%20Satyam%20Mehndi%20Arts%2C%20I%20would%20like%20to%20enquire%20about%20mehendi." },
    { label: "Call us", href: "tel:+919986889733" },
    { label: "Directions", href: "https://www.google.com/maps/search/?api=1&query=56+Cross+12th+Main+Rd+3rd+Block+Rajajinagar+Bengaluru+560010" },
    { label: "Back to top", href: "#" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground text-background py-16 lg:py-16">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-6 gap-12 lg:gap-8 mb-16">
          {/* Brand */}
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-6">
              <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center">
                <span className="text-foreground font-serif text-sm font-medium">S</span>
              </div>
              <span className="font-serif text-xl font-medium text-background">Satyam Mehndi Arts</span>
            </Link>
            <p className="text-background/70 leading-relaxed mb-6 max-w-sm">
              Mehendi designs for brides and celebrations in Bengaluru. Browse our designs and enquire on WhatsApp.
            </p>
            <div className="space-y-3 text-sm text-background/70">
              <div className="flex items-center gap-3">
                <MessageCircle className="w-4 h-4" />
                <span>WhatsApp: 099868 89733</span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-4 h-4" />
                <span>099868 89733</span>
              </div>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4" />
                <span>56 Cross, 12th Main Rd, 3rd Block, Rajajinagar, Bengaluru, Karnataka 560010</span>
              </div>
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-medium text-background mb-4">Designs</h4>
            <ul className="space-y-3">
              {footerLinks.produits.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-background mb-4">Styles</h4>
            <ul className="space-y-3">
              {footerLinks.styles.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-background mb-4">Explore</h4>
            <ul className="space-y-3">
              {footerLinks.entreprise.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-medium text-background mb-4">Contact</h4>
            <ul className="space-y-3">
              {footerLinks.ressources.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-sm text-background/70 hover:text-background transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div className="border-t border-background/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-sm text-background/50">© 2026 Satyam Mehndi Arts. All rights reserved.</p>
          <div className="flex gap-6 text-sm text-background/50">
            <Link href="/legal-notice" className="hover:text-background transition-colors">
              Legal notice
            </Link>
            <Link href="/privacy-policy" className="hover:text-background transition-colors">
              Privacy policy
            </Link>
            <Link href="/terms" className="hover:text-background transition-colors">
              Terms of service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
