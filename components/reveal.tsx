"use client"

import { useEffect, useRef, type CSSProperties, type ReactNode } from "react"

// Scroll reveal that matches the rest of the site: the same
// `.reveal` + `animate-fade-up` pattern used by the home page sections.
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode
  /** Delay in milliseconds, used to stagger items in a grid. */
  delay?: number
  className?: string
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (typeof IntersectionObserver === "undefined") {
      el.classList.remove("opacity-0")
      return
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-fade-up")
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.1 },
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  const style: CSSProperties | undefined = delay ? { animationDelay: `${delay}ms` } : undefined
  return (
    <div ref={ref} style={style} className={`reveal opacity-0 ${className}`}>
      {children}
    </div>
  )
}
