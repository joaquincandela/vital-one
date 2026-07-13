import BenefitCard from "@/components/ui/BenefitCard";
import { benefits } from "@/data/benefits";

export default function Benefits() {
  return (
    <section id="beneficios" className="section-shell bg-white">
      <div className="container">
        <div className="section-header">
          <span className="section-pill mb-4">Por Qu&eacute; Elegirnos</span>

          <h2 className="title-balance">Beneficios que Marcan la Diferencia</h2>

          <p className="mt-6 text-lg leading-8 text-slate-600">
            Cada producto Vital One est&aacute; dise&ntilde;ado pensando en tu bienestar
            integral.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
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
