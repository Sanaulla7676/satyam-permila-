"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SelectionLink } from "@/components/selection-link"
import { Magnetic } from "@/components/reactbits-effects"

const navigation = [
  { label: "Pricing", href: "/#pricing", target: "pricing" },
  { label: "Occasions", href: "/#occasions", target: "occasions" },
  { label: "Designs", href: "/designs" },
  { label: "Mehndi Guide", href: "/mehndi-guide" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
]

const whatsappUrl =
  "https://wa.me/919986889733?text=Hello%20Satyam%20Mehndi%20Arts%2C%20I%20would%20like%20to%20enquire%20about%20mehendi."

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const [activeHref, setActiveHref] = useState("/#pricing")

  useEffect(() => {
    const sections = navigation
      .filter((item) => item.target)
      .map((item) => document.getElementById(item.target!))
      .filter((section): section is HTMLElement => section !== null)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveHref(`/#${visible.target.id}`)
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className="fixed left-0 right-0 top-0 z-50 p-2 sm:p-6">
      <nav className="mx-auto max-w-7xl rounded-3xl border border-border/50 bg-background/80 shadow-lg backdrop-blur-md">
        <div className="flex h-16 items-center justify-between px-3 sm:h-20 sm:px-6 lg:px-8">
          <Link href="/" aria-label="Satyam Mehndi Arts home" className="flex shrink-0 items-center">
            <Image
              src="/images/satyam-mehndi-logo.webp"
              alt="Satyam Mehndi Arts"
              width={450}
              height={195}
              priority
              sizes="(max-width: 640px) 116px, 132px"
              className="h-12 w-auto rounded-md object-contain sm:h-14"
            />
          </Link>

          <div className="hidden items-center gap-1 rounded-full bg-background/35 p-1 lg:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                className="relative rounded-full px-3 py-2 text-sm text-muted-foreground transition-colors hover:text-foreground"
              >
                {activeHref === item.href && (
                  <motion.span
                    layoutId="satyam-pill-nav"
                    className="absolute inset-0 rounded-full bg-muted"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </Link>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <div className="flex items-center"><SelectionLink /></div>
            <div className="hidden md:block">
              <Magnetic>
                <Button asChild className="rounded-full bg-primary px-6 text-primary-foreground hover:bg-primary/90">
                  <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp</a>
                </Button>
              </Magnetic>
            </div>
            <button
              className="min-h-11 min-w-11 rounded-full p-2 transition-colors hover:bg-muted lg:hidden"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle menu"
              aria-expanded={isOpen}
              aria-controls="mobile-navigation"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isOpen && (
          <div id="mobile-navigation" className="border-t border-border/50 px-6 py-6 lg:hidden">
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`rounded-full px-4 py-3 text-lg transition-colors hover:bg-muted hover:text-foreground ${activeHref === item.href ? "bg-muted text-foreground" : "text-muted-foreground"}`}
                  onClick={() => {
                    setActiveHref(item.href)
                    setIsOpen(false)
                  }}
                >
                  {item.label}
                </Link>
              ))}
              <Button asChild className="mt-3 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">WhatsApp Enquiry</a>
              </Button>
            </div>
          </div>
        )}
      </nav>
    </header>
  )
}
