import Image from "next/image"

export function Studio() {
  return (
    <section id="estudio" className="relative overflow-hidden bg-[#794A6B] py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-2">
          <div className="relative">
            <div className="relative overflow-hidden rounded-[2rem] border-2 border-white/20 shadow-2xl">
              <Image
                src="/images/daniMoradoInicio.webp"
                alt="Daniela, fundadora y especialista de Dani Studio"
                width={640}
                height={800}
                className="h-full w-full object-cover"
              />
            </div>
          </div>

          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-pink-200">Sobre el estudio</p>
            <h2 className="mt-4 text-balance font-serif text-3xl font-medium tracking-tight text-white md:text-5xl">
              Un espacio para consentirte en Candelaria
            </h2>
            <p className="mt-5 text-pretty leading-relaxed text-pink-50/90">
              Dani Studio nació con la idea de ofrecer un lugar donde te sientas cómoda y bien cuidada.
              Un espacio cercano, familiar, donde cada detalle está pensado para que disfrutes.
            </p>
            <p className="mt-4 text-pretty leading-relaxed text-pink-50/90">
              Aquí no solo vas a mejorar tu piel o tu mirada: vas a vivir una experiencia de bienestar
              con atención personalizada y productos que realmente funcionan.
            </p>

            <div className="mt-8 flex items-center gap-4">
              <div className="flex flex-col">
                <span className="font-serif text-lg font-semibold text-white">Daniela R.</span>
                <span className="text-sm text-pink-200">Fundadora & especialista en estética</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
