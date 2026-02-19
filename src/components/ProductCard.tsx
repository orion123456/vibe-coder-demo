import type { Product } from "../data/products";
import { formatPrice } from "../data/products";

interface Props {
  product: Product;
}

export default function ProductCard({ product }: Props) {
  return (
    <div className="group relative rounded-3xl overflow-hidden bg-[var(--color-apple-card)] border border-white/5 hover:border-white/15 transition-all duration-500 hover:-translate-y-1">
      <div
        className={`relative h-64 sm:h-72 bg-gradient-to-br ${product.gradient} flex items-center justify-center overflow-hidden`}
      >
        <div className="w-32 h-56 sm:w-36 sm:h-64 rounded-[2.5rem] border-2 border-white/20 bg-black/40 backdrop-blur-sm flex items-center justify-center transition-transform duration-500 group-hover:scale-105">
          <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-white/10 to-white/5 flex items-center justify-center">
            <span className="text-3xl font-bold text-white/60">
              {product.name.includes("Pro") ? "Pro" : product.name.includes("SE") ? "SE" : "16"}
            </span>
          </div>
        </div>

        {product.isNew && (
          <span className="absolute top-4 right-4 px-3 py-1 bg-[var(--color-apple-blue)] text-white text-xs font-medium rounded-full">
            Новинка
          </span>
        )}
      </div>

      <div className="p-6">
        <h3 className="text-xl font-semibold mb-1">{product.name}</h3>
        <p className="text-sm text-gray-400 mb-4">{product.subtitle}</p>

        <div className="space-y-2 text-sm text-gray-400 mb-6">
          <div className="flex justify-between">
            <span>Дисплей</span>
            <span className="text-gray-200">{product.display}</span>
          </div>
          <div className="flex justify-between">
            <span>Чип</span>
            <span className="text-gray-200">{product.chip}</span>
          </div>
          <div className="flex justify-between">
            <span>Батарея</span>
            <span className="text-gray-200">{product.battery}</span>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
          </div>
          <button className="px-5 py-2.5 bg-[var(--color-apple-blue)] hover:bg-[var(--color-apple-blue-hover)] text-white text-sm font-medium rounded-full transition-all hover:scale-105">
            Подробнее
          </button>
        </div>
      </div>
    </div>
  );
}
