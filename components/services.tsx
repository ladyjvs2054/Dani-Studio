"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { whatsappUrl } from "@/lib/site"

type Service = { name: string; desc: string; price: string; duration: string }

const CATEGORIES: { id: string; label: string; services: Service[] }[] = [
  {
    id: "rostro",
    label: "Rostro",
    services: [
      { name: "Limpieza Facial Profunda", desc: "Hidratación, extracción y luminosidad instantánea.", price: "$120.000", duration: "60 min" },
      { name: "Hidrafacial Signature", desc: "Tecnología de última generación para una piel de porcelana.", price: "$220.000", duration: "75 min" },
      { name: "Peeling Renovador", desc: "Renueva la textura y unifica el tono de tu rostro.", price: "$180.000", duration: "50 min" },
    ],
  },
  {
    id: "mirada",
    label: "Mirada",
    services: [
      { name: "Extensiones de Pestañas", desc: "Volumen ruso o efecto natural, pelo a pelo.", price: "$140.000", duration: "120 min" },
      { name: "Lifting de Pestañas", desc: "Curvatura elevada y duradera sin extensiones.", price: "$90.000", duration: "60 min" },
      { name: "Diseño de Cejas", desc: "Perfilado con visagismo para armonizar tu rostro.", price: "$60.000", duration: "45 min" },
    ],
  },
  {
    id: "cuerpo",
    label: "Cuerpo",
    services: [
      { name: "Masaje Relajante Premium", desc: "Aromaterapia y técnica profunda para tu descanso.", price: "$150.000", duration: "60 min" },
      { name: "Drenaje Linfático", desc: "Reduce la retención y reactiva tu circulación.", price: "$130.000", duration: "60 min" },
      { name: "Ritual Corporal Gold", desc: "Exfoliación, hidratación y envoltura de lujo.", price: "$260.000", duration: "90 min" },
    ],
  },
]

export function Services() {
  const [active, setActive] = useState(CATEGORIES[0].id)
  const current = CATEGORIES.find((c) => c.id === active) ?? CATEGORIES[0]

  return (
    <section id="servicios" className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-28">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">Nuestro catálogo</p>
        <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground md:text-5xl">
          Servicios de alta gama
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
          Cada tratamiento es una experiencia curada al detalle, con productos premium y técnicas de vanguardia.
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex justify-center">
        <div
          role="tablist"
          aria-label="Categorías de servicios"
          className="glass inline-flex rounded-full border border-border/70 p-1.5"
        >
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active === cat.id}
              onClick={() => setActive(cat.id)}
              className={`rounded-full px-5 py-2.5 text-sm font-medium tracking-wide transition-all duration-300 md:px-7 ${
                active === cat.id
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Cards */}
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {current.services.map((service, i) => (
          <article
            key={service.name}
            className="group animate-fade-up flex flex-col justify-between rounded-3xl border border-border/70 bg-card/70 p-7 backdrop-blur transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/40 hover:shadow-[0_24px_60px_-20px_rgba(120,90,50,0.3)]"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <div>
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-xl font-semibold leading-snug text-foreground">{service.name}</h3>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  strokeWidth={1.75}
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
            </div>

            <div className="mt-8 flex items-end justify-between border-t border-border/60 pt-5">
              <span className="text-xs uppercase tracking-widest text-muted-foreground">{service.duration}</span>
              <span className="font-serif text-2xl font-semibold text-gold-gradient">{service.price}</span>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-12 text-center">
        <a
          href={whatsappUrl("Hola Dani Studio, quiero información sobre sus servicios ✨")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glow inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-transform duration-300 hover:scale-[1.03]"
        >
          Reservar mi cita
        </a>
      </div>
    </section>
  )
}
