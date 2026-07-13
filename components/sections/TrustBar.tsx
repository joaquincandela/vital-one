import {
  BadgeCheck,
  Headphones,
  RotateCcw,
  ShieldCheck,
  Truck,
} from "lucide-react";

export default function TrustBar() {
  const items = [
    {
      icon: ShieldCheck,
      text: "Pago Seguro",
    },
    {
      icon: Truck,
      text: "Env\u00edo a Todo el Per\u00fa",
    },
    {
      icon: RotateCcw,
      text: "Garant\u00eda de Satisfacci\u00f3n",
    },
    {
      icon: BadgeCheck,
      text: "Productos Certificados",
    },
    {
      icon: Headphones,
      text: "Atenci\u00f3n Personalizada",
    },
  ];

  return (
    <section className="border-b border-slate-200/70 bg-white">
      <div className="container py-8 sm:py-12">
        <div className="grid gap-4 rounded-[26px] border border-slate-200/70 bg-white/80 p-4 shadow-[0_16px_45px_rgba(15,23,42,0.06)] backdrop-blur-sm sm:grid-cols-2 sm:rounded-[30px] sm:p-6 lg:grid-cols-5">
          {items.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="flex items-center gap-3 rounded-2xl px-1 py-1 text-slate-600 sm:gap-4"
              >
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-cyan-50 to-blue-50 text-cyan-700 shadow-[0_12px_30px_rgba(0,180,216,0.12)]">
                  <Icon size={22} />
                </div>

                <span className="text-sm font-semibold leading-6 text-slate-700">
                  {item.text}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
