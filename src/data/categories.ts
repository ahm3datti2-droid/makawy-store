export type Category = {
  slug: string;
  name: string;
  line: string;
  /** لون التدرّج للبلاطة — CSS فقط، بدون صور منتجات. */
  gradient: string;
  icon: string;
};

/**
 * الأقسام الستة — أسماء عامة للمفروشات، بدون أسعار وبدون صور منتجات مخترعة.
 * السعر عبر واتساب.
 */
export const CATEGORIES: Category[] = [
  {
    slug: "bedding",
    name: "ملايات ومفارش سرير",
    line: "ملايات قطن ومفارش بألوان وخامات تليق بغرفتك",
    gradient: "from-burgundy to-[#A4133C]",
    icon: "bed",
  },
  {
    slug: "blankets",
    name: "بطاطين ولحاف",
    line: "دفا الشتا بأشكال وأوزان مختلفة لكل بيت",
    gradient: "from-brand-orange to-brand-bright",
    icon: "layers",
  },
  {
    slug: "towels",
    name: "فوط وبشاكير",
    line: "فوط ناعمة وبشاكير بألوان مبهجة للبيت كله",
    gradient: "from-brand-gold to-[#E8A020]",
    icon: "towel",
  },
  {
    slug: "mattresses",
    name: "مراتب ومخدات",
    line: "راحة نوم حقيقية — مراتب ومخدات بخامات أصلية",
    gradient: "from-[#7B2D26] to-burgundy-dark",
    icon: "pillow",
  },
  {
    slug: "bridal",
    name: "مفروشات عرايس",
    line: "تجهيز العروسة كامل — أطقم مميزة ليوم مميز",
    gradient: "from-[#B3123A] to-brand-bright",
    icon: "heart",
  },
  {
    slug: "kids",
    name: "مفروشات أطفال",
    line: "ألوان ورسومات يحبها الأطفال لتنومة أحلى",
    gradient: "from-brand-bright to-brand-gold",
    icon: "smile",
  },
];

export const FEATURES = [
  {
    title: "خامات أصلية",
    text: "بنختار الخامة قبل الشكل — قطن وخامات أصلية تعيش معاكي.",
    icon: "badge",
  },
  {
    title: "تشكيلات جديدة باستمرار",
    text: "كل فترة تشكيلات وألوان جديدة — تابعي الصفحة عشان يوصلك الجديد أول بأول.",
    icon: "sparkles",
  },
  {
    title: "السعر بشفافية على واتساب",
    text: "مفيش أسعار مخفية — اسألي على واتساب وهتعرفي السعر والتوفر فوراً.",
    icon: "chat",
  },
  {
    title: "توصيل وحجز أونلاين",
    text: "اطلبي من البيت واحجزي أونلاين، والتوصيل داخل محافظة الإسماعيلية.",
    icon: "truck",
  },
];
