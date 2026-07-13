"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import MobileMenuToggle from "@/components/ui/MobileMenuToggle";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

const navItems = [
  {
    href: "#productos",
    label: "Productos",
  },
  {
    href: "#beneficios",
    label: "Beneficios",
  },
  {
    href: "#como-funciona",
    label: "Cómo comprar",
  },
  {
    href: "#testimonios",
    label: "Testimonios",
  },
  {
    href: "#faq",
    label: "FAQ",
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (!mobileMenu) {
      return;
    }

    const closeMenu = () => setMobileMenu(false);
    window.addEventListener("resize", closeMenu);

    return () => {
      window.removeEventListener("resize", closeMenu);
    };
  }, [mobileMenu]);

  const linkTone = scrolled
    ? "text-slate-700 hover:text-slate-950"
    : "text-white/84 hover:text-white";

  return (
    <nav
      className={`fixed top-0 left-0 z-50 w-full transition-all duration-300 ${
        scrolled ? "py-3" : "py-4"
      }`}
    >
      <div className="container">
        <div
          className={`glass-navbar mx-auto grid min-h-[60px] grid-cols-[1fr_auto] items-center gap-3 px-3 py-2 sm:px-4 lg:grid-cols-[1fr_auto_1fr] lg:gap-0 lg:px-0 lg:py-0 ${
            scrolled
              ? "glass-navbar-solid"
              : "border-white/12 bg-white/10 shadow-[0_18px_50px_rgba(15,23,42,0.12)]"
          }`}
        >
          <a href="#" className="flex min-w-0 items-center gap-3.5">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-700 via-blue-600 to-cyan-500 text-base font-bold text-white shadow-[0_16px_34px_rgba(0,180,216,0.24)]">
              V
            </div>

            <div className="flex min-w-0 flex-col justify-center">
              <span
                className={`text-xl font-semibold tracking-[-0.03em] transition-colors duration-300 ${
                  scrolled ? "text-slate-950" : "text-white"
                }`}
              >
                Vital One
              </span>
              <span
                className={`hidden text-xs font-medium sm:block ${
                  scrolled ? "text-slate-500" : "text-white/60"
                }`}
              >
                Nutrición premium
              </span>
            </div>
          </a>

          <div
            className={`hidden h-[32px] items-center gap-10 justify-self-center rounded-full border px-2.5 lg:flex ${
              scrolled
                ? "border-slate-200/80 bg-white/90 shadow-[0_16px_40px_rgba(15,23,42,0.06)]"
                : "border-white/10 bg-white/8 backdrop-blur-md"
            }`}
          >
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className={`rounded-full px-6 py-3 text-[15px] font-medium tracking-[-0.01em] hover:bg-white/10 transition-all duration-300 ${linkTone}`}
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="hidden lg:block justify-self-end">
            <a
              href="https://wa.me/51968255972"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bento-whatsapp min-w-[190px] px-8 py-4 text-[15px] font-semibold shadow-[0_16px_38px_rgba(18,140,126,0.24)]"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              Comprar
            </a>
          </div>

          <button
            type="button"
            aria-label={mobileMenu ? "Cerrar men\u00fa" : "Abrir men\u00fa"}
            aria-expanded={mobileMenu}
            aria-controls="mobile-menu"
            onClick={() => setMobileMenu((prev) => !prev)}
            className={`ml-auto flex h-12 min-w-12 items-center justify-center self-center rounded-full border transition-all duration-300 lg:hidden ${
              scrolled || mobileMenu
                ? "border-slate-200/90 bg-white/92 text-slate-900 shadow-[0_14px_36px_rgba(15,23,42,0.09)]"
                : "border-white/20 bg-white/10 text-white backdrop-blur-md"
            }`}
          >
            <MobileMenuToggle open={mobileMenu} />
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenu && (
          <motion.div
            id="mobile-menu"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden"
          >
            <div className="container pt-3">
              <div className="overflow-hidden rounded-[30px] border border-white/80 bg-white/92 p-3 shadow-[0_24px_60px_rgba(15,23,42,0.14)] backdrop-blur-xl">
                <div className="mb-2 flex items-center justify-between rounded-[24px] bg-slate-50/90 px-4 py-3">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-400">
                      Navegaci&oacute;n
                    </p>
                    <p className="mt-1 text-sm font-medium text-slate-700">
                      Accesos r&aacute;pidos Vital One
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[11px] font-semibold text-emerald-700">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
                    Online
                  </div>
                </div>

                <div className="flex flex-col gap-1">
                  {navItems.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenu(false)}
                      className="rounded-[20px] px-4 py-3.5 text-sm font-medium text-slate-700 transition-all duration-300 hover:bg-slate-50 hover:pl-5 hover:text-slate-950"
                    >
                      {item.label}
                    </a>
                  ))}

                  <a
                    href="https://wa.me/51968255972"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileMenu(false)}
                    className="btn-bento-whatsapp mt-3 w-full"
                  >
                    <WhatsAppIcon className="h-[18px] w-[18px]" />
                    Comprar Ahora
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
