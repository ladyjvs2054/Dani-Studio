import { Cormorant_Garamond, Dancing_Script } from "next/font/google"
import Image from "next/image"
import { ArrowUpRight, Sparkles } from "lucide-react"
import { whatsappUrl } from "@/lib/site"

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  display: "swap",
})

const dancingScript = Dancing_Script({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
})

type Promotion = { title: string; desc: string; price: string; image: string }

const PROMOTIONS: Promotion[] = [
  {
    title: "Limpieza Facial",
    desc: "Limpia, revitaliza y devuelve luminosidad a tu piel con productos de alta gama.",
    price: "Desde $45.000",
    image: "/images/limpiezaFacial.webp",
  },
  {
    title: "Carboxiterapia",
    desc: "Tratamiento estético con CO₂ medicinal que estimula la circulación y reduce grasa localizada.",
    price: "$60.000 / sesión",
    image: "/images/Carboxiterapia.webp",
  },
  {
    title: "Paquetes Reductores",
    desc: "Combinamos diferentes técnicas y aparatología para crear un plan personalizado según tus objetivos.",
    price: "Desde $350.000",
    image: "/images/masajeReductor1.webp",
  },
  {
    title: "Masajes Postquirúrgicos",
    desc: "Acompañamiento estético con drenaje linfático y cuidado de tejidos durante tu recuperación.",
    price: "Desde $300.000",
    image: "/images/PaquetesDrenajeReal.webp",
  },
]

export function Promotions() {
  return (
    <section id="promociones" className="relative overflow-hidden bg-gradient-to-b from-[#FFFBF2] via-[#FBF3DF] to-[#F6E7C6] py-20 md:py-28">
      <div aria-hidden="true" className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-[#D4AF37]/15 blur-3xl" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-1/4 h-72 w-72 rounded-full bg-[#D4AF37]/15 blur-3xl" />
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.35em] text-[#B8860B]">Ofertas especiales</p>
          <h2
            className="mt-6 text-balance text-4xl leading-snug text-[#B8860B] md:text-6xl"
            style={{ fontFamily: dancingScript.style.fontFamily, fontWeight: 600 }}
          >
            Promociones del mes
          </h2>
          <p className="mt-4 text-pretty leading-relaxed text-zinc-600">
            Aprovecha las ofertas del mes y consiéntete con nuestros tratamientos favoritos.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 md:grid-cols-4">
          {PROMOTIONS.map((promo, i) => (
            <a
              key={promo.title}
              href={whatsappUrl(`Hola Dani Studio, quiero más información sobre la promoción de ${promo.title}`)}
              target="_blank"
              rel="noopener noreferrer"
              className="group animate-fade-up flex flex-col justify-between rounded-3xl border border-amber-900/5 bg-white shadow-md transition-all duration-500 hover:-translate-y-1.5 hover:border-[#D4AF37]/40 hover:shadow-lg overflow-hidden"
              style={{ animationDelay: `${i * 90}ms` }}
            >
              <div className="relative h-40 overflow-hidden">
                <Image
                  src={promo.image}
                  alt={promo.title}
                  fill
                  sizes="(max-width: 900px) 50vw, 25vw"
                  loading="lazy"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span className="absolute left-3 top-3 inline-flex items-center gap-1.5 rounded-full bg-[#D4AF37]/90 px-3 py-1 text-xs font-bold uppercase tracking-wide text-white backdrop-blur">
                  <Sparkles className="h-3 w-3" strokeWidth={2} />
                  Promo
                </span>
              </div>

              <div className="p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-serif text-lg font-bold text-[#3D2E2E]">{promo.title}</h3>
                  <ArrowUpRight
                    className="mt-1 h-4 w-4 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#D4AF37]"
                    strokeWidth={1.75}
                  />
                </div>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{promo.desc}</p>

                <div className="mt-5 border-t border-amber-900/10 pt-4">
                  <span className="text-base font-bold tracking-wide text-[#D4AF37]">{promo.price}</span>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
