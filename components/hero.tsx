import Image from "next/image"
import { MapPin, Sparkles } from "lucide-react"
import { whatsappUrl } from "@/lib/site"

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden">
      {/* soft ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold-soft/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-32 top-1/2 h-80 w-80 rounded-full bg-accent/50 blur-3xl"
      />

      <div className="mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-2 md:gap-12 md:px-8 md:pb-24 md:pt-20">
        <div className="animate-fade-up">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-1.5 text-xs font-medium tracking-wide text-muted-foreground backdrop-blur">
            <MapPin className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
            Candelaria, Valle
          </span>

          <h1 className="mt-6 text-balance font-serif text-4xl font-medium leading-[1.05] tracking-tight text-foreground sm:text-5xl md:text-6xl">
            El arte de realzar tu <span className="text-gold-gradient italic">belleza natural</span>
          </h1>

          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-muted-foreground md:text-lg">
            Una experiencia de estética de alta gama diseñada para ti. Tratamientos exclusivos,
            resultados impecables y un espacio pensado para tu bienestar.
          </p>

          <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <a
              href={whatsappUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glow group inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
            >
              <Sparkles className="h-4 w-4 transition-transform duration-500 group-hover:rotate-90" strokeWidth={2} />
              Reservar mi cita
            </a>
            <a
              href="#servicios"
              className="text-sm font-medium text-foreground underline decoration-primary/40 decoration-1 underline-offset-8 transition-colors hover:decoration-primary"
            >
              Ver servicios
            </a>
          </div>

          <div className="mt-12 flex items-center gap-8">
            <div>
              <p className="font-serif text-3xl font-semibold text-foreground">+8</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Años de experiencia</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-serif text-3xl font-semibold text-foreground">+2K</p>
              <p className="text-xs uppercase tracking-widest text-muted-foreground">Clientas felices</p>
            </div>
          </div>
        </div>

        <div className="animate-fade-up [animation-delay:150ms]">
          <div className="relative mx-auto max-w-sm md:max-w-none">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold-soft/60 via-transparent to-accent/50 blur-xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 shadow-[0_30px_80px_-20px_rgba(120,90,50,0.35)]">
              <Image
                src="/images/hero.webp"
                alt="Clienta de Dani Studio con piel radiante y maquillaje natural"
                width={720}
                height={900}
                priority
                className="h-full w-full object-cover"
              />
            </div>
            <div className="glass absolute -bottom-5 -left-5 hidden items-center gap-3 rounded-2xl border border-border/70 px-5 py-3 shadow-lg sm:flex">
              <Sparkles className="h-5 w-5 text-primary" strokeWidth={1.75} />
              <div>
                <p className="font-serif text-sm font-semibold text-foreground">Glow Premium</p>
                <p className="text-xs text-muted-foreground">Resultados que se notan</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
