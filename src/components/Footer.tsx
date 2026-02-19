import { Smartphone, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contacts" className="py-16 px-4 sm:px-6 lg:px-8 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          <div>
            <a href="#" className="flex items-center gap-2 text-white font-bold text-lg mb-4">
              <Smartphone className="w-6 h-6 text-[var(--color-apple-blue)]" />
              <span>iPhone Store</span>
            </a>
            <p className="text-sm text-gray-400 leading-relaxed">
              Официальный реселлер Apple в России. Работаем с 2015 года.
              Только оригинальная продукция с гарантией.
            </p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Контакты</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <a href="tel:+78001234567" className="flex items-center gap-3 hover:text-white transition-colors">
                <Phone className="w-4 h-4 text-[var(--color-apple-blue)]" />
                8 (800) 123-45-67
              </a>
              <a href="mailto:info@iphone-store.ru" className="flex items-center gap-3 hover:text-white transition-colors">
                <Mail className="w-4 h-4 text-[var(--color-apple-blue)]" />
                info@iphone-store.ru
              </a>
              <div className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-[var(--color-apple-blue)]" />
                Москва, ул. Тверская, 1
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Навигация</h3>
            <div className="space-y-3 text-sm text-gray-400">
              <a href="#catalog" className="block hover:text-white transition-colors">Каталог</a>
              <a href="#features" className="block hover:text-white transition-colors">Преимущества</a>
              <a href="#compare" className="block hover:text-white transition-colors">Сравнение</a>
              <a href="#reviews" className="block hover:text-white transition-colors">Отзывы</a>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} iPhone Store. Все права защищены. Apple и iPhone являются
          товарными знаками Apple Inc.
        </div>
      </div>
    </footer>
  );
}
