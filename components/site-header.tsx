import { whatsappUrl } from "@/lib/site"

const NAV = [
  { label: "Servicios", href: "#servicios" },
  { label: "Promociones", href: "#promociones" },
  { label: "Resultados", href: "#resultados" },
  { label: "Estudio", href: "#estudio" },
]

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 backdrop-blur-md bg-[#FAF8F5]/80 border-b border-rose-900/5">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:h-20 md:px-8">
        <a href="#inicio" className="flex flex-col leading-none">
          <span className="font-serif text-xl font-semibold tracking-tight text-[#2D2424] md:text-2xl">
            Dani <span className="text-gold-gradient">Studio</span>
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.35em] text-zinc-600">
            Estética & Bienestar
          </span>
        </a>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Principal">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative text-sm font-medium text-zinc-600 transition-colors hover:text-[#2D2424]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a
          href={whatsappUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glow rounded-full bg-primary px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-primary-foreground transition-transform duration-300 hover:scale-[1.03] md:px-6 md:text-sm"
        >
          Reservar
        </a>
      </div>
    </header>
  )
}
