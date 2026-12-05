"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ScrollBlurText } from "@/components/scroll-blur-text"
import { Magnetic, ScrollReveal } from "@/components/reactbits-effects"
import { designsInCategory, publishedCategories } from "@/lib/catalog"

const products = publishedCategories.map((category) => ({
  id: category.id,
  name: category.title,
  description: category.description,
  image: category.coverImage,
  href: `/designs/${category.slug}`,
  count: designsInCategory(category.id).length,
}))

export function ProductSection() {
  return (
    <section id="produits" className="category-gallery-section py-24 lg:py-32 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-14 lg:mb-20">
          <ScrollReveal>
            <p className="text-sm uppercase tracking-[0.2em] text-secondary font-medium mb-4">
              Browse by category
            </p>
          </ScrollReveal>
          <ScrollBlurText
            text="Explore our collections"
            className="font-serif text-3xl text-foreground text-balance mb-6 md:text-7xl font-light"
          />
          <ScrollReveal delay={0.12}>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore all {products.reduce((total, product) => total + product.count, 0)} designs by collection. Choose a category to see its complete gallery and find the look you love.
            </p>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-x-5 gap-y-12 lg:gap-x-12 lg:gap-y-16">
          {products.map((product, index) => {
            const isLastInOddGrid = products.length % 2 === 1 && index === products.length - 1

            return (
              <ScrollReveal
                key={product.id}
                delay={index * 0.1}
                className={`flex flex-col items-center text-center ${isLastInOddGrid ? "col-span-2 md:col-span-1" : ""}`}
              >
                <div className="category-orbit-wrap mb-7 h-32 w-32 sm:h-40 sm:w-40 lg:h-52 lg:w-52">
                  <span className="category-orbit category-orbit--outer" aria-hidden="true" />
                  <span className="category-orbit category-orbit--inner" aria-hidden="true" />
                  <div className="category-orbit-image">
                    <img
                      src={product.image || "/placeholder.svg"}
                      alt={`${product.name} mehendi design`}
                      loading="lazy"
                      className="h-full w-full rounded-full object-cover object-center transition-transform duration-700 hover:scale-105"
                    />
                  </div>
                </div>

                <p className="text-xs uppercase tracking-[0.16em] text-secondary font-medium mb-2">
                  {product.count} designs
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl lg:text-4xl font-normal text-foreground mb-3">
                  {product.name}
                </h3>
                <p className="text-sm sm:text-base text-muted-foreground leading-relaxed max-w-xs min-h-[3.5rem] mb-6">
                  {product.description}
                </p>

                <Magnetic>
                  <Button asChild size="lg" className="rounded-full px-7 shadow-sm">
                    <Link href={product.href} aria-label={`View ${product.name} designs`}>
                      View designs
                    </Link>
                  </Button>
                </Magnetic>
              </ScrollReveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
