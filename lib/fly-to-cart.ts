// "Add to cart" animation: a copy of the design photo pops up, arcs across the
// screen and shrinks into the cart icon (any element with data-cart-target).

function bump(target: HTMLElement) {
  target.animate(
    [
      { transform: "scale(1) rotate(0deg)" },
      { transform: "scale(1.35) rotate(-10deg)", offset: 0.35 },
      { transform: "scale(0.92) rotate(6deg)", offset: 0.65 },
      { transform: "scale(1) rotate(0deg)" },
    ],
    { duration: 500, easing: "ease-out" },
  )
}

/** Resolves when the photo has landed in the cart (or immediately if it can't animate). */
export function flyToCart(source: Element | null): Promise<void> {
  return new Promise((resolve) => {
    if (typeof window === "undefined" || !(source instanceof HTMLImageElement)) return resolve()

    const target = Array.from(document.querySelectorAll<HTMLElement>("[data-cart-target]")).find(
      (el) => el.getClientRects().length > 0,
    )
    if (!target) return resolve()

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
    const endScale = 26 / Math.max(from.width, from.height)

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
      boxShadow: "0 18px 40px rgba(0,0,0,0.28)",
      zIndex: "9999",
      pointerEvents: "none",
      transformOrigin: "center center",
      willChange: "transform, opacity",
    })
    document.body.appendChild(ghost)

    const anim = ghost.animate(
      [
        { transform: "translate(0px, 0px) scale(1)", opacity: 1, easing: "ease-out" },
        // pop up
        { transform: "translate(0px, -14px) scale(1.07)", opacity: 1, offset: 0.2, easing: "cubic-bezier(.55,0,.4,1)" },
        // arc towards the cart
        {
          transform: `translate(${dx * 0.55}px, ${dy * 0.35 - 80}px) scale(${Math.max(endScale * 6, 0.3)})`,
          opacity: 1,
          offset: 0.6,
          easing: "cubic-bezier(.5,0,.9,.6)",
        },
        // land in the cart
        { transform: `translate(${dx}px, ${dy}px) scale(${endScale})`, opacity: 0.35 },
      ],
      { duration: 900, fill: "forwards" },
    )

    const cleanup = () => {
      ghost.remove()
      done()
    }
    anim.onfinish = cleanup
    anim.oncancel = cleanup
  })
}
