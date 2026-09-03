export const WHATSAPP_NUMBER = "573206688048" // +57 320 668 8048

export function whatsappUrl(message = "Hola Dani Studio, me gustaría reservar mi cita ✨") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const SITE = {
  name: "Dani Studio",
  location: "Cabuyal, Candelaria, Valle",
  tagline: "Estética & Belleza de Alta Gama",
}
