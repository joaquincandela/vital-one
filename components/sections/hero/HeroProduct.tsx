"use client";

import Image from "next/image";
import { motion } from "framer-motion";

function FloatingBadge({
  className,
  title,
  subtitle,
}: {
  className: string;
  title: string;
  subtitle: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`absolute rounded-2xl border border-white/15 bg-white/10 px-5 py-4 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,.18)] ${className}`}
    >
      <p className="text-xs uppercase tracking-[0.18em] text-cyan-200">
        {title}
      </p>

      <p className="mt-1 text-sm font-semibold text-white">
        {subtitle}
      </p>
    </motion.div>
  );
}

export default function HeroProduct() {
  return (
    <div className="relative flex h-[760px] items-center justify-center overflow-visible">

      {/* ========================================= */}

      {/* MAIN GLOW */}

      <div className="absolute">

  <div className="absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-[170px]" />

  <div className="absolute left-1/2 top-1/2 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-[100px]" />

      </div>

    {/* ========================================= */}

    {/* Rings */}

    <div className="absolute h-[650px] w-[650px] rounded-full border border-cyan-300/10" />

    <div className="absolute h-[500px] w-[500px] rounded-full border border-cyan-300/10" />

    <div className="absolute h-[360px] w-[360px] rounded-full border border-cyan-300/10" />

      {/* Producto */}
      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-30 lg:translate-x-0"
      >
        <Image
          src="/images/products/colageno.png"
          alt="Colágeno Vital One"
          width={870}
          height={870}
          priority
          className="drop-shadow-[0_60px_150px_rgba(0,0,0,.55)]"
        />
      </motion.div>

      {/* ========================================= */}

      {/* PEDESTAL */}

      <div className="absolute bottom-[145px] z-10">

        <div className="absolute left-1/2 top-0 h-8 w-[360px] -translate-x-1/2 rounded-full bg-cyan-300 blur-xl opacity-70" />

        <div className="h-[38px] w-[330px] rounded-full bg-gradient-to-b from-cyan-300 to-cyan-500" />

        <div className="absolute top-4 h-[70px] w-[330px] rounded-full bg-[#153D88]" />

      </div>

      {/* Badges */}

      <FloatingBadge
        className="left-0 top-68"
        title="🧪Tecnología"
        subtitle="Investigación Alemana"
      />

      <FloatingBadge
        className="right-10 top-50"
        title="🌿Ingredientes"
        subtitle="100% Premium"
      />

      <FloatingBadge
        className="right-8 bottom-50"
        title="🛡️Garantía"
        subtitle="Calidad Certificada"
      />
    </div>
  );
}

