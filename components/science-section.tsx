"use client"

import { useEffect, useRef, useState } from "react"
import { Users, Images, Palette, MessageCircle } from "lucide-react"
import { ScrollBlurText } from "./scroll-blur-text"
import { designs } from "@/lib/catalog"
import { collections } from "@/lib/collections"
import { MehendiDesignsCarousel } from "@/components/mehendi-designs-carousel"

const stats = [
  { icon: Images, value: String(designs.length), label: "Design references" },
  { icon: Palette, value: String(collections.length), label: "Design collections" },
  { icon: Users, value: "0", label: "Accounts required" },
  { icon: MessageCircle, value: "1", label: "WhatsApp destination" },
]

const principles = [
  {
    number: "01",
    title: "Browse the designs",
    description: "Explore bridal, feet and back-hand mehendi styles and note the designs you love.",
  },
  {
    number: "02",
    title: "Share your event details",
    description: "Tell us your event type, date and location along with your chosen designs.",
  },
  {
    number: "03",
    title: "Confirm on WhatsApp",
    description: "Message us on WhatsApp and we will confirm availability and share a quote.",
  },
]

export function ScienceSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [animatedValues, setAnimatedValues] = useState<{ [key: string]: number }>({})
  const [hasAnimated, setHasAnimated] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up")
            if (!hasAnimated) {
              setHasAnimated(true)
              stats.forEach((stat) => {
                animateCounter(stat.value, stat.label)
              })
            }
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [hasAnimated])

  const animateCounter = (value: string, label: string) => {
    const decimals = value.includes(".") ? 1 : 0
    const numericValue = Number.parseFloat(value.replace(/[^0-9.]/g, ""))
    const duration = 2000
    const steps = 60
    const increment = numericValue / steps
    let currentStep = 0

    const timer = setInterval(() => {
      currentStep++
      const currentValue = Math.min(Number((increment * currentStep).toFixed(decimals)), numericValue)
      setAnimatedValues((prev) => ({ ...prev, [label]: currentValue }))

      if (currentStep >= steps) {
        clearInterval(timer)
      }
    }, duration / steps)
  }

  const formatValue = (originalValue: string, animatedValue: number | undefined) => {
    if (animatedValue === undefined) return "0"

    if (originalValue.includes(".")) return animatedValue.toFixed(1)

    if (originalValue.includes("%")) return `${animatedValue}%`
    if (originalValue.includes("K+")) return `${animatedValue}K+`
    if (originalValue.includes("+")) return `${animatedValue}+`
    return `${animatedValue}`
  }

  return (
    <section ref={sectionRef} id="science" className="py-24 lg:py-32 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16 lg:mb-20">
          <p className="reveal opacity-0 text-sm uppercase tracking-[0.2em] text-primary-foreground/70 font-medium mb-4">
            How It Works
          </p>
          <ScrollBlurText
            text="Booking made simple"
            className="font-serif text-3xl md:text-4xl text-primary-foreground text-balance mb-6 lg:text-7xl font-light"
          />
          <p className="reveal opacity-0 animation-delay-400 text-lg text-primary-foreground/80 max-w-2xl mx-auto leading-relaxed">
            Browse the designs, pick your favourites and message us on WhatsApp. We confirm availability and share a quote.
          </p>
        </div>

        <MehendiDesignsCarousel />

        {/* Stats Grid */}
        <div className="reveal opacity-0 animation-delay-400 grid grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center">
              <div className="w-14 h-14 rounded-2xl bg-primary-foreground/10 flex items-center justify-center mx-auto mb-4">
                <stat.icon className="w-6 h-6 text-primary-foreground" />
              </div>
              <div className="font-serif text-4xl md:text-5xl font-medium text-primary-foreground mb-2">
                {formatValue(stat.value, animatedValues[stat.label])}
              </div>
              <div className="text-sm text-primary-foreground/70">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Principles */}
        <div className="grid lg:grid-cols-3 gap-8 lg:gap-12">
          {principles.map((principle, index) => (
            <div
              key={principle.number}
              className={`reveal opacity-0 ${index === 1 ? "animation-delay-200" : index === 2 ? "animation-delay-400" : ""}`}
            >
              <div className="border-t border-primary-foreground/20 pt-8">
                <span className="text-sm font-medium text-primary-foreground/50 mb-4 block">{principle.number}</span>
                <h3 className="font-serif text-xl md:text-2xl font-medium text-primary-foreground mb-4">
                  {principle.title}
                </h3>
                <p className="text-primary-foreground/70 leading-relaxed">{principle.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
