export const WHATSAPP_NUMBER = "919986889733" // verify this number is active on WhatsApp before launch
export const BUSINESS_NAME = "Satyam Mehndi Arts / Parmila Mehandi Art"

export type EnquiryForm = {
  name: string
  phone: string
  eventType: string
  eventDate: string
  location: string
  guests: string
  notes: string
}

export function buildWhatsAppUrl(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export function buildEnquiryMessage(form: EnquiryForm, selected: { id: string; title: string }[]) {
  return [
    `Hello ${BUSINESS_NAME},`,
    "I would like to enquire about mehendi for my event.",
    "",
    `Name: ${form.name.trim()}`,
    `Phone: ${form.phone.trim()}`,
    `Event: ${form.eventType.trim()}`,
    `Event date: ${form.eventDate || "-"}`,
    `Location: ${form.location.trim() || "-"}`,
    `Number of people: ${form.guests.trim() || "-"}`,
    "",
    "Selected designs:",
    ...selected.map((d) => `- ${d.id} - ${d.title}`),
    "",
    `Notes: ${form.notes.trim() || "-"}`,
    "",
    "Please share your availability and quotation. Thank you.",
  ].join("\n")
}