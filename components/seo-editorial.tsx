"use client"

import Link from "next/link"
import { ChevronRight } from "lucide-react"
import { FaqList } from "@/components/faq-list"
import type { ContentTable, EditorialSection, RelatedPage } from "@/lib/seo-content"
import type { Faq } from "@/lib/collections"

export type PageJump = { id: string; label: string }

export function OnThisPage({ items }: { items: PageJump[] }) {
  return (
    <nav aria-label="On this page" className="mb-10 rounded-2xl border border-border/70 bg-card/80 p-4 sm:p-5">
      <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">On this page</p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            className="inline-flex min-h-9 items-center rounded-full border border-border/70 bg-background px-3 py-2 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
          >
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  )
}

export function ContentTable({ table }: { table: ContentTable }) {
  return (
    <section className="mt-10 rounded-3xl border border-border/70 bg-card p-4 shadow-sm sm:p-6 lg:p-8" aria-label={table.caption}>
      <div className="mb-5">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Quick comparison</p>
        <h2 className="mt-2 font-serif text-2xl font-light tracking-tight text-foreground sm:text-3xl">{table.caption}</h2>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-border/70" tabIndex={0} role="region" aria-label={`${table.caption} table. Scroll horizontally to read all columns.`}>
        <table className="w-full min-w-[560px] border-collapse text-left text-sm">
          <thead className="bg-muted/70">
            <tr>
              {table.headers.map((header) => (
                <th key={header} scope="col" className="border-b border-border/70 px-4 py-3 font-semibold text-foreground">{header}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {table.rows.map((row, rowIndex) => (
              <tr key={`${row[0]}-${rowIndex}`} className="odd:bg-background even:bg-muted/20">
                {row.map((cell, cellIndex) => (
                  <td key={`${rowIndex}-${cellIndex}`} className="border-b border-border/50 px-4 py-3.5 align-top leading-6 text-muted-foreground last:border-b-0">
                    {cellIndex === 0 ? <span className="font-semibold text-foreground">{cell}</span> : cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {table.note && <p className="mt-3 text-xs leading-6 text-muted-foreground">{table.note}</p>}
    </section>
  )
}

export function EditorialSections({ sections }: { sections: EditorialSection[] }) {
  return (
    <div className="mt-12 space-y-10 sm:mt-16 sm:space-y-14">
      {sections.map((section) => (
        <section key={section.id} id={section.id} className="scroll-mt-28">
          <h2 className="font-serif text-2xl font-light tracking-tight text-foreground sm:text-3xl">{section.title}</h2>
          <div className="mt-4 max-w-4xl space-y-4 text-sm leading-7 text-muted-foreground sm:text-base">
            {section.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
          {section.bullets && (
            <ul className="mt-5 grid gap-2 sm:grid-cols-2">
              {section.bullets.map((bullet) => (
                <li key={bullet} className="flex items-start gap-3 rounded-xl border border-border/60 bg-card px-4 py-3 text-sm leading-6 text-muted-foreground">
                  <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-primary" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>
          )}
          {section.subSections?.map((subSection) => (
            <div key={subSection.title} className="mt-7 max-w-4xl border-l-2 border-primary/25 pl-4 sm:pl-6">
              <h3 className="font-serif text-xl font-normal text-foreground sm:text-2xl">{subSection.title}</h3>
              <div className="mt-3 space-y-3 text-sm leading-7 text-muted-foreground sm:text-base">
                {subSection.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
              </div>
              {subSection.bullets && (
                <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-6 text-muted-foreground">
                  {subSection.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}
                </ul>
              )}
            </div>
          ))}
        </section>
      ))}
    </div>
  )
}

export function PageFaqs({ faqs, title = "Questions people often ask" }: { faqs: Faq[]; title?: string }) {
  return (
    <section id="faqs" className="mx-auto mt-14 max-w-4xl scroll-mt-28 sm:mt-20" aria-labelledby="page-faq-heading">
      <div className="mb-7">
        <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-secondary">Helpful answers</p>
        <h2 id="page-faq-heading" className="mt-2 font-serif text-2xl font-light tracking-tight text-foreground sm:text-3xl">{title}</h2>
      </div>
      <FaqList faqs={faqs} />
    </section>
  )
}

export function RelatedPageLinks({ links }: { links: RelatedPage[] }) {
  return (
    <section className="mt-14 border-t border-border/60 pt-10 sm:mt-20" aria-labelledby="related-pages-heading">
      <h2 id="related-pages-heading" className="font-serif text-2xl font-light text-foreground sm:text-3xl">Continue exploring</h2>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {links.map((link) => (
          <Link
            href={link.href}
            key={link.href}
            className="group flex min-h-14 items-center justify-between gap-4 rounded-2xl border border-border/70 bg-card px-4 py-3 text-sm font-medium text-foreground transition-colors hover:border-primary/40 hover:bg-muted/40"
          >
            <span>{link.label}</span>
            <ChevronRight className="h-4 w-4 shrink-0 text-secondary transition-transform group-hover:translate-x-1" />
          </Link>
        ))}
      </div>
    </section>
  )
}

export function PrimaryCallToAction({
  title,
  description,
  href,
  label,
}: {
  title: string
  description: string
  href: string
  label: string
}) {
  return (
    <section className="mt-14 rounded-[1.75rem] bg-primary px-5 py-9 text-center text-primary-foreground sm:mt-20 sm:px-10 sm:py-12">
      <h2 className="font-serif text-2xl font-light sm:text-3xl">{title}</h2>
      <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-primary-foreground/80">{description}</p>
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-flex min-h-11 items-center justify-center rounded-full bg-background px-6 text-sm font-semibold text-primary transition-colors hover:bg-background/90"
      >
        {label}
      </a>
    </section>
  )
}
