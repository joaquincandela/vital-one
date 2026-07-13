import ProductCard from "@/components/ui/ProductCard";
import { products } from "@/data/products";

export default function Products() {
  return (
    <section id="productos" className="section-shell bg-slate-50">
      <div className="container">
        <div className="section-header">
          <span className="section-pill mb-4">Nuestra Línea</span>

          <h2 className="title-balance">
            Productos que Transforman tu Salud
          </h2>

          <p className="mt-5 text-base leading-7 text-slate-600 sm:mt-6 sm:text-lg sm:leading-8">
            Fórmulas científicamente desarrolladas con ingredientes premium para
            potenciar tu bienestar diario.
          </p>
        </div>

        <div className="grid gap-6 sm:gap-8 lg:grid-cols-2 lg:gap-10">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
