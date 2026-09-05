import { MapPin, Clock, AtSign, Sparkles } from "lucide-react"
import { whatsappUrl } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden bg-[#E0B0BB]">
      {/* CTA */}
      <div className="relative w-full overflow-hidden bg-white py-16 md:py-24">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#E8C4CC]/70 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-28 -right-20 h-96 w-96 rounded-full bg-[#B86B77]/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D4AF37]/10 blur-3xl"
        />
        <div className="relative mx-auto max-w-3xl px-5 text-center md:px-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#B86B77]/25 bg-[#F9EDF0] px-4 py-1.5 text-xs font-medium tracking-wide text-[#8B5A60]">
            <MapPin className="h-3.5 w-3.5 text-[#B86B77]" strokeWidth={2} />
            Cabuyal, Candelaria, Valle
          </span>
          <h2 className="mt-6 text-balance font-serif text-3xl font-medium tracking-tight text-[#3D2E2E] md:text-5xl">
            ¿Lista para consentirte?
          </h2>
          <p className="mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-[#6B5A5C]">
            Agenda tu cita por WhatsApp y cuéntame qué necesitas. Te espero con los brazos abiertos.
          </p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow mt-9 inline-flex items-center gap-2 rounded-full bg-[#B86B77] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white transition-transform duration-300 hover:scale-[1.03]"
          >
            <Sparkles className="h-4 w-4" strokeWidth={2} />
            Reservar mi cita
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-[#B86B77]/20">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-10 md:grid-cols-2 md:px-8 md:py-14">
          <div>
            <span className="font-serif text-xl font-semibold text-[#3D2E2E]">
              Dani <span className="text-[#B86B77]">Studio</span>
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-[#5D4E50]">
              Estética y bienestar en Cabuyal, Candelaria. Un espacio cercano donde tu piel y tu mirada van a brillar.
            </p>
          </div>

          <div className="flex flex-col justify-center gap-3 text-sm text-[#5D4E50] md:items-end md:text-right">
            <p className="flex items-center gap-2 md:justify-end">
              <MapPin className="h-4 w-4 text-[#B86B77]" strokeWidth={1.75} />
              Cabuyal, Candelaria, Valle
            </p>
            <p className="flex items-center gap-2 md:justify-end">
              <Clock className="h-4 w-4 text-[#B86B77]" strokeWidth={1.75} />
              Lun — Sáb · 9 a.m. — 7 p.m.
            </p>
            <div className="flex items-center gap-4 md:justify-end">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 transition-colors hover:text-[#3D2E2E]"
              >
                <AtSign className="h-4 w-4 text-[#B86B77]" strokeWidth={1.75} />
                @danistudio
              </a>
              <a
                href={whatsappUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#B86B77] transition-colors hover:text-[#3D2E2E]"
              >
                Escríbenos
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-[#B86B77]/20 py-5 text-center text-xs text-[#8B5A60]">
          © {new Date().getFullYear()} Dani Studio. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
