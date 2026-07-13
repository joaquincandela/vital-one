"use client";

import { motion } from "framer-motion";

const stats = [
  {
    value: "1 000+ 🤝",
    label: "Clientes Felices",
  },
  {
    value: "100% 💎",
    label: "Ingredientes Premium",
  },
  {
    value: "4.9 ⭐",
    label: "Calificación",
  },
];

export default function HeroStats() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.35, duration: 0.7 }}
      className="grid gap-3 pt-4 min-[480px]:grid-cols-3 sm:gap-4 lg:grid-cols-3 lg:gap-6"
    >
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="rounded-2xl border border-white/10 bg-white/10 px-4 py-4 backdrop-blur-xl shadow-[0_20px_60px_rgba(0,0,0,.18)] transition-all duration-300 hover:-translate-y-1 hover:bg-white/15"
        >
          <div className="text-xl font-bold text-white sm:text-2xl">
            {stat.value}
          </div>

          <div className="mt-2 text-sm leading-6 text-white/70">
            {stat.label}
          </div>
        </div>
      ))}
    </motion.div>
  );
}
