"use client";

import { Phone } from "lucide-react";
import { motion } from "framer-motion";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function CTA() {
  return (
    <section className="section-shell-tight relative overflow-hidden bg-gradient-to-br from-[#1a365d] via-[#244a79] to-[#00b4d8]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.16),transparent_30%),radial-gradient(circle_at_bottom_left,rgba(0,180,216,0.28),transparent_30%)]" />
      <div className="absolute -top-24 right-[-8%] h-72 w-72 rounded-full bg-white/8 blur-3xl" />

      <div className="container relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mx-auto max-w-5xl rounded-[30px] border border-white/14 bg-white/10 px-5 py-8 text-center shadow-[0_28px_80px_rgba(15,23,42,0.2)] backdrop-blur-xl sm:rounded-[34px] sm:px-10 sm:py-10 lg:px-14"
        >
          <h2 className="text-3xl font-extrabold tracking-[-0.05em] text-white sm:text-5xl">
            ¿Listo para Transformar tu Salud?
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-white/78 sm:text-lg">
            No esperes más para sentirte mejor. Nuestros productos premium
            están a solo un mensaje de distancia.
          </p>

          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row sm:flex-wrap">
            <a
              href="https://wa.me/51968255972"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bento-whatsapp w-full sm:w-auto"
            >
              <WhatsAppIcon className="h-[22px] w-[22px]" />
              Escribir por WhatsApp
            </a>

            <a href="tel:+51968255972" className="btn-bento-light w-full sm:w-auto">
              <Phone size={22} />
              Llamar Ahora
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
