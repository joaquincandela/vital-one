"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-[#163254] via-[#234871] to-[#00a7ca]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_28%),radial-gradient(circle_at_bottom_right,rgba(0,180,216,0.25),transparent_30%)]" />
      <div className="grid-surface absolute inset-0 opacity-10" />

      <div className="absolute -top-32 right-[-8%] h-[24rem] w-[24rem] rounded-full bg-white/12 blur-3xl sm:h-[34rem] sm:w-[34rem]" />
      <div className="absolute bottom-[-10rem] left-[-6%] h-[20rem] w-[20rem] rounded-full bg-cyan-300/18 blur-3xl sm:h-[28rem] sm:w-[28rem]" />

      <div className="container relative z-10 grid items-center gap-14 pb-24 pt-[8.5rem] sm:pb-24 sm:pt-[9.5rem] lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:pb-28 lg:pt-[10.5rem]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="badge-pill mb-6 text-white shadow-[0_10px_30px_rgba(15,23,42,0.12)]">
            Productos Premium - Hecho en Alemania
          </div>

          <h1 className="max-w-2xl text-5xl font-extrabold leading-[0.95] tracking-[-0.05em] text-white sm:text-6xl lg:text-7xl">
            Tu Bienestar
            <span className="mt-3 block text-cyan-200">Comienza Aquí</span>
          </h1>

          <p className="mt-8 max-w-xl text-base leading-8 text-white/78 sm:text-lg">
            Descubre nuestra línea exclusiva de suplementos nutricionales
            diseñados con tecnología alemana para transformar tu salud desde
            adentro hacia afuera.
          </p>

          <div className="mt-10 flex flex-wrap items-end gap-x-5 gap-y-3 sm:gap-x-6">
            <div className="text-5xl font-extrabold tracking-[-0.06em] text-white sm:text-6xl">
              S/120
            </div>

            <div className="pb-1 text-2xl text-white/30 line-through sm:text-3xl">
              S/180
            </div>

            <div className="mb-1 rounded-full border border-white/14 bg-white/12 px-4 py-2 text-sm font-semibold text-white/90 backdrop-blur-md">
              Ahorra 33%
            </div>
          </div>

          <div className="mt-10 flex flex-col gap-8 sm:flex-row sm:flex-wrap">
            <a
              href="https://wa.me/51968255972"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bento-whatsapp"
            >
              <WhatsAppIcon className="h-5 w-5" />
              Comprar por WhatsApp
            </a>

            <a href="#productos" className="btn-bento-light">
              Ver Productos
            </a>
          </div>

          <div className="mt-12 grid gap-8 sm:grid-cols-3 sm:gap-8 lg:gap-10">
            <div className="rounded-[24px] border border-white/10 bg-white/6 px-5 py-5 backdrop-blur-sm">
              <h3 className="text-2xl font-bold tracking-[0.06em] text-white">
                10,000+
              </h3>
              <p className="mt-2 text-sm text-white/62">Clientes Satisfechos</p>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/6 px-5 py-5 backdrop-blur-sm">
              <h3 className="text-3xl font-bold tracking-[-0.04em] text-white">
                100%
              </h3>
              <p className="mt-2 text-sm text-white/62">Natural</p>
            </div>

            <div className="rounded-[24px] border border-white/10 bg-white/6 px-5 py-5 backdrop-blur-sm">
              <h3 className="text-3xl font-bold tracking-[-0.04em] text-white">
                4.9
              </h3>
              <p className="mt-2 text-sm text-white/62">Calificaci&oacute;n</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
          className="relative flex items-center justify-center pb-2"
        >
          <div className="absolute h-[23rem] w-[23rem] rounded-full bg-cyan-300/20 blur-3xl sm:h-[30rem] sm:w-[30rem]" />

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ repeat: Infinity, duration: 4 }}
            className="absolute right-3 top-14 z-20 hidden rounded-full border border-white/60 bg-white/82 px-3.5 py-2.5 shadow-[0_16px_42px_rgba(15,23,42,0.14)] backdrop-blur-xl lg:block"
          >
            <h4 className="text-[13px] font-semibold tracking-[-0.03em] text-slate-950">
              F&oacute;rmula Alemana
            </h4>
            <p className="mt-0.5 text-[11px] text-slate-500">
              Tecnolog&iacute;a premium
            </p>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 5 }}
            className="absolute bottom-[5.75rem] left-3 z-20 hidden rounded-full border border-white/60 bg-white/82 px-3.5 py-2.5 shadow-[0_16px_42px_rgba(15,23,42,0.14)] backdrop-blur-xl lg:block"
          >
            <h4 className="text-[13px] font-semibold tracking-[-0.03em] text-slate-950">
              100% Natural
            </h4>
            <p className="mt-0.5 text-[11px] text-slate-500">Sin aditivos</p>
          </motion.div>

          <motion.div
            animate={{ y: [0, -18, 0] }}
            transition={{ repeat: Infinity, duration: 6 }}
            className="relative z-10"
          >
            <div className="absolute inset-4 rounded-[36px] bg-cyan-300/20 blur-2xl" />
            <div className="relative overflow-hidden rounded-[34px] border border-white/16 bg-white/8 p-2.5 shadow-[0_28px_80px_rgba(15,23,42,0.28)] backdrop-blur-md">
              <Image
                src="/images/products/colageno.jpeg"
                alt="Col\u00e1geno Hidrolizado"
                width={460}
                height={460}
                priority
                className="rounded-[30px] object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
