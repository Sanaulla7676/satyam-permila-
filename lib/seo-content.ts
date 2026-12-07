import type { Faq } from "@/lib/collections"

export type ContentTable = {
  caption: string
  headers: string[]
  rows: string[][]
  note?: string
}

export type EditorialSection = {
  id: string
  title: string
  paragraphs: string[]
  bullets?: string[]
  subSections?: { title: string; paragraphs: string[]; bullets?: string[] }[]
}

export type RelatedPage = { label: string; href: string }

export type OccasionSeoContent = {
  h1: string
  metaTitle: string
  metaDescription: string
  intro: string
  table: ContentTable
  sections: EditorialSection[]
  faqs: Faq[]
  relatedPages: RelatedPage[]
}

export const occasionSeoContent: Record<string, OccasionSeoContent> = {
  "bridal-wedding": {
    h1: "Bridal & Wedding Mehndi Designs in Bengaluru",
    metaTitle: "Bridal Mehndi Designs in Bengaluru | Satyam Mehndi Arts",
    metaDescription: "Explore bridal and wedding mehndi designs in Bengaluru, from detailed full-hand patterns to coordinated floral work. Browse references and enquire.",
    intro: "Choose a bridal mehndi design by starting with the coverage you want, the time available for application and the motifs you love. This collection brings together wedding-focused references from Satyam Mehndi Arts, with individual design pages so you can save and share the exact styles you prefer.",
    table: {
      caption: "How to shortlist a bridal mehndi style",
      headers: ["Your preference", "Design direction", "What to confirm"],
      rows: [
        ["Fuller coverage", "Full-hand, forearm and coordinated front/back patterns", "Exact coverage on each hand and whether feet are included"],
        ["A lighter bridal look", "Open florals, spaced motifs and selected focal patterns", "How far the design will extend towards the wrist or arm"],
        ["Personal details", "Initials, meaningful motifs or a couple-inspired element", "Reference artwork, placement and whether custom drawing is possible"],
      ],
      note: "The gallery is a reference collection. Confirm final coverage, custom details, appointment length and quotation with the artist before booking.",
    },
    sections: [
      {
        id: "bridal-coverage",
        title: "Choose the coverage before choosing the pattern",
        paragraphs: [
          "Bridal mehndi can range from palm-focused designs to dense work extending along the forearms. Decide whether you want the front of the hands, the back of the hands, both sides, feet or a coordinated combination. This makes it easier to compare designs that are genuinely suitable for your event.",
          "For a fuller look, browse the full-hand and bridal collections together. For a more open finish, compare floral and Arabic references before saving your favourites.",
        ],
        bullets: ["Front and back of both hands", "Wrist, forearm or elbow-length coverage", "Feet and ankle coverage, when required", "Personal motifs or initials, if available"],
      },
      {
        id: "bridal-design-styles",
        title: "Bridal motifs and design styles",
        paragraphs: [
          "Traditional bridal layouts often combine filled areas, jaali-style details, paisleys, florals and mandala elements. Floral and rose-led layouts create a softer visual rhythm, while Arabic-inspired vines use more open space. The right choice is the one that matches your preferred coverage and overall wedding look, not simply the most detailed photograph.",
        ],
        subSections: [
          { title: "For a coordinated set", paragraphs: ["Compare front-hand, back-hand and feet references as a group. Matching borders or repeating motifs can make separate designs feel intentional."] },
          { title: "For custom references", paragraphs: ["Save two or three examples and point out the exact element you like in each. The artist can then confirm whether those ideas can be combined."] },
        ],
      },
      {
        id: "bridal-booking",
        title: "When to enquire and what to share",
        paragraphs: [
          "Enquire as soon as your wedding date and venue area are known, especially for busy wedding periods. Send your event date, getting-ready time, location, preferred coverage and the design IDs you have saved. This gives the artist the information needed to check availability and estimate the work.",
        ],
        bullets: ["Wedding date and preferred application time", "Venue or locality in Bengaluru", "Preferred hand and feet coverage", "Saved design IDs or reference photographs", "Any personal motifs you would like discussed"],
      },
    ],
    faqs: [
      { q: "How do I choose a bridal mehndi design?", a: "Start with the coverage you want, then compare traditional, floral, Arabic and full-hand references. Save two or three designs and share them with your wedding date and location so the artist can discuss a suitable option." },
      { q: "How much does bridal mehndi cost in Bengaluru?", a: "The price depends on the coverage, detail, custom elements, date and time required. The listed Bridal Signature package is one available reference; confirm exactly what it covers and request a quotation for your preferred design." },
      { q: "Should I choose front-hand, back-hand or full-hand mehndi?", a: "Choose based on how visible you want the pattern to be and how much time you have. Front-hand and back-hand collections help you compare each side; full-hand references show designs extending further along the arms." },
      { q: "When should I book bridal mehndi?", a: "Enquire once your date and venue are fixed. Share your getting-ready schedule so the artist can confirm availability and discuss a workable application plan." },
      { q: "Can I include initials or a personal motif?", a: "Send the idea or a reference image with your enquiry. The artist will confirm whether the detail can be incorporated into the chosen layout." },
    ],
    relatedPages: [
      { label: "Bridal Signature package · ₹3,100", href: "/packages/bridal-signature-3100" },
      { label: "Full-hand mehndi designs", href: "/designs/full-hand" },
      { label: "Feet mehndi designs", href: "/designs/feet" },
      { label: "Floral and rose mehndi", href: "/designs/floral" },
    ],
  },
  "baby-shower": {
    h1: "Baby Shower Mehndi Designs in Bengaluru",
    metaTitle: "Baby Shower Mehndi Designs in Bengaluru | Satyam Mehndi Arts",
    metaDescription: "Browse baby shower and Godh Bharai mehndi ideas in Bengaluru, including personalised celebration artwork. View references and enquire on WhatsApp.",
    intro: "Baby shower and Godh Bharai mehndi can be simple and floral or built around a personalised theme. This page helps you compare celebration references, decide how much detail you want and prepare the information needed for an enquiry.",
    table: {
      caption: "Baby shower mehndi planning guide",
      headers: ["Look you want", "Design direction", "Planning detail"],
      rows: [
        ["Light and elegant", "Small florals, leafy trails or a simple palm motif", "Confirm the hand area and whether one or both hands are requested"],
        ["Baby-themed", "A personalised motif or theme-led illustration", "Share the exact idea, wording or reference image before booking"],
        ["Coordinated celebration look", "Matching motifs across palms or with family designs", "Confirm the number of people, application order and available time"],
      ],
      note: "Personalised artwork is subject to discussion with the artist. Share the theme before the event so the design and timing can be confirmed.",
    },
    sections: [
      {
        id: "baby-shower-styles",
        title: "Popular directions for Godh Bharai and baby showers",
        paragraphs: [
          "A baby shower design can be minimal, floral or more illustrative. Some people prefer a small symbolic motif; others want a visible personalised centrepiece. Browse the custom celebration samples and decide which parts of the reference matter most to you.",
        ],
        bullets: ["Floral borders with a small central motif", "Personalised baby-themed artwork", "A short name or date, where agreed", "Coordinated designs for close family members"],
      },
      {
        id: "baby-shower-personalisation",
        title: "How to prepare a personalised reference",
        paragraphs: [
          "Send one clear reference image and explain which elements you want to keep. Mention any names, dates or wording exactly as they should appear. Avoid sending many unrelated examples without explaining what you like about each one.",
          "The existing Custom Celebration collection includes baby-shower-themed samples. Use these as a starting point, then confirm the final artwork and price directly with the artist.",
        ],
      },
      {
        id: "baby-shower-booking",
        title: "Plan the appointment around the event",
        paragraphs: [
          "Share the function date, preferred time, location and how many people need mehndi. If the design is personalised, enquire early enough to agree on the reference before the appointment. Also confirm how long the application is expected to take and whether the design area fits your schedule.",
        ],
      },
    ],
    faqs: [
      { q: "What mehndi designs are suitable for a baby shower?", a: "Floral designs, light palm motifs and personalised baby-themed artwork are common options. Browse the Custom Celebration samples and share the style you prefer." },
      { q: "Can I get a personalised Godh Bharai mehndi design?", a: "You can enquire about a personalised design by sharing the theme, wording and a reference image. The artist will confirm what can be created and the final quotation." },
      { q: "Can the design include a baby's name or expected date?", a: "Share the exact name or wording when you enquire. The artist can confirm the placement and whether it suits the size of the requested design." },
      { q: "How early should I enquire for baby shower mehndi?", a: "Contact the artist once the function date and location are fixed. Personalised artwork should be discussed before the appointment." },
    ],
    relatedPages: [
      { label: "Custom Celebration package · ₹3,500", href: "/packages/custom-celebration-3500" },
      { label: "Floral and rose mehndi designs", href: "/designs/floral" },
      { label: "Traditional and mandala mehndi", href: "/designs/traditional" },
      { label: "Contact the artist", href: "/contact" },
    ],
  },
  "engagement-sangeet": {
    h1: "Engagement & Sangeet Mehndi Designs in Bengaluru",
    metaTitle: "Engagement & Sangeet Mehndi Designs | Bengaluru",
    metaDescription: "Explore engagement and Sangeet mehndi designs in Bengaluru, from floral palms to elegant back-hand patterns. Save references and enquire.",
    intro: "Engagement and Sangeet mehndi should fit the function, outfit and time available. Compare open floral trails, detailed palms and statement back-hand designs in this collection, then save the references that suit your event.",
    table: {
      caption: "Choose a design direction for a pre-wedding function",
      headers: ["Function or preference", "A useful design direction", "What to check"],
      rows: [
        ["Engagement ceremony", "A balanced palm or back-hand design with a clear focal motif", "Visibility in close-up photographs and outfit styling"],
        ["Sangeet or evening event", "Floral trails, statement motifs or a more detailed layout", "Application time and whether both sides are needed"],
        ["Bridesmaids and family", "Lighter Arabic, floral or simple back-hand designs", "Number of people and sequence of appointments"],
      ],
      note: "These are selection suggestions, not fixed rules. Choose the coverage and pattern you personally prefer.",
    },
    sections: [
      {
        id: "engagement-styles",
        title: "Engagement mehndi: polished without being overcomplicated",
        paragraphs: [
          "For an engagement, start by deciding whether the design will be most visible in hand photographs, during ring exchange or throughout the event. A palm-centred motif can create a focal point, while a back-hand trail can complement jewellery and sleeves. Compare both sides before choosing.",
        ],
        bullets: ["Palm-centred florals or mandalas", "Back-hand trails and finger details", "Arabic-inspired open patterns", "Matching motifs across both hands"],
      },
      {
        id: "sangeet-styles",
        title: "Sangeet and pre-wedding celebration ideas",
        paragraphs: [
          "Sangeet designs can be playful, bold or coordinated with a group. If several family members or bridesmaids are getting mehndi, select a style family rather than expecting every person to use the exact same pattern. This keeps the look related while allowing different coverage preferences.",
        ],
      },
      {
        id: "engagement-booking",
        title: "Book around photography and event timing",
        paragraphs: [
          "Tell the artist when you need to be ready, not only when the function starts. Include the venue locality, number of people and preferred application area. If you are comparing the ₹499 Detailed Mehendi collection, use its images as references and confirm the actual coverage and quote before making a booking.",
        ],
      },
    ],
    faqs: [
      { q: "Which mehndi design is best for an engagement?", a: "A balanced palm design, floral pattern or elegant back-hand trail can work well. Choose by coverage, outfit and how visible you want the design to be in photographs." },
      { q: "Are Arabic mehndi designs suitable for Sangeet?", a: "Arabic-inspired designs use flowing floral vines and open space, so they can be a good option when you prefer a lighter visual look. Browse the Arabic and floral collections." },
      { q: "Can bridesmaids and family members get matching designs?", a: "You can request a coordinated style for a group. Share the number of people, preferred coverage and available time so the artist can confirm what is possible." },
      { q: "How long before the event should I apply mehndi?", a: "Plan the appointment so the design has time to develop before the function, and ask the artist for timing based on the paste and design. The stain can continue to deepen after the paste is removed." },
    ],
    relatedPages: [
      { label: "Detailed Mehendi package · ₹499", href: "/packages/detailed-mehendi-499" },
      { label: "Arabic mehndi designs", href: "/designs/arabic" },
      { label: "Floral and rose mehndi", href: "/designs/floral" },
      { label: "Back-hand mehndi designs", href: "/designs/back-hand" },
    ],
  },
  "festivals-pooja": {
    h1: "Festival & Pooja Mehndi Designs in Bengaluru",
    metaTitle: "Festival & Pooja Mehndi Designs in Bengaluru",
    metaDescription: "Find festival and Pooja mehndi ideas for Eid, Diwali, Karwa Chauth and Teej. Compare simple, floral and traditional designs from Bengaluru.",
    intro: "Festival mehndi is often chosen for its balance of tradition, comfort and application time. Browse simple, floral and mandala references for celebrations such as Eid, Diwali, Karwa Chauth and Teej, then choose a design that fits the occasion.",
    table: {
      caption: "Festival mehndi styles by occasion",
      headers: ["Occasion", "Design idea", "Useful consideration"],
      rows: [
        ["Eid celebrations", "Floral trails, Arabic vines or a neat palm motif", "Choose a style that fits your preferred coverage and schedule"],
        ["Diwali and Pooja", "Traditional motifs, mandalas or paired floral patterns", "Consider whether you want a quick design or a fuller layout"],
        ["Karwa Chauth and Teej", "Traditional palms, circular motifs or coordinated hand patterns", "Plan the appointment before the function-day schedule becomes busy"],
      ],
      note: "The suggestions are inspiration only. There is no single design that is required for a festival or religious occasion.",
    },
    sections: [
      {
        id: "festival-designs",
        title: "Simple, floral or traditional: which style should you choose?",
        paragraphs: [
          "Simple designs use fewer motifs and more open skin. Arabic-inspired work often follows flowing vines and leaves. Traditional and mandala designs can feel more structured, with central circles, borders and repeated details. Compare examples from each collection rather than choosing by the style name alone.",
        ],
        bullets: ["Simple patterns for shorter appointments", "Floral vines for a softer look", "Mandala and traditional motifs for symmetry", "Back-hand patterns when you prefer lighter coverage"],
      },
      {
        id: "festival-planning",
        title: "Plan for busy festival days",
        paragraphs: [
          "Share the festival date, preferred appointment time and number of people in the enquiry. For a group, mention whether everyone wants the same design or a similar style at different levels of coverage. This helps the artist discuss timing and availability.",
        ],
      },
      {
        id: "festival-budget",
        title: "Compare the classic and detailed collections",
        paragraphs: [
          "The ₹299 Classic Mehendi collection and ₹499 Detailed Mehendi collection provide different design references. The classic collection focuses on floral trails, mandalas and traditional motifs; the detailed collection shows richer patterns. Confirm the exact area, number of hands and quotation before booking either option.",
        ],
      },
    ],
    faqs: [
      { q: "Which mehndi is good for Eid?", a: "Floral trails, Arabic-inspired vines and neat palm patterns are useful options to compare. Choose the coverage and detail level that suit your plans." },
      { q: "What mehndi design can I choose for Karwa Chauth?", a: "Traditional palm designs, mandalas and coordinated front- and back-hand patterns are all possible directions. Browse the gallery and save the examples you prefer." },
      { q: "Are simple mehndi designs suitable for Diwali or Pooja?", a: "Yes. Simple floral trails and small motifs can suit a shorter appointment. Traditional and mandala patterns are alternatives when you want more detail." },
      { q: "Can a group get festival mehndi together?", a: "You can enquire for a group. Share the number of people, location, date and preferred design coverage so availability and timing can be checked." },
    ],
    relatedPages: [
      { label: "Classic Mehendi package · ₹299", href: "/packages/classic-mehendi-299" },
      { label: "Detailed Mehendi package · ₹499", href: "/packages/detailed-mehendi-499" },
      { label: "Traditional and mandala designs", href: "/designs/traditional" },
      { label: "Simple mehndi designs", href: "/designs/simple" },
    ],
  },
  "family-celebrations": {
    h1: "Mehndi Designs for Family Celebrations in Bengaluru",
    metaTitle: "Family Celebration Mehndi Designs | Bengaluru",
    metaDescription: "Explore mehndi ideas for anniversaries, naming ceremonies and family celebrations in Bengaluru. Compare floral, simple and traditional designs.",
    intro: "Family celebrations call for designs that suit the people, setting and time available. This collection helps you explore floral, traditional and back-hand references for anniversaries, naming ceremonies, family gatherings and other milestones.",
    table: {
      caption: "Match the design to your family occasion",
      headers: ["Celebration", "Design direction", "Planning detail"],
      rows: [
        ["Anniversary or family gathering", "Floral, elegant back-hand or light palm design", "Share the event style and preferred coverage"],
        ["Naming ceremony", "Small personalised motif, floral border or traditional pattern", "Confirm any name or date text before the appointment"],
        ["Group celebration", "Coordinated designs with different levels of coverage", "Share the group size and timing for each person"],
      ],
      note: "Personalised text and group applications should be discussed in advance so the artist can confirm feasibility and timing.",
    },
    sections: [
      {
        id: "family-style",
        title: "Design ideas for different family events",
        paragraphs: [
          "A family event may call for a light back-hand design, a floral palm or a more traditional layout. Think about the activity during the function and how much of the hand you want covered. For naming ceremonies, anniversaries and other milestone dates, you can also ask whether a small personalised detail is possible.",
        ],
      },
      {
        id: "family-group",
        title: "Planning mehndi for more than one person",
        paragraphs: [
          "For a group enquiry, share the number of people, preferred styles, location and the time window available. People can choose different levels of detail while keeping a coordinated visual direction. Confirm the final arrangement with the artist rather than assuming every package covers a group.",
        ],
      },
      {
        id: "family-booking",
        title: "What to send when you enquire",
        paragraphs: [
          "Send the event date, approximate start time, locality, number of people and a few saved design references. Mention any text or personalised motif exactly as you want it. The artist can then respond about availability, suitable designs and pricing.",
        ],
        bullets: ["Event type and date", "Location and preferred time", "Number of people", "Design IDs or reference images", "Any personal text or motif"],
      },
    ],
    faqs: [
      { q: "Which mehndi designs are suitable for family functions?", a: "Floral, simple back-hand and traditional patterns can all work. Choose based on the event, preferred coverage and time available." },
      { q: "Can I request a name or date in the design?", a: "Share the exact text and a reference when you enquire. The artist will confirm the possible placement and final design." },
      { q: "Can multiple family members book together?", a: "Send the group size, date, location and preferred application time. The artist can check availability and advise how to plan the appointments." },
      { q: "Do you have designs for anniversaries and naming ceremonies?", a: "The gallery includes floral and traditional references that can be shortlisted for these occasions. Personalised details should be discussed before booking." },
    ],
    relatedPages: [
      { label: "Custom Celebration package · ₹3,500", href: "/packages/custom-celebration-3500" },
      { label: "Back-hand mehndi designs", href: "/designs/back-hand" },
      { label: "Floral and rose mehndi", href: "/designs/floral" },
      { label: "Traditional mehndi designs", href: "/designs/traditional" },
    ],
  },
}

