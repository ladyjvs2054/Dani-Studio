"use client"

import { useState } from "react"
import Image from "next/image"
import { ArrowUpRight, Search } from "lucide-react"
import { Cormorant_Garamond } from "next/font/google"
import { whatsappUrl } from "@/lib/site"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  style: ["normal", "italic"],
  display: "swap",
})

type Service = { name: string; desc: string; price: string; duration: string; image: string; category?: string }

const CATEGORIES: { id: string; label: string; services: Service[] }[] = [
  {
    id: "cejas",
    label: "Cejas",
    services: [
      { name: "Diseño de Cejas en Henna", desc: "Trazado personalizado con henna natural para definir y colorear tus cejas hasta por 2 semanas.", price: "$28.000", duration: "45 min", image: "/images/cejasHenna.webp" },
      { name: "Laminado de Cejas", desc: "Técnica que alinea, fija y da volumen a las cejas con acabado natural y duradero.", price: "$45.000", duration: "60 min", image: "/images/Cejas1.webp" },
      { name: "Micropigmentación de Cejas", desc: "Diseño semipermanente pelo a pelo para cejas definidas con apariencia natural.", price: "$170.000", duration: "120 min", image: "/images/MicropigmentacionCejasReal.webp" },
    ],
  },
  {
    id: "pestañas",
    label: "Pestañas",
    services: [
      { name: "Extensiones de Pestañas", desc: "Aplicación individual pelo a pelo en volumen ruso o efecto natural según tu mirada.", price: "$140.000", duration: "120 min", image: "/images/extensionnPestañas1.jpg" },
      { name: "Lifting de Pestañas", desc: "Elevación y rizado permanente de tus pestañas naturales sin necesidad de extensiones.", price: "$90.000", duration: "60 min", image: "/images/liftingPestañas1.webp" },
    ],
  },
  {
    id: "facial",
    label: "Facial",
    services: [
      { name: "Limpieza Facial Profunda", desc: "Extracción, exfoliación y hidratación para una piel limpia, luminosa y uniforme.", price: "A consultar", duration: "60 min", image: "/images/limpiezaFacial.webp" },
      { name: "Limpieza Facial para Piel con Tendencia al Acné", desc: "Tratamiento especializado que controla el exceso de grasa, reduce brotes y previene cicatrices.", price: "A consultar", duration: "60 min", image: "/images/LimpiezaFacialAcne.webp" },
      { name: "Hidrafacial", desc: "Hidratación en capas con tecnología de vortex que limpia, exfolia y satura la piel de antioxidantes.", price: "A consultar", duration: "75 min", image: "/images/Hidrafacial.webp" },
      { name: "Peeling", desc: "Renovación celular con ácidos para mejorar textura, manchas y señales de envejecimiento.", price: "A consultar", duration: "50 min", image: "/images/Peeling.webp" },
      { name: "Microdermoabrasión", desc: "Exfoliación mecánica controlada que estimula la regeneración y mejora la absorción de productos.", price: "A consultar", duration: "60 min", image: "/images/Microdermoabrasion.webp" },
      { name: "Máscara LED", desc: "Fototerapia con luz led para calmar inflamación, acelerar cicatrización y estimular colágeno.", price: "A consultar", duration: "45 min", image: "/images/MascaraLed.webp" },
      { name: "Tratamientos Faciales Personalizados", desc: "Protocolo a medida según tu tipo de piel, combinando técnicas y productos de alta gama.", price: "A consultar", duration: "Según plan", image: "/images/TratamientosPersonalizados.webp" },
    ],
  },
  {
    id: "cuerpo",
    label: "Corporal",
    services: [
      { name: "Masaje Reductor", desc: "Técnica manual de presión profunda focalizada en zonas de acumulación grasa y retención de líquidos.", price: "A consultar", duration: "60 min", image: "/images/masajeReductor1.webp" },
      { name: "Maderoterapia", desc: "Masaje con instrumentos de madera que drena, tonifica y remodela el tejido conectivo.", price: "A consultar", duration: "60 min", image: "/images/maderoterapiawebp.webp" },
      { name: "Hidrolipoclasia", desc: "Combinación de hidratación, exfoliación y drenaje para tratar la celulitis y flacidez localizada.", price: "A consultar", duration: "90 min", image: "/images/hidrolipoclasia.webp" },
      { name: "Carboxiterapia", desc: "Infiltración de CO₂ medicinal que estimula la microcirculación y rompe nódulos de grasa.", price: "A consultar", duration: "Según plan", image: "/images/Carboxiterapia.webp" },
      { name: "Lipoláser", desc: "Tecnología láser de baja frecuencia que permeabiliza las membranas adiposas para su eliminación natural.", price: "A consultar", duration: "Según plan", image: "/images/Lipolaser.webp" },
      { name: "Ultracavitación", desc: "Ondas ultrasónicas que fragmentan el tejido graso subcutáneo para reducir medidas localizadas.", price: "A consultar", duration: "Según plan", image: "/images/Ultracavitacion.webp" },
      { name: "Radiofrecuencia", desc: "Energía térmica que estimula la producción de colágeno y elastina para reafirmar la piel.", price: "A consultar", duration: "Según plan", image: "/images/Radiofrecuencia.webp" },
      { name: "Vacumterapia", desc: "Aspiración controlada que activa la circulación sanguínea y linfática, reduciendo la retención.", price: "A consultar", duration: "Según plan", image: "/images/Vacumterapia.webp" },
      { name: "Corrientes TR7", desc: "Electroestimulación que contrae las fibras musculares para tonificar y reafirmar tejidos.", price: "A consultar", duration: "Según plan", image: "/images/CorrientesTR7.webp" },
      { name: "Metalterapia", desc: "Técnica con placas metálicas que estimula puntos estratégicos para modelar y reactivar la circulación.", price: "A consultar", duration: "Según plan", image: "/images/MetalterapiaReal.webp" },
      { name: "Fajón Térmico", desc: "Compresa térmica que abre los poros y potencia la absorción de productos reductores y modeladores.", price: "A consultar", duration: "Según plan", image: "/images/FajonTermicoReal.webp" },
      { name: "Ondas de Choque", desc: "Impactos mecánicos que rompen depósitos de grasa y fibrosis, mejorando la textura de la piel.", price: "A consultar", duration: "Según plan", image: "/images/OndasChoqueReal.webp" },
    ],
  },
  {
    id: "depilacion",
    label: "Depilación",
    services: [
      { name: "Depilación en Cera — Cejas", desc: "Diseño y depilación con cera tibia para cejas limpias, definidas y simétricas.", price: "$10.000", duration: "1 sesión", image: "/images/DepilacionCejas.webp" },
      { name: "Bigote", desc: "Depilación precisa con cera caliente para eliminar vello facial de forma rápida y duradera.", price: "$9.000", duration: "1 sesión", image: "/images/DepilacionBigote.webp" },
      { name: "Axilas", desc: "Depilación con cera que deja la piel axilar suave y libre de vello por semanas.", price: "$15.000", duration: "1 sesión", image: "/images/DepilacionAxila.webp" },
      { name: "Media Pierna", desc: "Depilación con cera desde rodilla hasta tobillo para piernas lisas y libres de irritación.", price: "$28.000", duration: "1 sesión", image: "/images/DepilacionMediaPierna.webp" },
      { name: "Pierna Completa", desc: "Depilación total con cera desde la cadera hasta el tobillo en una sola sesión.", price: "$50.000", duration: "1 sesión", image: "/images/DepilacionPiernaCompleta.webp" },
      { name: "Bikini Parcial", desc: "Depilación con cera en la zona del bikini, eliminando vello visible en los laterales.", price: "$35.000", duration: "1 sesión", image: "/images/DepilacionBikiniParcial.webp" },
      { name: "Bikini Completo", desc: "Depilación integral de la zona íntima con cera, incluyendo ingles, vulva y glúteos.", price: "$45.000", duration: "1 sesión", image: "/images/DepilacionBikiniCompleto.webp" },
    ],
  },
  {
    id: "paquetes",
    label: "Paquetes",
    services: [
      { name: "Paquetes de Reducción", desc: "Programa personalizado que combina aparatología y técnicas manuales para reducir medidas progresivamente.", price: "Desde $350.000", duration: "Según plan", image: "/images/masajeReductor1.webp" },
      { name: "Paquetes Post Quirúrgico", desc: "Acompañamiento estético con drenaje linfático y cuidado de tejidos durante la recuperación postoperatoria.", price: "Desde $300.000", duration: "Según plan", image: "/images/PaquetesDrenajeReal.webp" },
      { name: "Paquetes de Levantamiento de Glúteos", desc: "Protocolo de aparatología y técnicas manuales para tonificar, elevar y remodelar la zona glútea.", price: "Desde $260.000", duration: "Según plan", image: "/images/PaquetesLevantamientoReal.webp" },
      { name: "Paquetes Anticelulíticos", desc: "Combinación de tecnologías y masaje profundo para atacar la celulitis en todas sus etapas.", price: "Desde $280.000", duration: "Según plan", image: "/images/PaquetesAnticeluliticosReal.webp" },
    ],
  },
]

