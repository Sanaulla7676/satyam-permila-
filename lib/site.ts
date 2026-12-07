// Set NEXT_PUBLIC_SITE_URL in hosting to the production origin when a custom domain is connected.
// The public Vercel project URL is the safe canonical fallback for builds without that variable.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://satyam-permila.vercel.app").replace(/\/$/, "")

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
