"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { faqs } from "@/data/faq";

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-shell bg-slate-50">
      <div className="container">
        <div className="section-header">
          <span className="section-pill mb-4">Preguntas Frecuentes</span>

          <h2 className="title-balance">Resolvemos tus Dudas</h2>
        </div>

        <div className="mx-auto max-w-4xl space-y-4">
          {faqs.map((faq, index) => {
            const isOpen = open === index;

            return (
              <div
                key={index}
                className={`overflow-hidden rounded-[28px] border bg-white transition-all duration-300 ${
                  isOpen
                    ? "border-cyan-200 shadow-[0_22px_55px_rgba(0,180,216,0.12)]"
                    : "border-slate-200/70 shadow-[0_14px_35px_rgba(15,23,42,0.05)] hover:border-slate-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.08)]"
                }`}
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : index)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left font-semibold text-slate-900 sm:gap-4 sm:px-7 sm:py-5"
                >
                  <span className="pr-2 text-[15px] leading-6 sm:pr-4 sm:text-base">{faq.question}</span>

                  <span
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl transition-all duration-300 ${
                      isOpen
                        ? "bg-cyan-50 text-cyan-700"
                        : "bg-slate-100 text-slate-500"
                    }`}
                  >
                    <ChevronDown
                      className={`transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: "easeOut" }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 text-[15px] leading-7 text-slate-600 sm:px-7 sm:pb-6">
                        {faq.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
