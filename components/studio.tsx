import Image from "next/image"

const GALLERY = [
  { src: "/images/gallery-studio.webp", alt: "Interior del estudio de belleza Dani Studio", label: "El espacio" },
  { src: "/images/gallery-facial.png", alt: "Tratamiento facial en Dani Studio", label: "Faciales" },
  { src: "/images/gallery-lashes.png", alt: "Extensiones de pestañas en Dani Studio", label: "Mirada" },
]

export function Studio() {
  return (
    <section id="estudio" className="relative overflow-hidden bg-secondary/40 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative">
            <div className="absolute -inset-3 rounded-[2rem] bg-gradient-to-br from-gold-soft/50 to-transparent blur-xl" />
            <div className="relative overflow-hidden rounded-[2rem] border border-border/70 shadow-[0_30px_80px_-20px_rgba(120,90,50,0.3)]">
              <Image
                src="/images/founder.png"
                alt="Daniela, fundadora y especialista de Dani Studio"
                width={640}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-primary">Sobre el estudio</p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-foreground md:text-5xl">
              Un santuario de belleza en Candelaria
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-muted-foreground">
              En Dani Studio creemos que cada detalle importa. Desde el momento en que cruzas la puerta, te envuelve un
              ambiente sereno y elegante, diseñado para que vivas una experiencia de lujo de principio a fin.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-muted-foreground">
              Nuestra especialista combina técnica, arte y productos de gama alta para revelar tu mejor versión con
              resultados naturales e impecables.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex flex-col">
                <span className="font-serif text-lg font-semibold text-foreground">Daniela R.</span>
                <span className="text-sm text-muted-foreground">Fundadora & especialista en estética</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-14 grid gap-4 sm:grid-cols-3">
          {GALLERY.map((item, i) => (
            <div
              key={item.src}
              className="group relative aspect-[4/5] overflow-hidden rounded-3xl border border-border/70"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <Image
                src={item.src || "/placeholder.svg"}
                alt={item.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              <span className="absolute bottom-4 left-4 text-sm font-semibold uppercase tracking-widest text-white">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
