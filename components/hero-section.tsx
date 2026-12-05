"use client"

import { useEffect, useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { AnimatedText } from "@/components/animated-text"
import { Magnetic, ScrollReveal } from "@/components/reactbits-effects"
import { useReducedMotion } from "framer-motion"

const whatsappUrl =
  "https://wa.me/919986889733?text=Hello%20Satyam%20Mehndi%20Arts%2C%20I%20would%20like%20to%20enquire%20about%20mehendi."

export function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [scrollProgress, setScrollProgress] = useState(0)
  const prefersReducedMotion = useReducedMotion()

  useEffect(() => {
    if (prefersReducedMotion) {
      setScrollProgress(1)
      return
    }

    let frame = 0
    const handleScroll = () => {
      if (!sectionRef.current) return
      cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        const sectionHeight = sectionRef.current?.offsetHeight ?? window.innerHeight
        const progress = Math.max(0, Math.min(window.scrollY / (sectionHeight * 0.42), 1))
        setScrollProgress(progress)
      })
    }

    window.addEventListener("scroll", handleScroll, { passive: true })
    handleScroll()
    return () => {
      window.removeEventListener("scroll", handleScroll)
      cancelAnimationFrame(frame)
    }
  }, [prefersReducedMotion])

  // Scroll Expand treatment: the inset image frame grows into the full viewport.
  const frameInset = prefersReducedMotion ? 0 : 18 * (1 - scrollProgress)
  const scale = prefersReducedMotion ? 1 : 0.975 + scrollProgress * 0.025
  const borderRadius = prefersReducedMotion ? 0 : 30 * (1 - scrollProgress)

  return (
    <section ref={sectionRef} className="hero-section relative min-h-screen flex items-center overflow-hidden bg-background pt-20">
      <div
        className="absolute inset-0 overflow-hidden will-change-[inset,border-radius,transform]"
        style={{
          inset: `${frameInset}px`,
          transform: `scale(${scale})`,
          borderRadius: `${borderRadius}px`,
        }}
      >
        <img
          src="/images/hero-bride.jpg"
          alt="Bride in a sage green outfit showing intricate bridal mehndi on her hand and forearm"
          fetchPriority="high"
          className={`h-full w-full object-cover object-center md:object-[30%_center] ${prefersReducedMotion ? "" : "animate-zoom-in"}`}
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/60 via-foreground/40 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/25 via-transparent to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 lg:px-8 lg:py-32">
        <div className="max-w-2xl">
          <ScrollReveal>
            <p className="mb-6 text-sm font-medium uppercase tracking-[0.2em] text-background">
              Mehndi Designer · Bengaluru
            </p>
          </ScrollReveal>
          <h1 className="mb-8 font-serif text-4xl font-medium leading-[1.1] text-background text-balance md:text-5xl lg:text-6xl xl:text-7xl">
            <AnimatedText text="Adorn your hands" delay={0.2} />
            <br />
            <span className="text-accent">
              <AnimatedText text="with mehendi" delay={0.6} />
            </span>
          </h1>
          <ScrollReveal delay={0.18}>
            <p className="mb-10 mr-0 pr-0 text-lg leading-relaxed text-background/90 md:text-base">
              Intricate bridal and festive mehendi designs by Satyam Mehndi Arts in Rajajinagar, Bengaluru. Browse designs and enquire on WhatsApp.
            </p>
          </ScrollReveal>
          <div className="flex flex-col gap-4 sm:flex-row">
            <Magnetic>
              <Button
                asChild
                size="lg"
                className="group rounded-full bg-primary px-8 py-6 text-base text-primary-foreground hover:bg-primary/90"
              >
                <a href="/designs">
                  Browse Designs
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
              </Button>
            </Magnetic>
            <Magnetic>
              <Button
                asChild
                size="lg"
                variant="outline"
                className="rounded-full border-background/30 bg-transparent px-8 py-6 text-base text-background backdrop-blur-sm hover:bg-background/10"
              >
                <a href={whatsappUrl} target="_blank" rel="noopener noreferrer">
                  WhatsApp Enquiry
                </a>
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  )
}
