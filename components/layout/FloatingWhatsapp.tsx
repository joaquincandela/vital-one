"use client";

import { motion } from "framer-motion";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function FloatingWhatsapp() {
  return (
    <motion.a
      href="https://wa.me/51968255972"
      target="_blank"
      rel="noopener noreferrer"
      initial={{ scale: 0 }}
      animate={{ scale: 1, y: [0, -4, 0] }}
      transition={{
        scale: { duration: 0.5 },
        y: { repeat: Infinity, duration: 3.6, ease: "easeInOut" },
      }}
      className="fixed bottom-5 right-5 z-[999] flex h-14 w-14 items-center justify-center rounded-[20px] bg-gradient-to-br from-[#25D366] via-[#20c35f] to-[#128C7E] text-white shadow-[0_16px_36px_rgba(18,140,126,0.24)] ring-1 ring-white/35 transition-all duration-300 hover:scale-[1.03] sm:bottom-7 sm:right-7"
      aria-label="Contactar por WhatsApp"
    >
      <span className="absolute inset-0 rounded-[20px] bg-emerald-400/20 blur-sm" />
      <span className="absolute inset-0 rounded-[20px] border border-white/18" />
      <WhatsAppIcon className="relative z-10 h-[25px] w-[25px]" />
    </motion.a>
  );
}
