import { Star } from "lucide-react";
import { reviews } from "../data/products";
import { useScrollReveal } from "../hooks/useScrollReveal";

export default function Reviews() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="reviews" className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-apple-card)]">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Отзывы покупателей</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Более 10 000 довольных клиентов по всей России
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-white/15 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-5">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[var(--color-apple-blue)] to-blue-700 flex items-center justify-center text-white font-semibold text-lg">
                  {review.avatar}
                </div>
                <div>
                  <p className="font-medium">{review.name}</p>
                  <p className="text-sm text-gray-500">{review.product}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-4">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    className={`w-4 h-4 ${
                      i < review.rating
                        ? "text-yellow-400 fill-yellow-400"
                        : "text-gray-600"
                    }`}
                  />
                ))}
              </div>

              <p className="text-sm text-gray-300 leading-relaxed">
                "{review.text}"
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
