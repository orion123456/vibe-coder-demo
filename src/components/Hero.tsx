import { ChevronDown } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-blue-950/50 via-black to-black" />

      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/10 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 left-1/3 w-[400px] h-[400px] bg-purple-500/8 rounded-full blur-[100px]" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <p className="hero-anim-1 text-[var(--color-apple-blue)] text-sm sm:text-base font-medium tracking-widest uppercase mb-4">
          Новинка 2025
        </p>

        <h1 className="hero-anim-2 text-5xl sm:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
          iPhone 16 Pro
        </h1>

        <p className="hero-anim-3 text-xl sm:text-2xl text-gray-400 mb-4">
          Титановый. Мощный. Невероятный.
        </p>

        <p className="hero-anim-4 text-3xl sm:text-4xl font-semibold mb-10">
          от{" "}
          <span className="text-[var(--color-apple-blue)]">134 990 ₽</span>
        </p>

        <div className="hero-anim-5 flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="#catalog"
            className="inline-flex items-center px-8 py-3.5 bg-[var(--color-apple-blue)] hover:bg-[var(--color-apple-blue-hover)] text-white font-medium rounded-full transition-all hover:scale-105"
          >
            Смотреть каталог
          </a>
          <a
            href="#compare"
            className="inline-flex items-center px-8 py-3.5 border border-white/30 hover:border-white/60 text-white font-medium rounded-full transition-all hover:scale-105"
          >
            Сравнить модели
          </a>
        </div>
      </div>

      <a
        href="#catalog"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-500 hover:text-white transition-colors animate-bounce"
      >
        <ChevronDown className="w-8 h-8" />
      </a>
    </section>
  );
}
