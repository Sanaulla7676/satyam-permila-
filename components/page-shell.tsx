import type { ReactNode } from "react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"

export function PageShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string
  title: string
  description?: string
  children: ReactNode
}) {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <section className="page-shell-section pt-28 pb-20 md:pt-40 md:pb-24 lg:pb-32">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16 lg:mb-20">
            <p className="text-sm uppercase tracking-[0.2em] text-secondary font-medium mb-4">{eyebrow}</p>
            <h1 className="font-serif text-3xl md:text-5xl lg:text-6xl text-foreground text-balance mb-6 font-light">
              {title}
            </h1>
            {description && (
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">{description}</p>
            )}
          </div>
          {children}
        </div>
      </section>
      <Footer />
    </main>
  )
}