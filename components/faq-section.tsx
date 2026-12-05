"use client"

import { useEffect, useRef } from "react"
import { ScrollBlurText } from "@/components/scroll-blur-text"
import { FaqList } from "@/components/faq-list"
import { homeFaqs } from "@/lib/home-faqs"

// Home page FAQ: answers the questions people ask before they enquire.
export function FaqSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up")
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = sectionRef.current?.querySelectorAll(".reveal")
    elements?.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <section ref={sectionRef} id="faq" className="py-24 lg:py-32 bg-muted/30">
      <div className="max-w-3xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-12 lg:mb-16">
          <p className="reveal opacity-0 text-sm uppercase tracking-[0.2em] text-secondary font-medium mb-4">FAQ</p>
          <ScrollBlurText
            text="Questions, answered"
            className="font-serif text-3xl text-foreground text-balance mb-6 md:text-6xl font-light"
          />
          <p className="reveal opacity-0 animation-delay-400 text-lg text-muted-foreground leading-relaxed">
            Everything to know before you enquire. Still unsure? Message us on WhatsApp.
          </p>
        </div>
        <FaqList faqs={homeFaqs} />
      </div>
    </section>
  )
}
