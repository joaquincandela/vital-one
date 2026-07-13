"use client";

import { motion } from "framer-motion";

interface Props {
  open: boolean;
}

export default function MobileMenuToggle({ open }: Props) {
  return (
    <div className="relative flex h-5 w-5 items-center justify-center">
      <motion.span
        animate={open ? { rotate: 45, y: 0, width: 18 } : { rotate: 0, y: -5, width: 18 }}
        transition={{ duration: 0.24, ease: "easeInOut" }}
        className="absolute h-[2px] rounded-full bg-current"
      />
      <motion.span
        animate={open ? { opacity: 0, scaleX: 0.6 } : { opacity: 1, scaleX: 1 }}
        transition={{ duration: 0.2, ease: "easeInOut" }}
        className="absolute h-[2px] w-[10px] rounded-full bg-current"
      />
      <motion.span
        animate={open ? { rotate: -45, y: 0, width: 18 } : { rotate: 0, y: 5, width: 14 }}
        transition={{ duration: 0.24, ease: "easeInOut" }}
        className="absolute right-0 h-[2px] rounded-full bg-current"
      />
    </div>
  );
}
