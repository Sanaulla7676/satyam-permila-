"use client"

import { useEffect, useRef, useState, type ReactNode, type MouseEvent } from "react"
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion"

export function ScrollReveal({
  children,
  className = "",
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reducedMotion = useReducedMotion()

  return (
    <motion.div
      className={className}
      initial={reducedMotion ? false : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.16 }}
      transition={{ duration: reducedMotion ? 0 : 0.72, delay: reducedMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function Magnetic({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  const reducedMotion = useReducedMotion()
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.25 })
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.25 })

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const dx = event.clientX - rect.left - rect.width / 2
    const dy = event.clientY - rect.top - rect.height / 2
    x.set(Math.max(-11, Math.min(11, dx * 0.16)))
    y.set(Math.max(-9, Math.min(9, dy * 0.16)))
  }

  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      className={className}
      style={reducedMotion ? undefined : { x: springX, y: springY }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  )
}

export function CountUp({
  value,
  suffix = "",
  prefix = "",
  duration = 1400,
  className = "",
}: {
  value: number
  suffix?: string
  prefix?: string
  duration?: number
  className?: string
}) {
  const elementRef = useRef<HTMLSpanElement>(null)
  const [count, setCount] = useState(0)
  const reducedMotion = useReducedMotion()

  useEffect(() => {
    const element = elementRef.current
    if (!element) return

    if (reducedMotion) {
      setCount(value)
      return
    }

    let frame = 0
    let started = false
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || started) return
      started = true
      const startTime = performance.now()
      const tick = (now: number) => {
        const progress = Math.min((now - startTime) / duration, 1)
        const eased = 1 - Math.pow(1 - progress, 3)
        setCount(Math.round(value * eased))
        if (progress < 1) frame = requestAnimationFrame(tick)
      }
      frame = requestAnimationFrame(tick)
      observer.disconnect()
    }, { threshold: 0.45 })

    observer.observe(element)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [duration, reducedMotion, value])

  return (
    <span ref={elementRef} className={className}>
      {prefix}{count.toLocaleString("en-IN")}{suffix}
    </span>
  )
}

export function SilkBackdrop() {
  return (
    <div className="silk-backdrop" aria-hidden="true">
      <span className="silk-backdrop__ribbon silk-backdrop__ribbon--one" />
      <span className="silk-backdrop__ribbon silk-backdrop__ribbon--two" />
      <span className="silk-backdrop__glow" />
    </div>
  )
}

export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode
  className?: string
}) {
  const reducedMotion = useReducedMotion()
  const rotateX = useMotionValue(0)
  const rotateY = useMotionValue(0)
  const springX = useSpring(rotateX, { stiffness: 180, damping: 20 })
  const springY = useSpring(rotateY, { stiffness: 180, damping: 20 })

  const handleMove = (event: MouseEvent<HTMLDivElement>) => {
    if (reducedMotion) return
    const rect = event.currentTarget.getBoundingClientRect()
    const px = (event.clientX - rect.left) / rect.width - 0.5
    const py = (event.clientY - rect.top) / rect.height - 0.5
    rotateX.set(Math.max(-4, Math.min(4, -py * 8)))
    rotateY.set(Math.max(-4, Math.min(4, px * 8)))
  }

  const reset = () => {
    rotateX.set(0)
    rotateY.set(0)
  }

  return (
    <motion.div
      className={className}
      style={reducedMotion ? undefined : { rotateX: springX, rotateY: springY, transformPerspective: 900 }}
      onMouseMove={handleMove}
      onMouseLeave={reset}
    >
      {children}
    </motion.div>
  )
}