export type PackageSeoContent = {
  h1: string
  metaTitle: string
  metaDescription: string
  intro: string
  table: ContentTable
  sections: EditorialSection[]
  faqs: Faq[]
  relatedPages: RelatedPage[]
}

export const packageSeoContent: Record<string, PackageSeoContent> = {
  "299": {
    h1: "₹299 Classic Mehendi Designs",
    metaTitle: "₹299 Classic Mehendi Designs | Satyam Mehndi Arts",
    metaDescription: "Browse the ₹299 Classic Mehendi collection: floral trails, mandalas and traditional motifs. Check the sample designs and confirm coverage.",
    intro: "The Classic Mehendi collection is the entry-priced design set in the current Satyam Mehndi Arts catalogue. It features floral trails, mandalas and traditional hand or feet motifs. Browse all seven sample images and confirm the exact application area and coverage before booking.",
    table: {
      caption: "₹299 Classic Mehendi collection at a glance",
      headers: ["Detail", "Current listing"],
      rows: [
        ["Listed package price", "₹299"],
        ["Sample gallery", "7 published sample images"],
        ["Design direction", "Floral trails, mandalas and traditional hand or feet motifs"],
        ["Confirm before booking", "Application area, front/back coverage, number of people and appointment availability"],
      ],
      note: "The image count describes the published sample gallery, not a guaranteed number of designs applied during an appointment. Ask the artist to confirm the package scope.",
    },
    sections: [
      {
        id: "classic-whats-included",
        title: "What the Classic Mehendi collection shows",
        paragraphs: [
          "The current catalogue describes this collection as a graceful selection of floral trails, mandalas and traditional hand or feet motifs. The gallery contains seven sample photographs so you can compare the visual style before enquiring.",
          "A sample image is a design reference. The final application area, number of sides, number of people and any changes should be confirmed directly with the artist.",
        ],
      },
      {
        id: "classic-who-suits",
        title: "Who may prefer this design collection?",
        paragraphs: [
          "Start here if you are looking for a classic, less elaborate visual direction and want to compare floral, mandala or traditional motifs. If you prefer denser or more intricate patterns, compare the ₹499 Detailed Mehendi collection as well.",
        ],
      },
      {
        id: "classic-booking",
        title: "Questions to ask before selecting the ₹299 package",
        paragraphs: [
          "Ask whether the listed amount applies to one hand, both hands, one side or a different coverage area. Also check whether feet, travel, multiple people or custom details change the final quotation. These details are not specified by the sample gallery itself.",
        ],
        bullets: ["Which hand or feet area is covered?", "Is the design applied on the front, back or both sides?", "Can I choose a specific sample from the gallery?", "Does the date or location affect availability or pricing?"],
      },
    ],
    faqs: [
      { q: "What designs are available in the ₹299 Classic Mehendi collection?", a: "The current description features floral trails, mandalas and traditional hand or feet motifs. Browse the seven sample images on this page and share the ones you prefer." },
      { q: "Does ₹299 include both hands?", a: "The website does not specify the exact number of hands or sides included. Confirm the application area and coverage with the artist before booking." },
      { q: "Is the ₹299 package suitable for a festival?", a: "The classic floral, mandala and traditional references can be shortlisted for festivals. Choose the design and confirm how much coverage the listed price includes." },
      { q: "Can I request a different design from the gallery?", a: "Share the design ID or reference image with your enquiry. The artist will confirm whether that design can be adapted and whether the quotation changes." },
    ],
    relatedPages: [
      { label: "Festival & Pooja mehndi", href: "/occasions/festivals-pooja" },
      { label: "Simple mehndi designs", href: "/designs/simple" },
      { label: "Traditional and mandala designs", href: "/designs/traditional" },
      { label: "Compare the ₹499 collection", href: "/packages/detailed-mehendi-499" },
    ],
  },
  "499": {
    h1: "₹499 Detailed Mehendi Designs",
    metaTitle: "₹499 Detailed Mehendi Designs | Satyam Mehndi Arts",
    metaDescription: "Explore the ₹499 Detailed Mehendi collection with richer, intricate hand and feet patterns. Browse samples and confirm package coverage.",
    intro: "The Detailed Mehendi collection is described as a richer option, with more intricate hand and feet patterns and fuller visual detail. Review all nine sample images, compare them with the Classic collection and confirm the actual coverage and quotation before booking.",
    table: {
      caption: "₹499 Detailed Mehendi collection at a glance",
      headers: ["Detail", "Current listing"],
      rows: [
        ["Listed package price", "₹499"],
        ["Sample gallery", "9 published sample images"],
        ["Design direction", "Richer motifs and more intricate hand and feet patterns"],
        ["Confirm before booking", "Exact coverage, number of sides, people, custom details and availability"],
      ],
      note: "Sample photographs are references. The price does not by itself define the number of hands, sides or people included; confirm those details with the artist.",
    },
    sections: [
      {
        id: "detailed-collection",
        title: "What makes this collection more detailed?",
        paragraphs: [
          "The package description highlights richer motifs and more intricate hand and feet patterns. Use the gallery to compare line density, filled areas and the amount of visual detail you prefer. It is more useful to choose from the photographs than to rely on the word 'detailed' alone.",
        ],
      },
      {
        id: "detailed-suitability",
        title: "When to compare the detailed collection",
        paragraphs: [
          "This collection is worth reviewing for pre-wedding functions, celebrations or anyone who prefers more elaborate motifs than the Classic collection. It is not automatically a bridal package; if you need dense bridal coverage, compare the dedicated Bridal Signature collection and ask for a coverage-specific quote.",
        ],
      },
      {
        id: "detailed-booking",
        title: "Confirm the package scope",
        paragraphs: [
          "Before booking, ask which area is included, whether the design is for the front or back of the hand, and whether both sides or feet are part of the quoted amount. Share the event date, locality and your selected sample references to receive a clear confirmation.",
        ],
      },
    ],
    faqs: [
      { q: "What is included in the ₹499 Detailed Mehendi collection?", a: "The listing describes richer motifs and more intricate hand and feet patterns. Confirm the exact application area and coverage with the artist before booking." },
      { q: "How is ₹499 different from ₹299 Classic Mehendi?", a: "The Classic collection focuses on floral trails, mandalas and traditional motifs. The Detailed collection is described as having richer motifs and more intricate patterns. Compare both galleries to decide which style you prefer." },
      { q: "Is ₹499 a bridal mehndi package?", a: "The current listing calls it Detailed Mehendi, not a dedicated bridal package. For fuller bridal coverage, review Bridal Signature and confirm the final scope with the artist." },
      { q: "Can I choose one of the nine sample images?", a: "Send the image or its design reference when you enquire. The artist will confirm availability and whether the sample can be applied as shown." },
    ],
    relatedPages: [
      { label: "Engagement & Sangeet mehndi", href: "/occasions/engagement-sangeet" },
      { label: "Festivals & Pooja mehndi", href: "/occasions/festivals-pooja" },
      { label: "Arabic mehndi designs", href: "/designs/arabic" },
      { label: "Compare the ₹299 collection", href: "/packages/classic-mehendi-299" },
    ],
  },
  "3100": {
    h1: "₹3,100 Bridal Signature Mehendi Designs",
    metaTitle: "₹3,100 Bridal Mehendi Package | Satyam Mehndi Arts",
    metaDescription: "See the ₹3,100 Bridal Signature collection with coordinated, detailed bridal hand and forearm motifs. Browse samples and enquire in Bengaluru.",
    intro: "Bridal Signature is the dedicated bridal collection in the current catalogue. Its description highlights dense, detailed work with coordinated motifs across the hands and forearms. Browse ten sample images and discuss the coverage, schedule and any custom details with the artist.",
    table: {
      caption: "₹3,100 Bridal Signature collection at a glance",
      headers: ["Detail", "Current listing"],
      rows: [
        ["Listed package price", "₹3,100"],
        ["Sample gallery", "10 published sample images"],
        ["Design direction", "Dense, detailed bridal work with coordinated hand and forearm motifs"],
        ["Confirm before booking", "Front/back coverage, arm length, feet, personal motifs and appointment time"],
      ],
      note: "The description refers to hands and forearms. Feet, exact arm length, personalised artwork and any additional requirements must be confirmed separately.",
    },
    sections: [
      {
        id: "bridal-signature-style",
        title: "A coordinated look for the bride",
        paragraphs: [
          "The Bridal Signature collection is intended for a denser, more detailed look with motifs coordinated across the hands and forearms. Compare the ten sample images for pattern density, repeated borders and the balance between filled and open areas.",
        ],
      },
      {
        id: "bridal-signature-coverage",
        title: "Confirm coverage in specific terms",
        paragraphs: [
          "Before you book, clarify whether the quotation includes both hands, front and back, the exact point reached on the forearms and any feet design. Do not assume that every area is included simply because it appears in a sample photograph.",
        ],
        bullets: ["Both hands or a different arrangement", "Front and back of each hand", "Forearm length and any elbow coverage", "Feet and ankle artwork, if required", "Names, initials or custom motifs"],
      },
      {
        id: "bridal-signature-schedule",
        title: "Plan the bridal appointment",
        paragraphs: [
          "Share the wedding date, location and the time you need to be ready. Dense bridal work needs a realistic appointment window, so ask the artist to confirm the expected duration for the exact coverage and design you choose.",
        ],
      },
    ],
    faqs: [
      { q: "What is the ₹3,100 Bridal Signature package?", a: "The current listing describes dense, detailed bridal work with coordinated motifs across the hands and forearms. Review the ten sample images and confirm the exact coverage with the artist." },
      { q: "Does the ₹3,100 package include feet mehndi?", a: "Feet coverage is not specified in the current package description. Ask the artist whether it can be included and whether it changes the final quotation." },
      { q: "Can I request a personalised bridal design?", a: "Share your reference image or personal motif when you enquire. The artist will confirm what can be adapted and whether the custom work affects the price or timing." },
      { q: "How long does bridal mehndi take?", a: "Timing depends on how much of the hands and forearms are covered and how detailed the chosen pattern is. Share the design reference and your getting-ready time to receive a realistic estimate." },
    ],
    relatedPages: [
      { label: "Bridal & Wedding mehndi designs", href: "/occasions/bridal-wedding" },
      { label: "Full-hand mehndi designs", href: "/designs/full-hand" },
      { label: "Feet mehndi designs", href: "/designs/feet" },
      { label: "Contact the artist", href: "/contact" },
    ],
  },
  "3500": {
    h1: "₹3,500 Custom Celebration Mehendi Designs",
    metaTitle: "₹3,500 Custom Celebration Mehendi | Satyam Mehndi Arts",
    metaDescription: "Explore the ₹3,500 Custom Celebration collection with theme-led and personalised mehndi samples, including baby-shower artwork.",
    intro: "Custom Celebration is the theme-led collection in the current catalogue. It includes personalised design references, including baby-shower artwork. Browse the four published samples and discuss the theme, wording, application area and appointment details before confirming.",
    table: {
      caption: "₹3,500 Custom Celebration collection at a glance",
      headers: ["Detail", "Current listing"],
      rows: [
        ["Listed package price", "₹3,500"],
        ["Sample gallery", "4 published sample images"],
        ["Design direction", "Theme-led and personalised designs, including baby-shower artwork"],
        ["Confirm before booking", "Final theme, text, application area, number of people and schedule"],
      ],
      note: "The sample images show the design direction. Confirm the final artwork, coverage and any additions with the artist before booking.",
    },
    sections: [
      {
        id: "custom-celebration-themes",
        title: "Personalised mehndi for a special occasion",
        paragraphs: [
          "This collection is designed around theme-led and personalised artwork. The current sample set includes baby-shower artwork, which can help you decide whether you prefer an illustrative motif or a simpler celebration theme.",
        ],
      },
      {
        id: "custom-celebration-reference",
        title: "How to brief a custom design",
        paragraphs: [
          "Send one or two reference images and describe the details that matter most. Write names, dates and short phrases exactly as they should appear. Tell the artist where you want the motif placed and how much of the hand should be covered.",
        ],
        bullets: ["Occasion and preferred theme", "Reference photograph or sketch", "Exact spelling of any name or date", "Preferred placement and coverage", "Event date, location and available time"],
      },
      {
        id: "custom-celebration-confirm",
        title: "Confirm the final artwork and quotation",
        paragraphs: [
          "Personalisation changes the amount of drawing and planning involved. Ask the artist to confirm the final concept, application area, time required and price before treating the sample as a final design. For a baby shower, compare this page with the dedicated Baby Shower occasion collection.",
        ],
      },
    ],
    faqs: [
      { q: "What is included in the ₹3,500 Custom Celebration package?", a: "The current description refers to theme-led and personalised designs, including baby-shower artwork. Confirm the exact custom design, application area and any additional requirements with the artist." },
      { q: "Can this package be used for a baby shower or Godh Bharai?", a: "The sample collection includes baby-shower-themed artwork. Share your preferred theme and references so the artist can confirm the final design." },
      { q: "Can I add a name, date or personal message?", a: "Send the exact text and desired placement when you enquire. The artist will confirm whether it can be incorporated into the design." },
      { q: "How many people are covered by this package?", a: "The current package description does not specify a number of people. Confirm the number of people and requested coverage before booking." },
    ],
    relatedPages: [
      { label: "Baby Shower mehndi designs", href: "/occasions/baby-shower" },
      { label: "Family celebration mehndi", href: "/occasions/family-celebrations" },
      { label: "Floral and rose mehndi", href: "/designs/floral" },
      { label: "Contact the artist", href: "/contact" },
    ],
  },
}

