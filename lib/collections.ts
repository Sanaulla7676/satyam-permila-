import { designs, designsInCategory, getCategory, type Design } from "@/lib/catalog"

export type Faq = { q: string; a: string }

export type Collection = {
  slug: string
  kind: "area" | "style"
  /** Short name for cards, tabs and navigation. */
  title: string
  /** The single H1 of the category page. */
  h1: string
  eyebrow: string
  /** Short line under the H1. */
  tagline: string
  /** <title> text before the site name suffix. */
  metaTitle: string
  metaDescription: string
  keywords: string[]
  /** Searches people commonly make for this style (shown as keyword chips). */
  searchTerms: string[]
  intro: string[]
  coverImage: string
  faqs: Faq[]
  related: string[]
  designs: Design[]
}

type Config = Omit<Collection, "designs"> & { categoryId?: string; designIds?: string[] }

const byId = new Map(designs.map((d) => [d.id, d]))
const fill = (text: string, count: number) => text.replace(/\{count\}/g, String(count))

// Collections come in two kinds:
//  - "area": the three body-area categories already in the catalog
//  - "style": curated by what people search for. Each design was reviewed by eye and tagged by style.
const configs: Config[] = [
  {
    slug: "bridal",
    kind: "area",
    categoryId: "bridal",
    title: "Bridal Mehendi",
    h1: "Bridal Mehndi Designs",
    eyebrow: "Bridal Collection",
    tagline: "{count} bridal mehndi designs for full hands and arms, from dense traditional work to rose-filled florals.",
    metaTitle: "Bridal Mehndi Designs in Bengaluru",
    metaDescription:
      "Browse {count} bridal mehndi designs, from dense full-arm work to floral palms, by Satyam Mehndi Arts in Rajajinagar, Bengaluru. Save favourites and enquire on WhatsApp.",
    keywords: ["bridal mehndi designs", "dulhan mehndi design", "bridal mehendi Bengaluru", "wedding mehndi designs", "full hand bridal mehndi"],
    searchTerms: ["bridal mehndi designs", "dulhan mehndi design", "wedding mehendi in Bengaluru", "full hand bridal mehndi"],
    coverImage: "/images/catalog/img02.jpg",
    intro: [
      "Bridal mehndi is the most detailed work in our collection. It usually covers both hands and often runs up the forearms. This page brings together {count} bridal designs, from dense jaali and mandala work to rose-filled floral arms, so you can see how each style looks on a finished set of hands.",
      "Note the reference IDs of the designs you like (for example BR-005), add them to My Mehendi Selection and send them on WhatsApp with your wedding date and location. We will confirm availability and share a quote.",
    ],
    faqs: [
      {
        q: "How do I choose a bridal mehndi design?",
        a: "Start with coverage: decide whether you want full hands and arms, hands only or a lighter look. Then pick a style, such as floral, traditional or Arabic, and save two or three favourites. Share them on WhatsApp along with your outfit and event details.",
      },
      {
        q: "How much does bridal mehndi cost?",
        a: "The price depends on the design, how much of the hands and arms it covers and your event date, so we share a quote after you enquire. Add your chosen designs to My Mehendi Selection and continue to WhatsApp to ask.",
      },
      {
        q: "How early should I book bridal mehndi?",
        a: "Wedding season dates can fill up, so it is best to enquire as soon as your date is fixed. Share your date and location on WhatsApp and we will confirm availability.",
      },
    ],
    related: ["full-hand", "traditional", "floral", "feet"],
  },
  {
    slug: "feet",
    kind: "area",
    categoryId: "feet",
    title: "Feet Mehendi",
    h1: "Feet Mehndi Designs",
    eyebrow: "Feet Collection",
    tagline: "{count} feet and ankle mehndi designs, from rose florals to mandala centres and jaali bands.",
    metaTitle: "Feet Mehndi Designs in Bengaluru",
    metaDescription:
      "Browse {count} feet and ankle mehndi designs, including rose florals, mandalas and jaali work, by Satyam Mehndi Arts in Rajajinagar, Bengaluru. Enquire on WhatsApp.",
    keywords: ["feet mehndi designs", "leg mehndi design", "bridal feet mehndi", "foot mehendi Bengaluru", "payal mehndi design"],
    searchTerms: ["feet mehndi designs", "leg mehndi design", "bridal feet mehndi", "foot mehendi Bengaluru"],
    coverImage: "/images/catalog/img04.jpg",
    intro: [
      "Feet mehndi is a classic part of bridal and festive mehendi. The designs in this collection cover the top of the foot, the toes and the ankle, with rose florals, mandala centres, jaali (net) patterns and wide bands around the ankle.",
      "Save the designs you like, and add a hand design from another collection if you want both. Send everything together in one WhatsApp enquiry with your event date, and we will confirm availability and share a quote.",
    ],
    faqs: [
      {
        q: "Can I book hand and feet mehndi together?",
        a: "Yes. You can save hand and feet designs in the same selection and send them together in one enquiry. We will confirm what is possible for your date.",
      },
      {
        q: "Why does mehndi on the feet often look darker?",
        a: "Mehndi usually develops a deeper stain on the palms and soles because the skin there is thicker. The final colour still depends on your skin, how long the paste stays on and aftercare.",
      },
      {
        q: "What styles are in the feet collection?",
        a: "You will find rose-filled floral work, mandala centres, jaali patterns and wide bands around the ankle, in both dense and lighter layouts.",
      },
    ],
    related: ["bridal", "floral", "traditional", "back-hand"],
  },
  {
    slug: "back-hand",
    kind: "area",
    categoryId: "back-hand",
    title: "Back Hand Designs",
    h1: "Back Hand Mehndi Designs",
    eyebrow: "Back Hand Collection",
    tagline: "{count} back hand mehndi designs, from leafy trails to roses, finger bands and jewellery-style motifs.",
    metaTitle: "Back Hand Mehndi Designs, Bengaluru",
    metaDescription:
      "Browse {count} back hand mehndi designs, from elegant floral trails to finger bands and jewellery-style motifs, by Satyam Mehndi Arts in Bengaluru. Enquire on WhatsApp.",
    keywords: ["back hand mehndi designs", "back hand mehendi", "stylish back hand mehndi", "finger mehndi design", "easy back hand mehndi"],
    searchTerms: ["back hand mehndi designs", "stylish back hand mehndi", "finger mehndi design", "easy back hand mehndi"],
    coverImage: "/images/catalog/img29.jpg",
    intro: [
      "Back hand mehndi sits on the top of the hand and fingers. It is a favourite for guests, bridesmaids and festivals because it looks elegant without covering the whole arm. The {count} designs here include leafy trails, bold roses, finger bands and delicate jewellery-style chains.",
      "Pick the designs you like, add them to My Mehendi Selection and send them on WhatsApp with your event details. We will confirm availability and share a quote.",
    ],
    faqs: [
      {
        q: "What is the difference between back hand and front hand mehndi?",
        a: "Back hand designs sit on the top of the hand and fingers and are usually lighter. Front hand designs cover the palm and often continue onto the fingers and wrist.",
      },
      {
        q: "Are back hand designs suitable for guests and bridesmaids?",
        a: "Yes. Lighter back hand designs are a popular choice for guests, bridesmaids and festivals because they look refined and are quicker to wear than full bridal work.",
      },
      {
        q: "Can I have a design on one hand only?",
        a: "Mention your preference in the notes when you check out, and we will confirm it with you on WhatsApp.",
      },
    ],
    related: ["simple", "arabic", "floral", "festival"],
  },
]

