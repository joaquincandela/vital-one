"use client";

import { motion } from "framer-motion";
import { Award, Heart, Leaf, Microscope } from "lucide-react";

interface Props {
  title: string;
  description: string;
  icon: string;
}

export default function BenefitCard({ title, description, icon }: Props) {
  const icons = {
    microscope: Microscope,
    heart: Heart,
    leaf: Leaf,
    award: Award,
  };

  const Icon = icons[icon as keyof typeof icons];

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="panel-premium h-full p-6 text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_24px_65px_rgba(15,23,42,0.1)] sm:p-7"
    >
      <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-[22px] bg-gradient-to-br from-cyan-50 to-blue-50 shadow-[0_14px_35px_rgba(0,180,216,0.12)]">
        <Icon size={30} className="text-cyan-700" />
      </div>

      <h3 className="text-lg font-bold tracking-[-0.03em] text-slate-950 sm:text-xl">
        {title}
      </h3>

      <p className="mt-3 text-[15px] leading-7 text-slate-600 sm:text-base">{description}</p>
    </motion.div>
  );
}
