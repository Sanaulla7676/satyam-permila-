"use client"

import { motion, useReducedMotion } from "framer-motion"

interface AnimatedTextProps {
  text: string
  delay?: number
}

export function AnimatedText({ text, delay = 0 }: AnimatedTextProps) {
  const shouldReduceMotion = useReducedMotion()
  let characterOffset = 0
  const words = text.split(" ").map((word) => {
    const start = characterOffset
    characterOffset += word.length + 1
    return { word, start }
  })

  return (
    <span>
      {words.map(({ word, start }, wordIndex) => (
        <span
          key={wordIndex}
          className={`inline-block whitespace-nowrap ${wordIndex < words.length - 1 ? "mr-[0.25em]" : ""}`}
        >
          {word.split("").map((char, charIndex) => (
            <motion.span
              key={charIndex}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={
                shouldReduceMotion
                  ? { duration: 0 }
                  : {
                      duration: 0.5,
                      delay: delay + (start + charIndex) * 0.03,
                      ease: [0.21, 0.47, 0.32, 0.98],
                    }
              }
              className="inline-block"
            >
              {char}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  )
}
