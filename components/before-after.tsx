"use client"

import Image from "next/image"
import { useCallback, useRef, useState } from "react"
import { MoveHorizontal } from "lucide-react"

type SliderResult = {
  type: "slider"
  label: string
  before: string
  after: string
}

type StaticResult = {
  type: "static"
  label: string
  image: string
}

type Result = SliderResult | StaticResult

const RESULTS: Result[] = [
  {
    type: "slider",
    label: "Cejas — Micropigmentación",
    before: "/images/CejasAntes.webp",
    after: "/images/CejasDespues.webp",
  },
  {
    type: "slider",
    label: "Labios — Micropigmentación",
    before: "/images/LabiosAntes.webp",
    after: "/images/LabiosDespues.webp",
  },
  {
    type: "static",
    label: "Tratamiento Corporal — Ángulo frontal",
    image: "/images/AntesyDespues1b.webp",
  },
  {
    type: "static",
    label: "Tratamiento Corporal — Ángulo lateral",
    image: "/images/AntesyDespues1a.webp",
  },
  {
    type: "static",
    label: "Reducción de Medidas — Ángulo frontal",
    image: "/images/AntesyDespues2a.webp",
  },
  {
    type: "static",
    label: "Reducción de Medidas — Ángulo lateral",
    image: "/images/AntesyDespues2b.webp",
  },
]

function SliderCard({ item }: { item: SliderResult }) {
  const [pos, setPos] = useState(50)
  const containerRef = useRef<HTMLDivElement>(null)
  const dragging = useRef(false)

  const updateFromClientX = useCallback((clientX: number) => {
    const el = containerRef.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const pct = ((clientX - rect.left) / rect.width) * 100
    setPos(Math.min(100, Math.max(0, pct)))
  }, [])

  return (
    <div className="animate-fade-up group">
      <div
        ref={containerRef}
        className="relative aspect-square w-full select-none overflow-hidden rounded-[1.5rem] border border-amber-900/5 shadow-lg"
        onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
        onMouseUp={() => (dragging.current = false)}
        onMouseLeave={() => (dragging.current = false)}
        onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
      >
        {/* After (base) */}
        <Image src={item.after} alt={`${item.label} — Después`} fill className="object-cover" />
        <span className="absolute bottom-3 right-3 rounded-full bg-primary/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-primary-foreground backdrop-blur">
          Después
        </span>

        {/* Before (clipped) */}
        <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
          <div className="relative h-full" style={{ width: containerRef.current?.clientWidth ?? "100%" }}>
            <Image src={item.before} alt={`${item.label} — Antes`} fill className="object-cover" />
          </div>
          <span className="glass absolute bottom-3 left-3 rounded-full border border-amber-900/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#2D2424]">
            Antes
          </span>
        </div>

        {/* Handle */}
        <div className="absolute inset-y-0" style={{ left: `${pos}%`, transform: "translateX(-50%)" }}>
          <div className="h-full w-0.5 bg-primary/80" />
          <button
            aria-label="Deslizar para comparar antes y después"
            onMouseDown={() => (dragging.current = true)}
            onTouchStart={() => (dragging.current = true)}
            className="btn-glow absolute top-1/2 left-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-primary text-primary-foreground"
          >
            <MoveHorizontal className="h-4 w-4" strokeWidth={2} />
          </button>
        </div>

        <input
          type="range"
          min={0}
          max={100}
          value={pos}
          onChange={(e) => setPos(Number(e.target.value))}
          aria-label="Comparar antes y después"
          className="sr-only"
        />
      </div>
      <p className="mt-3 text-center text-sm font-medium text-zinc-600">{item.label}</p>
    </div>
  )
}

function StaticCard({ item }: { item: StaticResult }) {
  return (
    <div className="animate-fade-up group">
      <div className="relative aspect-square w-full overflow-hidden rounded-[1.5rem] border border-amber-900/5 shadow-lg">
        <Image
          src={item.image}
          alt={item.label}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-black/60 px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur">
          Antes & Después
        </span>
      </div>
      <p className="mt-3 text-center text-sm font-medium text-zinc-600">{item.label}</p>
    </div>
  )
}

export function BeforeAfter() {
  return (
    <section id="resultados" className="bg-[#FAF8F5] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">Galería de resultados</p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-[#2D2424] md:text-5xl">
            El antes y el después que habla por sí solo
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-zinc-600">
            Resultados reales de nuestras clientas. Desliza para comparar en los tratamientos con comparativa directa.
          </p>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {RESULTS.map((item) =>
            item.type === "slider" ? (
              <SliderCard key={item.label} item={item} />
            ) : (
              <StaticCard key={item.label} item={item} />
            )
          )}
        </div>
      </div>
    </section>
  )
}
