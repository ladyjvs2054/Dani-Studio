export const WHATSAPP_NUMBER = "573001234567" // Reemplaza con el número real de Dani Studio

export function whatsappUrl(message = "Hola Dani Studio, me gustaría reservar mi cita ✨") {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export const SITE = {
  name: "Dani Studio",
  location: "Candelaria, Valle",
  tagline: "Estética & Belleza de Alta Gama",
}
