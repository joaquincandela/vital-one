"use client";

import HeroStats from "./HeroStats";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function HeroContent() {
  return (
    <div className="relative z-20 max-w-[520px]">

      {/* Premium Badge */}
      <div className="inline-flex items-center gap-3 rounded-full border border-cyan-300/20 bg-white/10 px-5 py-3 backdrop-blur-xl">

        <span className="h-2.5 w-2.5 rounded-full bg-cyan-300 shadow-[0_0_15px_#67e8f9]" />

        <span className="text-[9px] font-semibold uppercase tracking-[0.28em] text-cyan-200">
          Premium Formula · Investigación Alemana
        </span>

      </div>

      {/* Heading */}
      <div className="mt-8 max-w-[500px]">

        <h1 className="text-[60px] font-black leading-[0.75] tracking-[-0.01em] text-white">

          Recupera tu

          <span className="mt-5 block bg-gradient-to-r from-cyan-300 to-white bg-clip-text text-transparent">
            bienestar
          </span>

          <span className="mt-5 block">
            cada día.
          </span>

        </h1>

      </div>

      {/* Description */}
      <p className="mt-5 max-w-[700px] text-[19px] leading-[1.7] text-white/70">

        Tecnología alemana con ingredientes premium para apoyar tus articulaciones, piel y bienestar.

      </p>

      {/* Price */}
      <div className="mt-3 flex items-end gap-1">

        <div>

          <span className="mb-3 text-[13px] font-semibold uppercase tracking-[0.35em] text-cyan-300">
            Precio Lanzamiento
          </span>

          <h2 className="text-[60px] font-black leading-[1.8] text-white">
            S/120
          </h2>

        </div>

        <div className="pb-1">

          <p className="text-[25px] text-white/35 line-through">
            S/180
          </p>

          <p className="mt-0.5 text-[18px] font-semibold text-emerald-300">
            Ahorras 33%
          </p>

        </div>

      </div>

      {/* Buttons */}
      <div className="mt-5 flex flex-wrap gap-6">

        <a
          href="https://wa.me/51968255972"
          className="btn-bento-whatsapp min-w-[85px]"
        >
          <WhatsAppIcon className="h-7 w-7" />

          Comprar por WhatsApp
        </a>

        <a
          href="#productos"
          className="btn-bento-light min-w-[210px]"
        >
          Ver Productos
        </a>

      </div>

      {/* Trust */}
      <div className="mt-5 flex flex-wrap gap-10 text-[15px] font-medium text-white/70">

        <div className="flex items-center gap-2">

          <span className="text-cyan-300">✓</span>

          Pago Seguro

        </div>

        <div className="flex items-center gap-2">

          <span className="text-cyan-300">✓</span>

          Envíos a Todo Perú

        </div>

        <div className="flex items-center gap-2">

          <span className="text-cyan-300">✓</span>

          Garantía Vital One

        </div>

      </div>

      {/* Stats */}

      <div className="mt-0">
        <HeroStats />
      </div>

    </div>
  );
}