const styleConfigs: Config[] = [
  {
    slug: "arabic",
    kind: "style",
    designIds: ["BR-008", "BR-018", "BH-001", "BH-002", "BH-007", "BH-008", "BH-009", "BH-010"],
    title: "Arabic Mehndi",
    h1: "Arabic Mehndi Designs",
    eyebrow: "Arabic Style",
    tagline: "Flowing vines, leafy trails and open space: {count} Arabic-style mehndi designs for hands and arms.",
    metaTitle: "Arabic Mehndi Designs, Bengaluru",
    metaDescription:
      "Browse {count} Arabic mehndi designs with bold floral vines, leafy trails and open spacing, by Satyam Mehndi Arts in Rajajinagar, Bengaluru. Enquire on WhatsApp.",
    keywords: ["arabic mehndi designs", "arabic mehendi design", "arabic henna designs", "arabic back hand mehndi", "arabic bridal mehndi"],
    searchTerms: ["arabic mehndi designs", "arabic mehndi design for hands", "arabic back hand mehndi", "arabic bridal mehndi"],
    coverImage: "/images/catalog/img17.jpg",
    intro: [
      "Arabic mehndi is known for bold floral vines, flowing leaf trails and open, uncluttered space between motifs. Compared with dense traditional work it usually takes less time, and it pairs easily with any outfit. The {count} designs on this page range from light back hand trails to full arm layouts.",
      "Browse the designs, add your favourites to My Mehendi Selection and send them on WhatsApp with your event details. We will confirm availability and share a quote.",
    ],
    faqs: [
      {
        q: "What makes a mehndi design Arabic?",
        a: "Arabic designs use large floral shapes, leafy vines and flowing lines with plenty of empty skin between them. This gives a lighter, more graphic look than the tightly filled patterns of traditional mehndi.",
      },
      {
        q: "Can Arabic mehndi be used for a bride?",
        a: "Yes. Arabic layouts work well on a bride's forearms, as you can see in BR-008 and BR-018 in this collection, and can also be paired with traditional work on the palms.",
      },
      {
        q: "Can I mix Arabic with other styles?",
        a: "Yes. Save an Arabic design along with a floral or traditional one and mention in your notes how you would like them combined. We will confirm what is possible on WhatsApp.",
      },
    ],
    related: ["simple", "floral", "back-hand", "bridal"],
  },
  {
    slug: "floral",
    kind: "style",
    designIds: [
      "BR-002", "BR-003", "BR-006", "BR-007", "BR-010", "BR-012", "BR-015", "BR-016",
      "FT-003", "FT-004", "FT-006", "FT-007",
      "BH-002", "BH-003", "BH-004", "BH-006", "BH-008", "BH-009", "BH-012", "BH-014",
    ],
    title: "Floral & Rose Mehndi",
    h1: "Floral & Rose Mehndi Designs",
    eyebrow: "Floral Style",
    tagline: "{count} rose and floral mehndi designs across hands, arms and feet.",
    metaTitle: "Floral & Rose Mehndi Designs",
    metaDescription:
      "Browse {count} floral and rose mehndi designs for hands, arms and feet, from bold roses to delicate vines, by Satyam Mehndi Arts in Bengaluru. Enquire on WhatsApp.",
    keywords: ["rose mehndi design", "floral mehndi designs", "flower mehndi design", "rose mehendi for hands", "floral bridal mehndi"],
    searchTerms: ["rose mehndi design", "floral mehndi designs", "flower mehndi design for hands", "rose design for feet"],
    coverImage: "/images/catalog/img15.jpg",
    intro: [
      "Roses and flowers are among the most loved mehndi motifs. This page collects {count} floral designs from across our collection: oversized roses on the palm, rose clusters on the back of the hand, vine-and-flower trails along the fingers, and rose-filled patterns on the feet.",
      "Add the ones you like to My Mehendi Selection and send them on WhatsApp. If you want a particular flower or a different arrangement, mention it in the notes at checkout.",
    ],
    faqs: [
      {
        q: "What is a rose mehndi design?",
        a: "It is a design built around rose motifs, drawn as layered petals with leaves and vines. Roses can be large and bold, as in many bridal palms, or small and delicate on the back of the hand.",
      },
      {
        q: "Where can floral designs be applied?",
        a: "Floral designs in this collection appear on palms, the back of the hand, fingers, forearms and feet. Browse the gallery to see how the same motif changes with the placement.",
      },
      {
        q: "Can I ask for specific flowers or a custom arrangement?",
        a: "Yes. Use the notes field at checkout, or send a reference photo on WhatsApp. We will confirm what can be done for your event.",
      },
    ],
    related: ["bridal", "back-hand", "arabic", "feet"],
  },
  {
    slug: "simple",
    kind: "style",
    designIds: ["BH-001", "BH-002", "BH-003", "BH-006", "BH-007", "BH-008", "BH-009", "BH-010", "BH-013", "BH-014"],
    title: "Simple & Easy Mehndi",
    h1: "Simple & Easy Mehndi Designs",
    eyebrow: "Simple Style",
    tagline: "{count} light, elegant mehndi designs for hands and fingers, ideal when you want something quick and refined.",
    metaTitle: "Simple & Easy Mehndi Designs",
    metaDescription:
      "Browse {count} simple and easy mehndi designs for hands and fingers, including trails, rose accents and minimal finger bands, by Satyam Mehndi Arts in Bengaluru.",
    keywords: ["simple mehndi designs", "easy mehndi design", "easy mehndi design for hands", "minimal mehndi design", "simple back hand mehndi"],
    searchTerms: ["simple mehndi designs", "easy mehndi design for hands", "minimal mehndi design", "simple back hand mehndi"],
    coverImage: "/images/catalog/img33.jpg",
    intro: [
      "Not every occasion needs full bridal coverage. The {count} designs on this page are light and elegant: single vine trails, a cluster of roses, delicate finger bands and jewellery-style motifs that sit lightly on the hand.",
      "They are a good fit for guests, festivals, parties or anyone trying mehndi for the first time. Save your favourites and send them on WhatsApp, and we will confirm availability and share a quote.",
    ],
    faqs: [
      {
        q: "Who are simple mehndi designs good for?",
        a: "Simple designs suit guests, bridesmaids, festivals, parties and first-time mehndi wearers. They give a refined look without covering the whole hand.",
      },
      {
        q: "How long does a simple design take?",
        a: "Light designs generally take much less time than full bridal work, though the exact time depends on the design you choose. Share your pick on WhatsApp and we will confirm timing.",
      },
      {
        q: "Do simple designs cost less?",
        a: "The price depends on the design and how much of the hand it covers. Lighter designs generally involve less work. Enquire on WhatsApp to get a quote.",
      },
    ],
    related: ["arabic", "back-hand", "floral", "festival"],
  },
  {
    slug: "full-hand",
    kind: "style",
    designIds: ["BR-001", "BR-002", "BR-003", "BR-004", "BR-005", "BR-006", "BR-007", "BR-008", "BR-009"],
    title: "Full Hand & Arm Mehndi",
    h1: "Full Hand & Arm Mehndi Designs",
    eyebrow: "Full Hand Style",
    tagline: "{count} full hand and forearm mehndi designs, made for weddings and big celebrations.",
    metaTitle: "Full Hand & Arm Mehndi Designs",
    metaDescription:
      "Browse {count} full hand and full arm mehndi designs, from dense jaali and mandala layouts to rose-filled arms, by Satyam Mehndi Arts in Bengaluru. Enquire on WhatsApp.",
    keywords: ["full hand mehndi design", "full arm mehndi designs", "bridal full hand mehndi", "full hand mehendi Bengaluru", "elbow length mehndi"],
    searchTerms: ["full hand mehndi design", "full arm mehndi designs", "bridal full hand mehndi", "full hand mehndi in Bengaluru"],
    coverImage: "/images/catalog/img12.jpg",
    intro: [
      "Full hand mehndi runs from the fingertips up the forearm. It is the traditional choice for brides and big celebrations. The {count} designs here show the range: dense jaali and circle patterns, arch and mandala layouts, rose-filled arms and flowing Arabic trails.",
      "Dense full-arm work is a long sitting, so share your event date and timeline when you enquire. Save the designs you like and send them on WhatsApp, and we will confirm availability and share a quote.",
    ],
    faqs: [
      {
        q: "What is full hand mehndi?",
        a: "It is a design that covers the palm or back of the hand, the fingers and continues up the forearm. Full arm designs extend further towards the elbow.",
      },
      {
        q: "How long does a full arm design take?",
        a: "Dense full-arm work is a long sitting, so plan for several hours. Share your event timeline when you enquire and we will confirm what works.",
      },
      {
        q: "How should I prepare for a long mehndi session?",
        a: "Wear comfortable clothes, wash and dry your hands and arms beforehand, and plan to stay seated for a while. We will share any other details when we confirm your booking.",
      },
    ],
    related: ["bridal", "traditional", "floral", "front-hand"],
  },
  {
    slug: "front-hand",
    kind: "style",
    designIds: ["BR-002", "BR-005", "BR-007", "BR-010", "BR-014", "BR-016", "BR-017", "BR-020"],
    title: "Front Hand & Palm Mehndi",
    h1: "Front Hand & Palm Mehndi Designs",
    eyebrow: "Palm Style",
    tagline: "{count} front hand and palm mehndi designs, from rose-filled palms to dense jaali and floral cuffs.",
    metaTitle: "Front Hand & Palm Mehndi Designs",
    metaDescription:
      "Browse {count} front hand and palm mehndi designs with roses, jaali and floral cuffs, by Satyam Mehndi Arts in Rajajinagar, Bengaluru. Save favourites and enquire.",
    keywords: ["front hand mehndi design", "palm mehndi design", "front hand mehndi bridal", "palm mehendi designs", "mehndi for palms"],
    searchTerms: ["front hand mehndi design", "palm mehndi design", "bridal palm mehndi", "front hand mehndi in Bengaluru"],
    coverImage: "/images/catalog/img37.jpg",
    intro: [
      "Front hand mehndi covers the palm and usually continues onto the fingers and wrist. Palm designs often look especially rich because mehndi tends to stain darker there. The {count} designs on this page include oversized roses, dense jaali work and floral cuffs.",
      "Add the designs you like to My Mehendi Selection, and pair them with a back hand design from another collection if you want a complete set. Send everything on WhatsApp for availability and a quote.",
    ],
    faqs: [
      {
        q: "Why does palm mehndi often look darker?",
        a: "The skin on the palms is thicker than elsewhere on the hand, and mehndi usually develops a deeper stain there. Final colour still depends on your skin, how long the paste stays on and aftercare.",
      },
      {
        q: "Can I pair a palm design with a back hand design?",
        a: "Yes. Save one design from each collection and send them together, and we will confirm how they can be combined for your event.",
      },
      {
        q: "Do front hand designs include the fingers?",
        a: "Most designs here continue onto the fingers, and many extend to a cuff at the wrist. You can mention your preference in the notes at checkout.",
      },
    ],
    related: ["bridal", "full-hand", "floral", "back-hand"],
  },
  {
    slug: "traditional",
    kind: "style",
    designIds: [
      "BR-001", "BR-004", "BR-005", "BR-009", "BR-011", "BR-013", "BR-019", "BR-020",
      "FT-001", "FT-002", "FT-005", "FT-008", "FT-009",
      "BH-005", "BH-011",
    ],
    title: "Traditional & Mandala Mehndi",
    h1: "Traditional & Mandala Mehndi Designs",
    eyebrow: "Traditional Style",
    tagline: "{count} traditional mehndi designs with jaali, mandala, arch and circle patterns.",
    metaTitle: "Traditional & Mandala Mehndi Designs",
    metaDescription:
      "Browse {count} traditional mehndi designs with jaali, mandala, arch and circle patterns for hands and feet, by Satyam Mehndi Arts in Bengaluru. Enquire on WhatsApp.",
    keywords: ["traditional mehndi designs", "mandala mehndi design", "jaali mehndi design", "rajasthani style mehndi", "dense bridal mehndi"],
    searchTerms: ["traditional mehndi designs", "mandala mehndi design", "jaali mehndi design", "dense bridal mehndi"],
    coverImage: "/images/catalog/img11.jpg",
    intro: [
      "Traditional mehndi is tightly filled and richly patterned. It is built from jaali (net) work, mandala medallions, arches, circles and fine borders, often arranged in bands. The {count} designs here span bridal hands and arms, the back of the hand and feet.",
      "If you love detailed, classic mehndi, save the references you like and send them on WhatsApp with your event details. We will confirm availability and share a quote.",
    ],
    faqs: [
      {
        q: "What is jaali in mehndi?",
        a: "Jaali is a net or lattice pattern made of fine crossing lines. It is often used to fill areas between larger motifs and is a hallmark of dense traditional work.",
      },
      {
        q: "What is a mandala mehndi design?",
        a: "A mandala design is a circular, symmetrical motif that radiates from a centre point. It is often placed at the middle of the palm or the top of the foot.",
      },
      {
        q: "Which collections include traditional designs?",
        a: "You will find traditional work in the bridal, feet and back hand collections. This page gathers them in one place so you can compare styles.",
      },
    ],
    related: ["bridal", "full-hand", "feet", "front-hand"],
  },
  {
    slug: "festival",
    kind: "style",
    designIds: ["BR-008", "BR-018", "BR-019", "BH-002", "BH-003", "BH-004", "BH-005", "BH-006", "BH-011", "BH-012", "BH-014"],
    title: "Festival & Engagement Mehndi",
    h1: "Festival & Engagement Mehndi Designs",
    eyebrow: "Festive Style",
    tagline: "{count} mid-detail mehndi designs for Karwa Chauth, Eid, Diwali, engagements and sangeet nights.",
    metaTitle: "Festival & Engagement Mehndi Designs",
    metaDescription:
      "Browse {count} mehndi designs for festivals, engagements and sangeet, from Karwa Chauth to Eid, by Satyam Mehndi Arts in Rajajinagar, Bengaluru. Enquire on WhatsApp.",
    keywords: ["festival mehndi design", "karwa chauth mehndi design", "eid mehndi design", "engagement mehndi design", "sangeet mehndi design"],
    searchTerms: ["karwa chauth mehndi design", "eid mehndi design", "engagement mehndi design", "sangeet mehndi design"],
    coverImage: "/images/catalog/img34.jpg",
    intro: [
      "Festivals and pre-wedding events call for mehndi that looks special without a full bridal sitting. The {count} designs on this page sit in the middle: detailed back hands, floral cuffs and Arabic-style arms that suit Karwa Chauth, Eid, Diwali, Teej, engagements and sangeet nights.",
      "Tell us your occasion and date when you enquire. Save your favourites to My Mehendi Selection and send them on WhatsApp, and we will confirm availability and share a quote.",
    ],
    faqs: [
      {
        q: "Which designs suit festivals and engagements?",
        a: "Designs with moderate detail work well, such as floral back hands, finger bands, cuffs and Arabic-style arms. Browse this page to compare, then save the ones you like.",
      },
      {
        q: "Can I book mehndi for a festival day?",
        a: "Festival days are busy for mehndi artists, so enquire early. Share your date and location on WhatsApp and we will confirm availability.",
      },
      {
        q: "Can I book for several people at once?",
        a: "Mention the number of people in your enquiry. The checkout form has a field for it. We will confirm what is possible for your event.",
      },
    ],
    related: ["simple", "back-hand", "arabic", "bridal"],
  },
]

function build(config: Config): Collection {
  const list = config.categoryId
    ? designsInCategory(config.categoryId)
    : (config.designIds ?? []).map((id) => byId.get(id)).filter((d): d is Design => !!d)
  const n = list.length
  const { categoryId, designIds, ...rest } = config
  void categoryId
  void designIds
  return {
    ...rest,
    tagline: fill(config.tagline, n),
    metaDescription: fill(config.metaDescription, n),
    intro: config.intro.map((p) => fill(p, n)),
    designs: list,
  }
}

export const collections: Collection[] = [...configs, ...styleConfigs]
  .map(build)
  // An area collection also needs its category to exist in the catalog.
  .filter((c) => c.designs.length > 0 && (c.kind === "style" || !!getCategory(c.slug)))

export const areaCollections = collections.filter((c) => c.kind === "area")
export const styleCollections = collections.filter((c) => c.kind === "style")

export const getCollection = (slug: string) => collections.find((c) => c.slug === slug)
export const getRelated = (collection: Collection) =>
  collection.related.map((slug) => getCollection(slug)).filter((c): c is Collection => !!c)
