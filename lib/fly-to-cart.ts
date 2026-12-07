// A copy of the selected design flies into the visible cart icon.
function bump(target: HTMLElement) {
  target.animate(
    [
      { transform: "scale(1) rotate(0deg)" },
      { transform: "scale(1.14) rotate(-6deg)", offset: 0.35 },
      { transform: "scale(0.96) rotate(3deg)", offset: 0.7 },
      { transform: "scale(1) rotate(0deg)" },
    ],
    { duration: 420, easing: "cubic-bezier(.2,.8,.2,1)" },
  )
}

/** Resolves when the photo has landed in the cart (or immediately if it cannot animate). */
export function flyToCart(source: Element | null): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !(source instanceof HTMLImageElement)) return resolve()

    const isMobile = window.matchMedia("(max-width: 1023px)").matches
    const target = document.querySelector<HTMLElement>(
      isMobile ? "[data-cart-target-mobile]" : "[data-cart-target-desktop]",
    )
    if (!target || target.getClientRects().length === 0) return resolve()

    const done = () => {
      bump(target)
      resolve()
    }
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return done()

    const from = source.getBoundingClientRect()
    const to = target.getBoundingClientRect()
    if (from.width === 0 || from.height === 0) return done()

    const dx = to.left + to.width / 2 - (from.left + from.width / 2)
    const dy = to.top + to.height / 2 - (from.top + from.height / 2)
    const endScale = 25 / Math.max(from.width, from.height)

    const ghost = document.createElement("img")
    ghost.src = source.currentSrc || source.src
    ghost.alt = ""
    ghost.setAttribute("aria-hidden", "true")
    Object.assign(ghost.style, {
      position: "fixed",
      left: `${from.left}px`,
      top: `${from.top}px`,
      width: `${from.width}px`,
      height: `${from.height}px`,
      objectFit: "cover",
      borderRadius: "20px",
      boxShadow: "0 18px 40px rgba(0,0,0,0.22)",
      zIndex: "9999",
      pointerEvents: "none",
      transformOrigin: "center center",
      willChange: "transform, opacity",
    })
    document.body.appendChild(ghost)

    const anim = ghost.animate(
      [
        { transform: "translate(0px, 0px) scale(1)", opacity: 1, easing: "ease-out" },
        {
          transform: `translate(${dx * 0.08}px, ${dy * 0.08}px) scale(1.05)`,
          opacity: 1,
          offset: 0.18,
          easing: "cubic-bezier(.2,.8,.2,1)",
        },
        {
          // A clean diagonal arc: on phones this travels down and right into
          // the floating cart; on desktop it follows the header cart position.
          transform: `translate(${dx * 0.58}px, ${dy * 0.48}px) scale(${Math.max(endScale * 3, 0.32)})`,
          opacity: 1,
          offset: 0.62,
          easing: "cubic-bezier(.35,0,.7,1)",
        },
        {
          transform: `translate(${dx}px, ${dy}px) scale(${endScale})`,
          opacity: 0.18,
        },
      ],
      { duration: 760, fill: "forwards" },
    )

    const cleanup = () => {
      ghost.remove()
      done()
    }
    anim.onfinish = cleanup
    anim.oncancel = cleanup
  })
}
