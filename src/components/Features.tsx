import { Shield, Truck, RefreshCw, CreditCard } from "lucide-react";
import { useScrollReveal } from "../hooks/useScrollReveal";

const features = [
  {
    icon: Shield,
    title: "Официальная гарантия",
    description: "12 месяцев гарантии от Apple. Только оригинальная продукция с полной сертификацией.",
  },
  {
    icon: Truck,
    title: "Бесплатная доставка",
    description: "Доставим бесплатно по всей России за 1–3 дня. Курьером до двери или в пункт выдачи.",
  },
  {
    icon: RefreshCw,
    title: "Trade-in",
    description: "Сдайте старый iPhone и получите скидку до 50 000 ₽ на новый. Оценка за 5 минут.",
  },
  {
    icon: CreditCard,
    title: "Рассрочка 0%",
    description: "Рассрочка без процентов и переплат до 24 месяцев от наших банков-партнёров.",
  },
];

export default function Features() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8 bg-[var(--color-apple-card)]">
      <div className="max-w-7xl mx-auto">
        <div ref={ref} className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold mb-4">Почему покупают у нас</h2>
          <p className="text-lg text-gray-400 max-w-2xl mx-auto">
            Мы — официальный реселлер Apple с лучшими условиями покупки
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="text-center p-8 rounded-3xl bg-white/[0.03] border border-white/5 hover:border-white/15 transition-all duration-300 hover:-translate-y-1"
            >
              <div className="w-14 h-14 mx-auto mb-6 rounded-2xl bg-[var(--color-apple-blue)]/15 flex items-center justify-center">
                <feature.icon className="w-7 h-7 text-[var(--color-apple-blue)]" />
              </div>
              <h3 className="text-lg font-semibold mb-3">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
