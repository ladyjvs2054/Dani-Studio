"use client"

import Image from "next/image"
import { useCallback, useRef, useState } from "react"
import { MoveHorizontal } from "lucide-react"

export function BeforeAfter() {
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
    <section id="resultados" className="bg-[#FAF8F5] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
      <div className="grid items-center gap-12 md:grid-cols-2">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">Galería de resultados</p>
          <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-[#2D2424] md:text-5xl">
            El antes y el después que habla por sí solo
          </h2>
          <p className="mt-5 text-pretty leading-relaxed text-zinc-600">
            Desliza para descubrir la transformación. Resultados reales de nuestras clientas tras sus tratamientos
            faciales.
          </p>
          <ul className="mt-8 space-y-3">
            {["Piel visiblemente más luminosa", "Textura suave y uniforme", "Efecto glow duradero"].map((item) => (
              <li key={item} className="flex items-center gap-3 text-sm text-zinc-600">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-accent text-primary">✓</span>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <div className="animate-fade-up [animation-delay:120ms]">
          <div
            ref={containerRef}
            className="relative aspect-square w-full select-none overflow-hidden rounded-[2rem] border border-amber-900/5 shadow-[0_30px_80px_-20px_rgba(120,90,50,0.3)]"
            onMouseMove={(e) => dragging.current && updateFromClientX(e.clientX)}
            onMouseUp={() => (dragging.current = false)}
            onMouseLeave={() => (dragging.current = false)}
            onTouchMove={(e) => updateFromClientX(e.touches[0].clientX)}
          >
            {/* After (base) */}
            <Image src="/images/after.webp" alt="Piel después del tratamiento facial premium" fill className="object-cover" />
            <span className="absolute bottom-4 right-4 rounded-full bg-primary/90 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary-foreground backdrop-blur">
              Después
            </span>

            {/* Before (clipped) */}
            <div className="absolute inset-0 overflow-hidden" style={{ width: `${pos}%` }}>
              <div className="relative h-full" style={{ width: containerRef.current?.clientWidth ?? "100%" }}>
                <Image src="/images/before.webp" alt="Piel antes del tratamiento facial" fill className="object-cover" />
              </div>
              <span className="glass absolute bottom-4 left-4 rounded-full border border-amber-900/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-[#2D2424]">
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
                className="btn-glow absolute top-1/2 left-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 cursor-ew-resize items-center justify-center rounded-full bg-primary text-primary-foreground"
              >
                <MoveHorizontal className="h-5 w-5" strokeWidth={2} />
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
        </div>
      </div>
      </div>
    </section>
  )
}
