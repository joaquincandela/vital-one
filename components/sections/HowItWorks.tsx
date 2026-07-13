"use client";

import { motion } from "framer-motion";

const steps = [
  {
    number: "1",
    title: "Elige tu Producto",
    description:
      "Selecciona el suplemento que mejor se adapte a tus necesidades.",
  },
  {
    number: "2",
    title: "Escríbenos",
    description:
      "Contáctanos por WhatsApp para confirmar tu pedido y resolver dudas.",
  },
  {
    number: "3",
    title: "Recibelo en Casa",
    description:
      "Envios rapidos a todo el Perú con seguimiento y atención personalizada.",
  },
];

export default function HowItWorks() {
  return (
    <section
      id="como-funciona"
      className="bg-gradient-to-b from-slate-50 via-white to-cyan-50/70 py-12 sm:py-[50px]"
    >
      <div className="container">
        <div className="section-header">
          <span className="section-pill mb-4">Proceso Simple</span>

          <h2 className="title-balance">Compra en 3 pasos</h2>  

          <p className="mt-4 text-base leading-7 text-slate-600 sm:text-lg">
            Obtén tus productos Vital One de forma rápida y segura.
          </p>
        </div>

        <div className="relative mb-10 grid gap-5 sm:gap-6 md:grid-cols-3 md:gap-8 lg:gap-10">
          <div className="absolute left-[18%] right-[18%] top-6 hidden h-px bg-gradient-to-r from-transparent via-cyan-200 to-transparent md:block" />

          {steps.map((step, index) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.16, duration: 0.45 }}
              className="relative text-center"
            >
              <div className="mx-auto mb-3.5 flex h-12 w-12 items-center justify-center rounded-[18px] border border-cyan-100 bg-white text-xl font-extrabold text-cyan-700 shadow-[0_12px_28px_rgba(0,180,216,0.12)]">
                {step.number}
              </div>

              <div className="panel-premium p-5 sm:p-6">
                <h3 className="text-base font-bold text-slate-950 md:text-sm lg:text-base">
                  {step.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-slate-600 md:text-xs md:leading-5 lg:text-sm lg:leading-6">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
