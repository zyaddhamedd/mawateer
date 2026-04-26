export interface Product {
  id: string;
  name: string;
  price: string;
  image: string;
  categorySlug: string;
}

export interface Category {
  title: string;
  subtitle: string;
  slug: string;
  image: string;
  hoverImage: string;
  description: string;
}

export const categories: Category[] = [
  {
    title: "مواتير المياه",
    subtitle: "حلول صناعية متكاملة",
    slug: "water-pumps",
    image: "/assets/catg1.png",
    hoverImage: "/assets/hoveer2.png",
    description: "مواتير مياه قوية وفعالة لجميع الاستخدامات المنزلية والصناعية",
  },
  {
    title: "أنظمة الفلترة",
    subtitle: "نقاء يدوم طويلاً",
    slug: "filters",
    image: "/assets/catg1.png",
    hoverImage: "/assets/hoveer2.png",
    description: "أنظمة تنقية مياه متطورة لضمان مياه شرب نقية وصحية",
  },
  {
    title: "قطع الغيار",
    subtitle: "جودة أصلية مضمونة",
    slug: "spare-parts",
    image: "/assets/catg1.png",
    hoverImage: "/assets/hoveer2.png",
    description: "جميع قطع الغيار الأصلية متوفرة لضمان أطول عمر افتراضي",
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "موتور مياه الاتحاد الترا - 1 حصان",
    price: "4,500 ج.م",
    image: "/assets/premium_pump.png",
    categorySlug: "water-pumps",
  },
  {
    id: "2",
    name: "موتور مياه الاتحاد برو - 2 حصان",
    price: "7,200 ج.م",
    image: "/assets/premium_pump.png",
    categorySlug: "water-pumps",
  },
  {
    id: "3",
    name: "فلتر مياه نانو برو - 7 مراحل",
    price: "3,800 ج.م",
    image: "/assets/catg1.png",
    categorySlug: "filters",
  },
  {
    id: "4",
    name: "شمعة كربون الترا ماكس",
    price: "250 ج.م",
    image: "/assets/catg1.png",
    categorySlug: "filters",
  },
  {
    id: "5",
    name: "مروحة تبريد توربو",
    price: "450 ج.م",
    image: "/assets/catg1.png",
    categorySlug: "spare-parts",
  },
  {
    id: "6",
    name: "أويل سيل سيراميك تيتانيوم",
    price: "150 ج.م",
    image: "/assets/catg1.png",
    categorySlug: "spare-parts",
  },
];
