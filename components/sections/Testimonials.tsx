import TestimonialCard from "@/components/ui/TestimonialCard";
import { testimonials } from "@/data/testimonials";

export default function Testimonials() {
  return (
    <section id="testimonios" className="section-shell bg-white mt-8">
      <div className="container">
        <div className="section-header">
          <span className="section-pill mb-4">Testimonios</span>

          <h2 className="title-balance">Lo Que Dicen Nuestros Clientes</h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            Miles de peruanos ya confían en Vital One para mejorar su
            bienestar.
          </p>
        </div>

        <div className="grid gap-5 sm:gap-6 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <TestimonialCard key={testimonial.name} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
}
