"use client"

import { MessageCircle } from "lucide-react"
import { whatsappUrl } from "@/lib/site"

export function WhatsappButton() {
  return (
    <a
      href={whatsappUrl()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Reservar cita por WhatsApp"
      className="btn-glow animate-float-soft fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 hover:scale-110 md:h-16 md:w-16"
    >
      <MessageCircle className="h-6 w-6 md:h-7 md:w-7" strokeWidth={1.75} />
      <span className="sr-only">Escríbenos por WhatsApp</span>
    </a>
  )
}
