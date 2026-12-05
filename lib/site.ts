// Set NEXT_PUBLIC_SITE_URL in your hosting environment (e.g. https://yourdomain.com).
// It is used for canonical URLs, the sitemap, robots.txt and social previews.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "")

export const SITE_NAME = "Satyam Mehndi Arts"
export const SITE_ALT_NAME = "Parmila Mehandi Art"
export const SITE_PHONE = "+919986889733"
export const SITE_PHONE_DISPLAY = "099868 89733"
export const SITE_ADDRESS = {
  street: "56 Cross, 12th Main Rd, 3rd Block, Rajajinagar",
  city: "Bengaluru",
  region: "Karnataka",
  postalCode: "560010",
  country: "IN",
}
export const SITE_ADDRESS_LINE = "56 Cross, 12th Main Rd, 3rd Block, Rajajinagar, Bengaluru, Karnataka 560010"

export const absoluteUrl = (path = "/") => `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`
