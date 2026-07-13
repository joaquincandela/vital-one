import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

export default function Footer() {
  return (
    <footer className="bg-slate-950 pb-16 pt-20 text-white sm:pb-16 sm:pt-28">
      <div className="container">
        <div className="grid gap-10 sm:gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <h3 className="text-2xl font-bold tracking-[-0.04em] text-white">
              Vital One
            </h3>

            <p className="mt-4 max-w-sm leading-7 text-slate-400">
              Nutrición premium diseñada para ayudarte a alcanzar tu mejor
              versión mediante suplementos de alta calidad y atención
              personalizada.
            </p>

            <a
              href="https://wa.me/51968255972"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-bento-whatsapp mt-6 w-full px-5 py-3 text-sm sm:w-auto"
            >
              <WhatsAppIcon className="h-[18px] w-[18px]" />
              WhatsApp
            </a>
          </div>

          <div>
            <h4 className="text-lg font-semibold tracking-[-0.03em] text-white">
              Productos
            </h4>

            <ul className="mt-5 space-y-3 text-slate-400">
              <li>Colágeno Hidrolizado</li>
              <li>Camu Camu + Magnesio</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold tracking-[-0.03em] text-white">
              Empresa
            </h4>

            <ul className="mt-5 space-y-3 text-slate-400">
              <li>Sobre Nosotros</li>
              <li>Nuestra Misión</li>
              <li>Testimonios</li>
              <li>Preguntas Frecuentes</li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold tracking-[-0.03em] text-white">
              Contacto
            </h4>

            <ul className="mt-5 space-y-3 text-slate-400">
              <li>+51 968 255 972</li>
              <li>hola@vitalone.pe</li>
              <li>Lima, Perú</li>
              <li>Lun - Sab: 9am - 7pm</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-8 text-center text-sm text-slate-500 sm:mt-14">
          &copy; 2026 Vital One. Todos los derechos reservados.
        </div>
      </div>
    </footer>
  );
}
