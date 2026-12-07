"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion } from "framer-motion"
import { usePathname } from "next/navigation"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SelectionLink } from "@/components/selection-link"
import { Magnetic } from "@/components/reactbits-effects"

const navigation = [
  { label: "Pricing", href: "/pricing", sectionId: "pricing" },
  { label: "Occasions", href: "/occasions", sectionId: "occasions" },
  { label: "Designs", href: "/designs" },
  { label: "Articles", href: "/articles" },
  { label: "Mehndi Guide", href: "/mehndi-guide" },
  { label: "FAQ", href: "/faq" },
  { label: "Contact", href: "/contact" },
]

const whatsappUrl =
  "https://wa.me/919986889733?text=Hello%20Satyam%20Mehndi%20Arts%2C%20I%20would%20like%20to%20enquire%20about%20mehendi."

export function Header() {
  const pathname = usePathname()
  const [isOpen, setIsOpen] = useState(false)
  const [activeHref, setActiveHref] = useState("")

  useEffect(() => {
    setIsOpen(false)
    setActiveHref(pathname === "/" ? "" : pathname)
  }, [pathname])

  useEffect(() => {
    if (pathname !== "/") return

    const sections = navigation
      .filter((item) => item.sectionId)
      .flatMap((item) => item.sectionId ? [document.getElementById(item.sectionId)] : [])
      .filter((section): section is HTMLElement => section !== null)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveHref(visible.target.id === "pricing" ? "/pricing" : "/occasions")
      },
      { rootMargin: "-28% 0px -58% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [pathname])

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

          <div className="hidden items-center gap-0.5 rounded-full bg-background/35 p-1 xl:flex" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setActiveHref(item.href)}
                aria-current={activeHref === item.href ? "page" : undefined}
                className="relative rounded-full px-2.5 py-2 text-xs text-muted-foreground transition-colors hover:text-foreground 2xl:px-3 2xl:text-sm"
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
              className="min-h-11 min-w-11 rounded-full p-2 transition-colors hover:bg-muted xl:hidden"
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
          <div id="mobile-navigation" className="max-h-[calc(100dvh-6rem)] overflow-y-auto overscroll-contain border-t border-border/50 px-4 py-4 sm:px-6 sm:py-6 xl:hidden">
            <div className="flex flex-col gap-2">
              {navigation.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={activeHref === item.href ? "page" : undefined}
                  className={`min-h-11 rounded-full px-4 py-3 text-base transition-colors hover:bg-muted hover:text-foreground ${activeHref === item.href ? "bg-muted text-foreground" : "text-muted-foreground"}`}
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
