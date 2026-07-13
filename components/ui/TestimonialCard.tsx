"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";

interface Props {
  initials: string;
  name: string;
  city: string;
  text: string;
}

export default function TestimonialCard({
  initials,
  name,
  city,
  text,
}: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="panel-premium h-full p-5 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(15,23,42,0.1)] sm:p-6"
    >
      <div className="mb-4 flex gap-1">
        {[...Array(5)].map((_, i) => (
          <Star key={i} size={16} className="fill-yellow-400 text-yellow-400" />
        ))}
      </div>

      <p className="mb-6 text-[15px] leading-7 text-slate-600">
        &ldquo;{text}&rdquo;
      </p>

      <div className="flex items-center gap-3.5">
        <div className="flex h-[50px] w-[50px] items-center justify-center rounded-[18px] bg-gradient-to-br from-cyan-500 to-blue-700 font-bold text-white shadow-[0_14px_35px_rgba(26,54,93,0.22)] ring-1 ring-white/70">
          {initials}
        </div>

        <div>
          <h4 className="font-bold tracking-[-0.02em] text-slate-950">{name}</h4>
          <p className="text-sm text-slate-500">{city}</p>
        </div>
      </div>
    </motion.div>
  );
}
