import FlexCarousel, { type FlexCarouselItem } from "@/components/flex-carousel"
import { designsInCategory, publishedCategories } from "@/lib/catalog"

const showcaseDesigns: FlexCarouselItem[] = publishedCategories.flatMap((category) =>
  designsInCategory(category.id).slice(0, 5).map((design) => ({
    src: design.mainImage,
    alt: design.alt,
    title: design.title,
    subtitle: design.coverage,
  })),
)

export function MehendiDesignsCarousel() {
  return (
    <div className="mehendi-carousel-bleed mx-auto mb-14 mt-10 w-full max-w-6xl md:mb-16 md:mt-14">
      <div className="mb-7 text-center">
        <p className="mb-3 text-xs font-medium uppercase tracking-[0.22em] text-primary-foreground/65">
          A glimpse of our work
        </p>
        <h3 className="font-serif text-3xl font-light text-primary-foreground text-balance sm:text-4xl">
          Mehendi designs, in motion
        </h3>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/70 sm:text-base">
          Browse a selection of bridal, feet and back-hand designs. Drag the gallery to explore.
        </p>
      </div>

      <div className="relative h-[290px] w-full overflow-hidden rounded-none sm:h-[410px] sm:rounded-[2rem] lg:h-[455px]">
        <FlexCarousel
          items={showcaseDesigns}
          preset="liquid"
          intro="rise"
          cardHeight={0.56}
          gap={18}
          radius={18}
          fit="portrait"
          focusOnClick={true}
          autoplay={true}
          interval={3.6}
          captions={true}
          captureWheel={false}
          className="text-primary-foreground"
        />
      </div>
    </div>
  )
}
