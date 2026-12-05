import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import { ArrowLeft, ArrowUpRight, BadgeCheck } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { formatPackagePrice, getPricePackage, packageWhatsAppUrl, pricePackages } from "@/lib/pricing"

type PackagePageProps = {
  params: Promise<{ packageSlug: string }>
}

export function generateStaticParams() {
  return pricePackages.map((item) => ({ packageSlug: item.slug }))
}

export async function generateMetadata({ params }: PackagePageProps): Promise<Metadata> {
  const { packageSlug } = await params
  const item = getPricePackage(packageSlug)
  if (!item) return { title: "Package not found" }

  return {
    title: `${item.title} | ${formatPackagePrice(item.price)} Mehendi Package`,
    description: `${item.description} View all ${item.images.length} sample designs in the ${formatPackagePrice(item.price)} package by Satyam Mehndi Arts, Bengaluru.`,
    alternates: { canonical: `/packages/${item.slug}` },
  }
}

export default async function PackagePage({ params }: PackagePageProps) {
  const { packageSlug } = await params
  const item = getPricePackage(packageSlug)
  if (!item) notFound()

  const otherPackages = pricePackages.filter((candidate) => candidate.slug !== item.slug)

  return (
    <main className="min-h-screen bg-background">
      <Header />
      <div className="mx-auto max-w-7xl px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8">
        <Link
          href="/#pricing"
          className="mb-8 inline-flex min-h-10 items-center gap-2 rounded-full border border-border bg-card px-4 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          All packages
        </Link>

        <section className="grid gap-8 overflow-hidden rounded-[2rem] border border-border/70 bg-card p-4 shadow-sm sm:p-7 lg:grid-cols-[0.9fr_1.1fr] lg:items-center lg:gap-12 lg:p-10">
          <div className="relative aspect-[4/3] overflow-hidden rounded-[1.5rem] bg-muted sm:aspect-[5/4]">
            <Image
              src={item.cover}
              alt={`${item.title} featured mehendi artwork`}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          <div className="min-w-0 py-2 sm:py-4">
            <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.22em] text-secondary sm:text-xs">
              {item.eyebrow}
            </p>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-muted px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.12em] text-secondary">
              <BadgeCheck className="h-3.5 w-3.5" />
              {item.note}
            </div>
            <h1 className="font-serif text-4xl font-light leading-[1.05] tracking-tight text-foreground text-balance sm:text-5xl lg:text-6xl">
              {item.title}
            </h1>
            <p className="mt-4 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
              {item.description}
            </p>
            <div className="mt-7 flex flex-wrap items-end gap-3">
              <span className="font-serif text-5xl font-medium tracking-tight text-foreground sm:text-6xl">
                {formatPackagePrice(item.price)}
              </span>
              <span className="pb-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-muted-foreground">
                Package price
              </span>
            </div>
            <p className="mt-3 text-xs leading-6 text-muted-foreground">
              Browse every design sample included in this collection below. Confirm appointment availability and the exact coverage with the artist.
            </p>
            <a
              href={packageWhatsAppUrl(item)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90 sm:w-auto"
            >
              Enquire about this package
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </section>

        <section className="mt-14 sm:mt-20">
          <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary sm:text-xs">
                The complete collection
              </p>
              <h2 className="font-serif text-3xl font-light tracking-tight text-foreground sm:text-4xl">
                {item.images.length} design samples
              </h2>
            </div>
            <p className="max-w-md text-xs leading-6 text-muted-foreground sm:text-right sm:text-sm">
              Each photograph below comes from the {formatPackagePrice(item.price)} image collection supplied for this package.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4 xl:grid-cols-5">
            {item.images.map((src, index) => (
              <figure key={src} className="group overflow-hidden rounded-[1.15rem] border border-border/60 bg-card">
                <div className="relative aspect-[4/5] overflow-hidden bg-muted">
                  <Image
                    src={src}
                    alt={`${item.title} mehendi design sample ${index + 1}`}
                    fill
                    sizes="(max-width: 639px) 48vw, (max-width: 1023px) 31vw, 20vw"
                    loading="lazy"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <figcaption className="flex items-center justify-between gap-2 px-3 py-3 text-[10px] text-muted-foreground sm:px-4 sm:text-xs">
                  <span>Design {String(index + 1).padStart(2, "0")}</span>
                  <span className="font-semibold text-foreground">{formatPackagePrice(item.price)}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>

        <section className="mt-14 rounded-[1.6rem] bg-primary px-5 py-8 text-center text-primary-foreground sm:mt-20 sm:px-10 sm:py-12">
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
            Ready when you are
          </p>
          <h2 className="mt-3 font-serif text-3xl font-light sm:text-4xl">
            Make this design yours.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-xs leading-6 text-primary-foreground/75 sm:text-sm">
            Send the package name, your event date and location. The artist will confirm availability and final coverage.
          </p>
          <a
            href={packageWhatsAppUrl(item)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-background px-6 text-xs font-semibold text-primary transition-colors hover:bg-background/90"
          >
            Book on WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </section>

        <section className="mt-14 sm:mt-20">
          <div className="mb-6 flex items-end justify-between gap-4">
            <div>
              <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-secondary sm:text-xs">
                Explore further
              </p>
              <h2 className="font-serif text-2xl font-light text-foreground sm:text-3xl">Other packages</h2>
            </div>
            <Link href="/#pricing" className="text-xs font-semibold text-primary underline-offset-4 hover:underline">
              All prices
            </Link>
          </div>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            {otherPackages.map((other) => (
              <Link
                href={`/packages/${other.slug}`}
                key={other.slug}
                className="flex items-center gap-4 rounded-2xl border border-border bg-card p-3 transition-colors hover:border-secondary/60"
              >
                <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-muted">
                  <Image src={other.cover} alt={other.title} fill sizes="80px" className="object-cover" />
                </div>
                <div className="min-w-0">
                  <p className="font-serif text-base text-foreground">{other.title}</p>
                  <p className="mt-1 text-sm font-semibold text-secondary">{formatPackagePrice(other.price)}</p>
                  <p className="mt-1 text-[10px] text-muted-foreground">{other.images.length} sample designs</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </div>
      <Footer />
    </main>
  )
}
