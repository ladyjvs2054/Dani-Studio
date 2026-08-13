import { MapPin, Clock, AtSign, Sparkles } from "lucide-react"
import { whatsappUrl } from "@/lib/site"

export function SiteFooter() {
  return (
    <footer className="relative overflow-hidden">
      {/* CTA */}
      <div className="mx-auto max-w-6xl px-5 pb-16 md:px-8">
        <div className="relative overflow-hidden rounded-[2.5rem] border border-border/70 bg-gradient-to-br from-accent/60 via-card to-secondary/60 px-6 py-14 text-center md:px-16 md:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-gold-soft/50 blur-3xl"
          />
          <span className="relative inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur">
            <MapPin className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
            Candelaria, Valle
          </span>
          <h2 className="relative mt-6 text-balance font-serif text-3xl font-medium tracking-tight text-foreground md:text-5xl">
            Reserva tu experiencia de belleza
          </h2>
          <p className="relative mx-auto mt-4 max-w-lg text-pretty leading-relaxed text-muted-foreground">
            Los cupos son limitados para garantizar una atención exclusiva. Agenda tu cita hoy mismo por WhatsApp.
          </p>
          <a
            href={whatsappUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glow relative mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
          >
            <Sparkles className="h-4 w-4" strokeWidth={2} />
            Reservar mi cita
          </a>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-border/60">
        <div className="mx-auto grid max-w-6xl gap-8 px-5 py-12 md:grid-cols-3 md:px-8">
          <div>
            <span className="font-serif text-xl font-semibold text-foreground">
              Dani <span className="text-gold-gradient">Studio</span>
            </span>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-muted-foreground">
              Estética y belleza de alta gama. Realzamos tu belleza natural con dedicación y detalle.
            </p>
          </div>

          <div className="space-y-3 text-sm text-muted-foreground">
            <p className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary" strokeWidth={1.75} />
              Candelaria, Valle del Cauca
            </p>
            <p className="flex items-center gap-2">
              <Clock className="h-4 w-4 text-primary" strokeWidth={1.75} />
              Lun — Sáb · 9:00 a.m. — 7:00 p.m.
            </p>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-foreground"
            >
              <AtSign className="h-4 w-4 text-primary" strokeWidth={1.75} />
              @danistudio
            </a>
          </div>

          <div className="md:text-right">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex rounded-full border border-primary/40 px-6 py-3 text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              Escríbenos
            </a>
          </div>
        </div>
        <div className="border-t border-border/60 py-6 text-center text-xs text-muted-foreground">
          © {new Date().getFullYear()} Dani Studio · Candelaria, Valle. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  )
}
