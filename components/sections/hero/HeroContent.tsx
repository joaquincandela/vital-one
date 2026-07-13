"use client";

import HeroStats from "./HeroStats";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function HeroContent() {
  return (
    <div className="relative z-20 max-w-[520px] text-center lg:text-left">
      <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-cyan-300/20 bg-white/10 px-4 py-2.5 backdrop-blur-xl sm:gap-3 sm:px-5 sm:py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_15px_#67e8f9]" />
        <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-cyan-200 sm:text-[9px] sm:tracking-[0.28em]">
          Formula Premium· Investigación Alemana
        </span>
      </div>

      <div className="mt-8 max-w-[500px]">
        <h1 className="text-[42px] font-black leading-[0.84] tracking-[-0.03em] text-white sm:text-[52px] lg:text-[60px] lg:leading-[0.75] lg:tracking-[-0.01em]">
          Recupera tu
          <span className="mt-5 block bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent">
            bienestar
          </span>
          <span className="mt-5 block">cada día.</span>
        </h1>
      </div>

      <p className="mt-5 max-w-[700px] text-base leading-7 text-white/70 sm:text-[18px] sm:leading-[1.75] lg:text-[19px] lg:leading-[1.7]">
        Tecnología alemana con ingredientes premium para apoyar tus
        articulaciones, piel y bienestar.
      </p>

      <div className="mt-5 flex flex-wrap items-end justify-center gap-3 text-left sm:gap-4 lg:mt-3 lg:justify-start lg:gap-1">
        <div>
          <span className="mb-2 block text-[11px] font-semibold uppercase tracking-[0.26em] text-cyan-300 sm:mb-3 sm:text-[13px] sm:tracking-[0.35em]">
            Precio Lanzamiento
          </span>
          <h2 className="text-[48px] font-black leading-none text-white sm:text-[56px] lg:text-[60px] lg:leading-[1.8]">
            S/120
          </h2>
        </div>

        <div className="pb-1 sm:pb-2 lg:pb-1">
          <p className="text-[22px] text-white/35 line-through sm:text-[25px]">
            S/180
          </p>
          <p className="mt-0.5 text-base font-semibold text-emerald-300 sm:text-[18px]">
            Ahorras 33%
          </p>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-4 sm:flex-row sm:flex-wrap sm:justify-center lg:justify-start">
        <a
          href="https://wa.me/51968255972"
          className="btn-bento-whatsapp w-full sm:w-auto sm:min-w-[85px]"
        >
          <WhatsAppIcon className="h-7 w-7" />
          Comprar por WhatsApp
        </a>

        <a
          href="#productos"
          className="btn-bento-light w-full sm:w-auto sm:min-w-[210px]"
        >
          Ver Productos
        </a>
      </div>

      <div className="mt-5 flex flex-wrap justify-center gap-x-6 gap-y-3 text-sm font-medium text-white/70 sm:text-[15px] lg:justify-start lg:gap-10">
        <div className="flex items-center gap-2">
          <span className="text-cyan-300"></span>
          Pago Seguro
        </div>

        <div className="flex items-center gap-2">
          <span className="text-cyan-300"></span>
          Envíos a Todo Perú
        </div>

        <div className="flex items-center gap-2">
          <span className="text-cyan-300"></span>
          Garantía Vital One
        </div>
      </div>

      <div className="mt-2">
        <HeroStats />
      </div>
    </div>
  );
}
