"use client"

import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import { whatsappUrl } from "@/lib/site"

type Service = { name: string; desc: string; price: string; duration: string; image: string }

const CATEGORIES: { id: string; label: string; services: Service[] }[] = [
  {
    id: "cejas",
    label: "Cejas",
    services: [
      { name: "Limpieza Facial Profunda", desc: "Hidratación, extracción y luminosidad instantánea.", price: "$120.000", duration: "60 min", image: "/images/gallery-facial.png" },
      { name: "Hidrafacial Signature", desc: "Limpieza profunda con tecnología que deja tu piel suave y fresca.", price: "$220.000", duration: "75 min", image: "/images/gallery-facial.png" },
      { name: "Peeling Renovador", desc: "Renueva la textura y unifica el tono de tu rostro.", price: "$180.000", duration: "50 min", image: "/images/gallery-facial.png" },
    ],
  },
  {
    id: "pestañas",
    label: "Pestañas",
    services: [
      { name: "Extensiones de Pestañas", desc: "Volumen ruso o efecto natural, pelo a pelo.", price: "$140.000", duration: "120 min", image: "/images/extensionnPestañas1.jpg" },
      { name: "Lifting de Pestañas", desc: "Curvatura elevada y duradera sin extensiones.", price: "$90.000", duration: "60 min", image: "/images/liftingPestañas1.webp" },
      { name: "Diseño de Cejas", desc: "Perfilado con visagismo para armonizar tu rostro.", price: "$60.000", duration: "45 min", image: "/images/Cejas1.webp" },
    ],
  },
  {
    id: "cuerpo",
    label: "Corporal",
    services: [
      { name: "Masaje Reductor", desc: "Aromaterapia y técnica profunda para tu descanso.", price: "$150.000", duration: "60 min", image: "/images/masajeReductor1.webp" },
      { name: "Maderoterapia", desc: "Reduce la retención y reactiva tu circulación.", price: "$130.000", duration: "60 min", image: "/images/maderoterapiawebp.webp" },
      { name: "Hidrolipoclasia", desc: "Exfoliación, hidratación y envoltura para tu cuerpo.", price: "$260.000", duration: "90 min", image: "/images/ondasDeChoque.webp" },
    ],
  },
]

export function Services() {
  const [active, setActive] = useState(CATEGORIES[0].id)
  const current = CATEGORIES.find((c) => c.id === active) ?? CATEGORIES[0]

  return (
    <section id="servicios" className="bg-[#F0D5DB] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#8B5A60]">Nuestros servicios</p>
        <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-[#2D2424] md:text-5xl">
          Tratamientos que te van a encantar
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-zinc-600">
          Cada servicio está pensado para cuidarte con atención personalizada, usando productos de calidad y técnicas que realmente funcionan.
        </p>
      </div>

      {/* Tabs */}
      <div className="mt-10 flex justify-center">
        <div
          role="tablist"
          aria-label="Categorías de servicios"
          className="inline-flex rounded-full border border-[#B86B77]/20 bg-white p-1.5 shadow-md"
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
                  : "text-zinc-600 hover:text-[#2D2424]"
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
            className="group animate-fade-up flex flex-col justify-between rounded-3xl border border-amber-900/5 bg-white shadow-md transition-all duration-500 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-lg overflow-hidden"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <div className="relative h-48 overflow-hidden">
              <img
                src={service.image}
                alt={service.name}
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>

            <div className="p-7">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-xl font-semibold leading-snug text-[#2D2424]">{service.name}</h3>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                  strokeWidth={1.75}
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-zinc-600">{service.desc}</p>

              <div className="mt-8 flex items-end justify-between border-t border-amber-900/10 pt-5">
                <span className="text-xs uppercase tracking-widest text-zinc-600">{service.duration}</span>
                <span className="text-lg font-bold tracking-wide text-[#8B5A60]">{service.price}</span>
              </div>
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
      </div>
    </section>
  )
}
