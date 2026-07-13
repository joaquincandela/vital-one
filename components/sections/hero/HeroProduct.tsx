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
      className={`absolute rounded-2xl border border-white/15 bg-white/10 px-3 py-3 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,.18)] sm:px-4 sm:py-3.5 lg:px-5 lg:py-4 ${className}`}
    >
      <p className="text-[10px] uppercase tracking-[0.14em] text-cyan-200 sm:text-[11px] lg:text-xs lg:tracking-[0.18em]">
        {title}
      </p>

      <p className="mt-1 text-xs font-semibold text-white sm:text-[13px] lg:text-sm">
        {subtitle}
      </p>
    </motion.div>
  );
}

export default function HeroProduct() {
  return (
    <div className="relative flex h-[460px] items-center justify-center overflow-visible sm:h-[560px] lg:h-[760px]">
      <div className="absolute">
        <div className="absolute left-1/2 top-1/2 h-[340px] w-[340px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-400/15 blur-[90px] sm:h-[480px] sm:w-[480px] sm:blur-[130px] lg:h-[620px] lg:w-[620px] lg:blur-[170px]" />
        <div className="absolute left-1/2 top-1/2 h-[230px] w-[230px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-300/20 blur-[70px] sm:h-[320px] sm:w-[320px] sm:blur-[90px] lg:h-[420px] lg:w-[420px] lg:blur-[100px]" />
      </div>

      <div className="absolute h-[360px] w-[360px] rounded-full border border-cyan-300/10 sm:h-[470px] sm:w-[470px] lg:h-[650px] lg:w-[650px]" />
      <div className="absolute h-[270px] w-[270px] rounded-full border border-cyan-300/10 sm:h-[360px] sm:w-[360px] lg:h-[500px] lg:w-[500px]" />
      <div className="absolute h-[190px] w-[190px] rounded-full border border-cyan-300/10 sm:h-[250px] sm:w-[250px] lg:h-[360px] lg:w-[360px]" />

      <motion.div
        animate={{
          y: [0, -12, 0],
        }}
        transition={{
          duration: 5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-30 w-full max-w-[300px] sm:max-w-[390px] lg:max-w-[unset]"
      >
        <Image
          src="/images/products/colageno.png"
          alt="ColÃ¡geno Vital One"
          width={870}
          height={870}
          priority
          className="drop-shadow-[0_30px_70px_rgba(0,0,0,.45)] lg:drop-shadow-[0_60px_150px_rgba(0,0,0,.55)]"
        />
      </motion.div>

      <div className="absolute bottom-[80px] z-10 sm:bottom-[105px] lg:bottom-[145px]">
        <div className="absolute left-1/2 top-0 h-6 w-[200px] -translate-x-1/2 rounded-full bg-cyan-300 opacity-70 blur-xl sm:h-7 sm:w-[280px] lg:h-8 lg:w-[360px]" />
        <div className="h-[24px] w-[190px] rounded-full bg-gradient-to-b from-cyan-300 to-cyan-500 sm:h-[30px] sm:w-[250px] lg:h-[38px] lg:w-[330px]" />
        <div className="absolute top-3 h-[44px] w-[190px] rounded-full bg-[#153D88] sm:top-3.5 sm:h-[56px] sm:w-[250px] lg:top-4 lg:h-[70px] lg:w-[330px]" />
      </div>

      <FloatingBadge
        className="left-0 top-14 sm:left-2 sm:top-24 lg:left-0 lg:top-68"
        title="Tecnología ✨ "
        subtitle="Investigación Alemana"
      />

      <FloatingBadge
        className="right-0 top-8 sm:right-4 sm:top-18 lg:right-10 lg:top-50"
        title="Ingredientes 💚"
        subtitle="100% Premium"
      />

      <FloatingBadge
        className="right-1 bottom-28 sm:right-4 sm:bottom-20 lg:right-8 lg:bottom-50"
        title="Garantía 🙌"
        subtitle="Calidad Certificada"
      />
    </div>
  );
}
