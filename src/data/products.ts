export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: number;
  oldPrice?: number;
  display: string;
  chip: string;
  camera: string;
  battery: string;
  colors: string[];
  gradient: string;
  isNew?: boolean;
}

export const products: Product[] = [
  {
    id: "iphone-16-pro-max",
    name: "iPhone 16 Pro Max",
    subtitle: "Титановый. Мощный. Огромный.",
    price: 159990,
    display: '6.9" Super Retina XDR',
    chip: "A18 Pro",
    camera: "48 Мп основная + 48 Мп сверхширокая + 12 Мп телефото 5x",
    battery: "До 33 часов видео",
    colors: ["Титан натуральный", "Титан чёрный", "Титан белый", "Титан песочный"],
    gradient: "from-amber-900/40 via-zinc-900 to-zinc-950",
    isNew: true,
  },
  {
    id: "iphone-16-pro",
    name: "iPhone 16 Pro",
    subtitle: "Титановый. Мощный. Pro.",
    price: 134990,
    display: '6.3" Super Retina XDR',
    chip: "A18 Pro",
    camera: "48 Мп основная + 48 Мп сверхширокая + 12 Мп телефото 5x",
    battery: "До 27 часов видео",
    colors: ["Титан натуральный", "Титан чёрный", "Титан белый", "Титан песочный"],
    gradient: "from-slate-700/40 via-zinc-900 to-zinc-950",
    isNew: true,
  },
  {
    id: "iphone-16",
    name: "iPhone 16",
    subtitle: "Легендарный. Яркий. Быстрый.",
    price: 99990,
    display: '6.1" Super Retina XDR',
    chip: "A18",
    camera: "48 Мп основная + 12 Мп сверхширокая",
    battery: "До 22 часов видео",
    colors: ["Ультрамарин", "Бирюзовый", "Розовый", "Белый", "Чёрный"],
    gradient: "from-blue-800/40 via-zinc-900 to-zinc-950",
    isNew: true,
  },
  {
    id: "iphone-16-plus",
    name: "iPhone 16 Plus",
    subtitle: "Больше экран. Больше батарея.",
    price: 112990,
    display: '6.7" Super Retina XDR',
    chip: "A18",
    camera: "48 Мп основная + 12 Мп сверхширокая",
    battery: "До 27 часов видео",
    colors: ["Ультрамарин", "Бирюзовый", "Розовый", "Белый", "Чёрный"],
    gradient: "from-indigo-800/40 via-zinc-900 to-zinc-950",
  },
  {
    id: "iphone-se",
    name: "iPhone SE (4-го поколения)",
    subtitle: "Доступный. Современный. Быстрый.",
    price: 59990,
    display: '6.1" OLED',
    chip: "A18",
    camera: "48 Мп основная",
    battery: "До 26 часов видео",
    colors: ["Чёрный", "Белый", "Красный"],
    gradient: "from-red-900/30 via-zinc-900 to-zinc-950",
  },
];

export interface Review {
  id: number;
  name: string;
  avatar: string;
  rating: number;
  text: string;
  product: string;
}

export const reviews: Review[] = [
  {
    id: 1,
    name: "Александр М.",
    avatar: "А",
    rating: 5,
    text: "Перешёл с iPhone 14 Pro на 16 Pro Max — разница колоссальная. Камера снимает потрясающе, особенно в условиях слабого освещения. Батарея держит полтора дня.",
    product: "iPhone 16 Pro Max",
  },
  {
    id: 2,
    name: "Екатерина В.",
    avatar: "Е",
    rating: 5,
    text: "Взяла iPhone 16 в цвете ультрамарин — невероятно красивый! Работает молниеносно, камера фантастическая для повседневных фото. Очень довольна покупкой.",
    product: "iPhone 16",
  },
  {
    id: 3,
    name: "Дмитрий К.",
    avatar: "Д",
    rating: 4,
    text: "iPhone SE — отличный выбор за свои деньги. Чип A18 делает его быстрее многих конкурентов в 2 раза дороже. Рекомендую тем, кто не гонится за максимумом.",
    product: "iPhone SE",
  },
];

export function formatPrice(price: number): string {
  return price.toLocaleString("ru-RU") + " ₽";
}
