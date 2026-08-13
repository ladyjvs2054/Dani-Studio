import { Quote, Star } from "lucide-react"

const TESTIMONIALS = [
  {
    quote:
      "Una experiencia impecable de principio a fin. Mi piel nunca había lucido tan radiante. El lugar es un lujo y la atención, excepcional.",
    name: "Valentina M.",
    detail: "Hidrafacial Signature",
  },
  {
    quote:
      "Las extensiones de pestañas quedaron perfectas, naturales y súper duraderas. Se nota el nivel de detalle y profesionalismo.",
    name: "Carolina G.",
    detail: "Extensiones de pestañas",
  },
  {
    quote:
      "El ambiente es de otro nivel, me sentí consentida en todo momento. Sin duda mi estudio de confianza en Candelaria.",
    name: "Laura T.",
    detail: "Ritual Corporal Gold",
  },
]

export function Testimonials() {
  return (
    <section id="testimonios" className="relative overflow-hidden py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-gold-soft/40 blur-3xl"
      />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">Lo que dicen de nosotras</p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground md:text-5xl">
            Historias que brillan
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {TESTIMONIALS.map((t, i) => (
            <figure
              key={t.name}
              className="glass animate-fade-up flex flex-col rounded-3xl border border-border/70 p-7 shadow-[0_20px_50px_-24px_rgba(120,90,50,0.35)]"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <Quote className="h-8 w-8 text-primary/50" strokeWidth={1.5} />
              <blockquote className="mt-4 flex-1 text-pretty font-serif text-lg italic leading-relaxed text-foreground">
                {t.quote}
              </blockquote>
              <div className="mt-6 flex items-center justify-between border-t border-border/60 pt-5">
                <figcaption>
                  <p className="text-sm font-semibold text-foreground">{t.name}</p>
                  <p className="text-xs text-muted-foreground">{t.detail}</p>
                </figcaption>
                <div className="flex gap-0.5" aria-label="5 de 5 estrellas">
                  {Array.from({ length: 5 }).map((_, s) => (
                    <Star key={s} className="h-3.5 w-3.5 fill-primary text-primary" strokeWidth={0} />
                  ))}
                </div>
              </div>
            </figure>
          ))}
        </div>
      </div>
    </section>
  )
}
