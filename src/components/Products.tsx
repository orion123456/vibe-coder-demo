import { products } from "../data/products";
import ProductCard from "./ProductCard";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Products() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="catalog" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div ref={ref} className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">Выберите свой iPhone</h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Полная линейка iPhone 16 — от компактного SE до флагманского Pro Max.
          Каждый найдёт свой идеальный вариант.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
