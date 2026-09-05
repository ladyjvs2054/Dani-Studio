import Image from "next/image"
import { MapPin, Sparkles } from "lucide-react"
import { whatsappUrl } from "@/lib/site"

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden bg-[#FAF8F5]">
      {/* poster optimizado como base (LCP rápido) */}
      <div aria-hidden="true" className="absolute inset-0 z-0">
        <Image
          src="/images/hero-poster.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      {/* video de fondo único; el poster coincide con la imagen base */}
      <video
        src="/videos/hero.mp4"
        poster="/images/hero-poster.webp"
        autoPlay
        loop
        muted
        playsInline
        preload="metadata"
        fetchPriority="low"
        aria-hidden="true"
        tabIndex={-1}
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover"
      />
      {/* overlay único de contraste */}
      <div aria-hidden="true" className="absolute inset-0 z-0 bg-[#FAF8F5]/50" />
      {/* soft ambient glow */}
      <div
        aria-hidden="true"
        className="animate-blob pointer-events-none absolute -right-40 -top-40 h-96 w-96 rounded-full bg-gold-soft/40 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="animate-blob-slow pointer-events-none absolute -left-32 top-1/2 h-80 w-80 rounded-full bg-accent/50 blur-3xl [animation-delay:4s]"
      />
      <div
        aria-hidden="true"
        className="animate-blob pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-accent/30 blur-3xl [animation-delay:7s]"
      />

      <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-10 px-5 pb-16 pt-12 md:grid-cols-2 md:gap-12 md:px-8 md:pb-24 md:pt-20">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-amber-900/10 bg-white/70 px-4 py-1.5 text-xs font-medium tracking-wide text-zinc-600 backdrop-blur">
            <MapPin className="h-3.5 w-3.5 text-primary" strokeWidth={2} />
            Cabuyal, Candelaria, Valle
          </span>

          <h1 className="mt-6 text-balance font-serif text-4xl font-medium leading-[1.05] tracking-tight text-[#2D2424] sm:text-5xl md:text-6xl">
            Tu belleza, cuidada <span className="italic text-[#B86B77]">con cariño</span>
          </h1>

          <p className="mt-6 max-w-md text-pretty text-base leading-relaxed text-zinc-600 md:text-lg">
            Tratamientos faciales y corporales pensados para ti, con atención personalizada
            y resultados que te van a encantar.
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
              <p className="font-serif text-3xl font-semibold text-[#2D2424]">+8</p>
              <p className="text-xs uppercase tracking-widest text-zinc-600">Años de experiencia</p>
            </div>
            <div className="h-10 w-px bg-border" />
            <div>
              <p className="font-serif text-3xl font-semibold text-[#2D2424]">+2K</p>
              <p className="text-xs uppercase tracking-widest text-zinc-600">Clientas felices</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
