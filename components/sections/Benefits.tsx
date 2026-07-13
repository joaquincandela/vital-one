import BenefitCard from "@/components/ui/BenefitCard";
import { benefits } from "@/data/benefits";

export default function Benefits() {
  return (
    <section id="beneficios" className="section-shell bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-pill mb-4">Por Qué Elegirnos</span>

          <h2 className="title-balance">Beneficios que Marcan la Diferencia</h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            Cada producto Vital One está diseñado pensando en tu bienestar
            integral.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 md:grid-cols-2 lg:grid-cols-4">
          {benefits.map((benefit) => (
            <BenefitCard
              key={benefit.title}
              title={benefit.title}
              description={benefit.description}
              icon={benefit.icon}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
