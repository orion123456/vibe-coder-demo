import { useScrollReveal } from "../hooks/useScrollReveal";
import { formatPrice } from "../data/products";

const models = [
  {
    name: "iPhone 16 Pro Max",
    display: '6.9"',
    chip: "A18 Pro",
    camera: "48+48+12 Мп",
    battery: "33 ч",
    price: 159990,
  },
  {
    name: "iPhone 16 Pro",
    display: '6.3"',
    chip: "A18 Pro",
    camera: "48+48+12 Мп",
    battery: "27 ч",
    price: 134990,
  },
  {
    name: "iPhone 16 Plus",
    display: '6.7"',
    chip: "A18",
    camera: "48+12 Мп",
    battery: "27 ч",
    price: 112990,
  },
  {
    name: "iPhone 16",
    display: '6.1"',
    chip: "A18",
    camera: "48+12 Мп",
    battery: "22 ч",
    price: 99990,
  },
  {
    name: "iPhone SE",
    display: '6.1"',
    chip: "A18",
    camera: "48 Мп",
    battery: "26 ч",
    price: 59990,
  },
];

const specs = ["display", "chip", "camera", "battery", "price"] as const;
const specLabels: Record<string, string> = {
  display: "Дисплей",
  chip: "Процессор",
  camera: "Камера",
  battery: "Батарея",
  price: "Цена",
};

export default function Comparison() {
  const ref = useScrollReveal<HTMLDivElement>();

  return (
    <section id="compare" className="py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <div ref={ref} className="text-center mb-16">
        <h2 className="text-4xl sm:text-5xl font-bold mb-4">Сравнение моделей</h2>
        <p className="text-lg text-gray-400 max-w-2xl mx-auto">
          Найдите идеальный iPhone, сравнив ключевые характеристики
        </p>
      </div>

      <div className="overflow-x-auto -mx-4 px-4">
        <table className="w-full min-w-[640px] border-collapse">
          <thead>
            <tr>
              <th className="text-left py-4 px-4 text-sm font-medium text-gray-500 w-28" />
              {models.map((m) => (
                <th
                  key={m.name}
                  className="text-center py-4 px-3 text-sm font-semibold text-white"
                >
                  {m.name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {specs.map((spec) => (
              <tr key={spec} className="border-t border-white/5">
                <td className="py-4 px-4 text-sm font-medium text-gray-400">
                  {specLabels[spec]}
                </td>
                {models.map((m) => (
                  <td
                    key={m.name}
                    className="text-center py-4 px-3 text-sm text-gray-200"
                  >
                    {spec === "price"
                      ? formatPrice(m[spec])
                      : m[spec]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
