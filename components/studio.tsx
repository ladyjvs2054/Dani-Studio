import { Check } from "lucide-react"
import Image from "next/image"

const FEATURES = [
  "Atención personalizada",
  "Tratamientos faciales y corporales",
  "Diferentes técnicas y aparatología",
  "Espacio cómodo y privado",
  "Orientación según tus objetivos",
  "Atención con cita previa",
]

export function Studio() {
  return (
    <section id="estudio" className="relative overflow-hidden bg-[#794A6B] py-20 md:py-28">
      <div aria-hidden="true" className="absolute inset-0 opacity-20">
        <Image
          src="/images/FondoListaParaConsentirte.webp"
          alt=""
          fill
          sizes="100vw"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-pink-200 mb-2">¿Por qué Dani Studio?</p>
            <h2 className="text-white font-serif font-bold text-3xl md:text-4xl leading-tight mb-4">
              Más que un tratamiento, una experiencia
            </h2>
            <p className="text-rose-50/90 font-sans text-base leading-relaxed mb-4">
              En Dani Studio queremos que te sientas cómoda, escuchada y segura durante tu proceso.
            </p>

            <ul className="space-y-3">
              {FEATURES.map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-rose-50/90 font-sans text-base">
                  <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white/15">
                    <Check className="h-4 w-4 text-pink-200" strokeWidth={2.5} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>

            <p className="mt-6 text-rose-50/90 font-sans text-base leading-relaxed">
              Tu belleza merece tiempo, cuidado y dedicación.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex flex-col">
                <span className="font-bold text-lg text-white">Daniela B.</span>
                <span className="text-pink-200 font-medium text-sm">Fundadora & especialista en estética</span>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-white/20 shadow-2xl">
              <Image
                src="/images/daniMoradoInicio.webp"
                alt="Daniela, fundadora y especialista de Dani Studio"
                width={640}
                height={800}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
