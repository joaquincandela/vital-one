"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle } from "lucide-react";
import { Product } from "@/types";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group panel-premium overflow-hidden border-slate-200/80 bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_28px_75px_rgba(15,23,42,0.12)]"
    >
      <div className="relative flex min-h-[280px] items-center justify-center overflow-hidden bg-[linear-gradient(180deg,#f8fafc_0%,#eef6ff_100%)] p-5 sm:min-h-[320px] sm:p-7">
        <div className="absolute inset-x-10 top-4 h-24 rounded-full bg-cyan-200/30 blur-3xl" />

        <span className="absolute left-5 top-5 z-10 rounded-full border border-pink-200 bg-pink-500 px-3 py-1.5 text-[11px] font-bold text-white shadow-[0_12px_28px_rgba(233,30,99,0.24)] sm:left-5 sm:top-5 sm:px-4 sm:py-2 sm:text-xs">
          {product.tag}
        </span>

        <div className="relative overflow-hidden rounded-[28px] border border-white/70 bg-white/75 p-2.5 shadow-[0_20px_60px_rgba(15,23,42,0.07)]">
          <Image
            src={product.image}
            alt={product.name}
            width={280}
            height={280}
            className="rounded-[22px] object-cover transition-transform duration-500 group-hover:scale-[1.04]"
          />
        </div>
      </div>

      <div className="p-5 sm:p-7">
        <h3 className="text-xl font-bold tracking-[-0.04em] text-slate-950 sm:text-2xl">
          {product.name}
        </h3>

        <p className="mb-6 mt-2 text-sm leading-6 text-slate-500">
          {product.subtitle}
        </p>

        <ul className="space-y-3">
          {product.features.map((feature) => (
            <li key={feature} className="flex gap-3 text-sm leading-6 text-slate-600">
              <CheckCircle size={18} className="mt-1 shrink-0 text-green-500" />
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <span className="text-[30px] font-extrabold tracking-[-0.04em] text-[#1a365d] sm:text-3xl">
            {product.price}
          </span>

          <a
            href={product.whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-bento-primary w-full px-6 py-3 text-sm sm:w-auto"
          >
            Comprar
          </a>
        </div>
      </div>
    </motion.div>
  );
}