export function Services() {
  const [active, setActive] = useState(CATEGORIES[0].id)
  const [query, setQuery] = useState("")
  const current = CATEGORIES.find((c) => c.id === active) ?? CATEGORIES[0]
  const trimmed = query.trim().toLowerCase()
  const filteredServices = trimmed
    ? CATEGORIES.flatMap((c) =>
        c.services
          .filter((s) => s.name.toLowerCase().includes(trimmed))
          .map((s) => ({ ...s, category: c.label })),
      )
    : current.services

  return (
    <section id="servicios" className="bg-[#F0D5DB] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.4em] text-[#8B5A60]">Nuestros servicios</p>
        <h2
          className="mt-4 text-balance text-4xl font-semibold italic leading-tight text-[#3D2E2E] md:text-5xl"
          style={{ fontFamily: cormorant.style.fontFamily }}
        >
          Tratamientos diseñados para ti
        </h2>
        <p className="mt-4 text-pretty leading-relaxed text-[#6B5A5C]">
          Cada servicio está pensado para cuidarte con atención personalizada, usando productos de calidad y técnicas que realmente funcionan.
        </p>
      </div>

      {/* Search */}
      <div className="mx-auto mt-10 max-w-md">
        <div className="flex items-center gap-3 rounded-full border border-[#B86B77]/15 bg-white/80 px-5 shadow-[0_2px_12px_rgba(120,90,96,0.06)] backdrop-blur-sm transition-colors focus-within:border-[#B86B77]/30">
          <Search className="h-5 w-5 shrink-0 text-[#B86B77]/60" strokeWidth={2} />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Buscar un servicio…"
            aria-label="Buscar un servicio"
            className="w-full bg-transparent py-3.5 text-sm text-[#3D2E2E] outline-none placeholder:text-[#B86B77]/40"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              aria-label="Limpiar búsqueda"
              className="text-xs font-semibold uppercase tracking-wide text-[#8B5A60] hover:text-[#3D2E2E]"
            >
              Limpiar
            </button>
          )}
        </div>
      </div>

      {/* Tabs */}
      {!trimmed && (
      <div className="mt-10 flex justify-center">
        <div
          role="tablist"
          aria-label="Categorías de servicios"
          className="flex flex-wrap justify-center gap-1 rounded-full border border-[#B86B77]/15 bg-white/80 p-1.5 shadow-[0_2px_12px_rgba(120,90,96,0.06)] backdrop-blur-sm"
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
                  : "text-[#8B5A60] hover:text-[#3D2E2E]"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>
      )}

      {/* Cards */}
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {filteredServices.length === 0 ? (
          <div className="col-span-full py-10 text-center text-[#8B5A60]">
            No encontramos servicios que coincidan con "{query}". Prueba con otro término.
          </div>
        ) : (
          filteredServices.map((service, i) => (
          <a
            key={`${service.category ?? current.id}-${service.name}`}
            href={whatsappUrl(`Hola Dani Studio, quiero reservar mi cita de ${service.name}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="group animate-fade-up card-soft flex flex-col justify-between rounded-3xl overflow-hidden"
            style={{ animationDelay: `${i * 90}ms` }}
          >
            <div className="relative h-48 overflow-hidden">
              <Image
                src={service.image}
                alt={service.name}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                loading="lazy"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
              {service.category && (
                <span className="absolute left-3 top-3 rounded-full bg-white/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.15em] text-[#8B5A60] backdrop-blur-md">
                  {service.category}
                </span>
              )}
            </div>

            <div className="p-7">
              <div className="flex items-start justify-between gap-3">
                <h3 className="font-serif text-xl font-bold text-[#3D2E2E]">{service.name}</h3>
                <ArrowUpRight
                  className="mt-1 h-5 w-5 shrink-0 text-[#B86B77]/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#B86B77]"
                  strokeWidth={1.75}
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#6B5A5C]">{service.desc}</p>

              <div className="mt-8 flex items-end justify-between border-t border-[#B86B77]/10 pt-5">
                <span className="text-xs uppercase tracking-[0.2em] text-[#8B5A60]">{service.duration}</span>
                <span className="text-lg font-bold tracking-wide text-[#8B5A60]">{service.price}</span>
              </div>
            </div>
          </a>
          ))
        )}
      </div>

      <div className="mt-12 text-center">
        <a
          href={whatsappUrl("Hola Dani Studio, quiero información sobre sus servicios ✨")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glow inline-flex items-center gap-2 rounded-full bg-primary px-7 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground shadow-[0_4px_20px_rgba(184,107,119,0.3)] transition-all duration-300 hover:scale-[1.03] hover:shadow-[0_6px_28px_rgba(184,107,119,0.4)]"
        >
          Reservar mi cita
        </a>
      </div>
      </div>
    </section>
  )
}
