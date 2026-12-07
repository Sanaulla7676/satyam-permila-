import Link from "next/link"
import Image from "next/image"
import { MessageCircle, MapPin, Phone } from "lucide-react"
import { areaCollections, styleCollections } from "@/lib/collections"
import { occasions } from "@/lib/occasion-data"
import { pricePackages, formatPackagePrice } from "@/lib/pricing"
import { SITE_ADDRESS_LINE, SITE_PHONE, SITE_PHONE_DISPLAY } from "@/lib/site"

const footerLinks = {
  occasions: [
    { label: "All occasions", href: "/occasions" },
    ...occasions.map((occasion) => ({ label: occasion.title, href: `/occasions/${occasion.slug}` })),
  ],
  packages: [
    { label: "All prices & packages", href: "/pricing" },
    ...pricePackages.map((item) => ({ label: `${item.title} · ${formatPackagePrice(item.price)}`, href: `/packages/${item.slug}` })),
  ],
  designs: [
    ...areaCollections.map((collection) => ({ label: collection.title, href: `/designs/${collection.slug}` })),
    ...styleCollections.slice(0, 5).map((collection) => ({ label: collection.title, href: `/designs/${collection.slug}` })),
    { label: "All designs", href: "/designs" },
  ],
  explore: [
    { label: "Articles & artwork references", href: "/articles" },
    { label: "Mehndi preparation guide", href: "/mehndi-guide" },
    { label: "Frequently asked questions", href: "/faq" },
    { label: "About us", href: "/about" },
    { label: "Services", href: "/services" },
    { label: "Gallery", href: "/gallery" },
  ],
  contact: [
    { label: "Contact page", href: "/contact" },
    { label: "WhatsApp", href: `https://wa.me/${SITE_PHONE.replace(/\D/g, "")}?text=Hello%20Satyam%20Mehndi%20Arts%2C%20I%20would%20like%20to%20enquire%20about%20mehendi.` },
    { label: "Call us", href: `tel:${SITE_PHONE}` },
    { label: "Directions", href: "https://www.google.com/maps/search/?api=1&query=56+Cross+12th+Main+Rd+3rd+Block+Rajajinagar+Bengaluru+560010" },
  ],
}

export function Footer() {
  return (
    <footer className="bg-foreground py-16 text-background lg:py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-16 grid gap-10 sm:grid-cols-2 lg:grid-cols-7 lg:gap-7">
          <div className="lg:col-span-2">
            <Link href="/" aria-label="Satyam Mehndi Arts home" className="mb-6 inline-flex items-center">
              <Image
                src="/images/satyam-mehndi-logo.webp"
                alt="Satyam Mehndi Arts"
                width={450}
                height={195}
                sizes="180px"
                className="h-16 w-auto rounded-md object-contain sm:h-[4.5rem]"
              />
            </Link>
            <p className="mb-6 max-w-sm leading-relaxed text-background/70">
              Mehndi designs for brides, festivals and family celebrations in Bengaluru. Browse the collections and enquire directly with the artist.
            </p>
            <div className="space-y-3 text-sm text-background/70">
              <div className="flex items-center gap-3"><MessageCircle className="h-4 w-4 shrink-0" /><span>WhatsApp: {SITE_PHONE_DISPLAY}</span></div>
              <div className="flex items-center gap-3"><Phone className="h-4 w-4 shrink-0" /><span>{SITE_PHONE_DISPLAY}</span></div>
              <div className="flex items-start gap-3"><MapPin className="mt-0.5 h-4 w-4 shrink-0" /><span>{SITE_ADDRESS_LINE}</span></div>
            </div>
          </div>

          <div>
            <h2 className="mb-4 font-medium text-background">Occasions</h2>
            <ul className="space-y-3">
              {footerLinks.occasions.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-background/70 transition-colors hover:text-background">{link.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-medium text-background">Packages</h2>
            <ul className="space-y-3">
              {footerLinks.packages.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-background/70 transition-colors hover:text-background">{link.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-medium text-background">Designs</h2>
            <ul className="space-y-3">
              {footerLinks.designs.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-background/70 transition-colors hover:text-background">{link.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-medium text-background">Explore</h2>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-background/70 transition-colors hover:text-background">{link.label}</Link></li>)}
            </ul>
          </div>

          <div>
            <h2 className="mb-4 font-medium text-background">Contact</h2>
            <ul className="space-y-3">
              {footerLinks.contact.map((link) => <li key={link.href}><Link href={link.href} className="text-sm text-background/70 transition-colors hover:text-background">{link.label}</Link></li>)}
              <li><Link href="/privacy-policy" className="text-sm text-background/70 transition-colors hover:text-background">Privacy policy</Link></li>
              <li><Link href="/terms" className="text-sm text-background/70 transition-colors hover:text-background">Terms of service</Link></li>
            </ul>
          </div>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-background/10 pt-8 md:flex-row">
          <p className="text-sm text-background/50">© {new Date().getFullYear()} Satyam Mehndi Arts. All rights reserved.</p>
          <Link href="/legal-notice" className="text-sm text-background/50 transition-colors hover:text-background">Legal notice</Link>
        </div>
      </div>
    </footer>
  )
}