export const siteFaqs: Faq[] = [
  { q: "How do I book Satyam Mehndi Arts?", a: "Browse the occasion, style or price collections, save the design references you like and contact the artist with your event date, location and preferred coverage. The artist will confirm availability and the quotation." },
  { q: "Where is Satyam Mehndi Arts located?", a: "Satyam Mehndi Arts is listed at 56 Cross, 12th Main Road, 3rd Block, Rajajinagar, Bengaluru, Karnataka 560010. Contact the artist to confirm the appointment location and availability." },
  { q: "What are the current mehndi package prices?", a: "The website currently lists Classic Mehendi at ₹299, Detailed Mehendi at ₹499, Bridal Signature at ₹3,100 and Custom Celebration at ₹3,500. Open each package page to review its sample images and confirm its exact coverage." },
  { q: "Do the displayed package prices include both hands?", a: "The exact number of hands, sides and people is not stated for every package. Confirm the application area and final quotation with the artist before booking." },
  { q: "Can I request a design that is not shown in the gallery?", a: "Send a reference photograph or explain the motif you want. The artist will confirm whether it can be adapted and whether the custom work changes the price or timing." },
  { q: "How long does mehndi take to develop its colour?", a: "The stain can look orange or orange-brown at first and deepen over the following day or two. The result varies with the paste, application, skin and aftercare; it is not possible to guarantee one shade or timing." },
  { q: "What should I do before my mehndi appointment?", a: "Arrive with clean, dry skin at the application area and avoid applying lotion or oil immediately beforehand unless your artist instructs otherwise. Share any known sensitivity or previous reaction before the appointment." },
  { q: "Is black henna the same as natural henna?", a: "No. Natural henna usually produces orange, reddish-brown or brown stains. Products marketed as black henna may contain PPD, a hair-dye chemical associated with serious skin reactions. Ask about ingredients and avoid products containing PPD for skin application." },
  { q: "How can I get a darker mehndi stain?", a: "Stain depth varies by skin, henna quality, application time and aftercare. Follow the artist's specific instructions; no home method can guarantee a particular colour." },
  { q: "How do I enquire about an appointment in Bengaluru?", a: "Use the Contact page to call or message on WhatsApp. Include the event date, preferred time, locality, number of people and your selected design references." },
]
