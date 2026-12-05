import type { ReactNode } from "react"
import { PageShell } from "@/components/page-shell"

export type LegalSection = { heading: string; body: ReactNode }

// Shared layout for the legal pages, in the same card style as the rest of the site.
export function LegalPage({
  eyebrow,
  title,
  description,
  updated,
  sections,
}: {
  eyebrow: string
  title: string
  description: string
  updated: string
  sections: LegalSection[]
}) {
  return (
    <PageShell eyebrow={eyebrow} title={title} description={description}>
      <div className="max-w-3xl mx-auto bg-card rounded-3xl border border-border/50 shadow-lg shadow-primary/5 p-6 lg:p-10">
        <p className="text-sm text-muted-foreground mb-8">Last updated: {updated}</p>
        <div className="space-y-8">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-serif text-xl md:text-2xl text-foreground mb-3 font-normal">{s.heading}</h2>
              <div className="space-y-3 text-muted-foreground leading-relaxed">{s.body}</div>
            </section>
          ))}
        </div>
      </div>
    </PageShell>
  )
}