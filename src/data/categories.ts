export type Category = {
  slug: string;
  name: string;
  line: string;
  /** لون التدرّج للبلاطة — CSS فقط، بدون صور منتجات. */
  gradient: string;
  icon: string;
};

/**
 * الأقسام العشرة — بأسماء أحمد بالظبط، بدون أسعار وبدون صور منتجات مخترعة.
 * السعر عبر واتساب لحد ما الأدمن يضيف منتجات بأسعارها من لوحة التحكم.
 * القائمة دي هي الـ fallback الثابت لما Supabase مش مُعد — والأقسام
 * نفسها مزروعة في قاعدة البيانات من supabase/migrations.sql.
 */
export const CATEGORIES: Category[] = [
  {
    slug: "blankets",
    name: "البطاطين",
    line: "بطاطين دافية بأوزان وألوان مختلفة لكل بيت",
    gradient: "from-burgundy to-[#A4133C]",
    icon: "layers",
  },
  {
    slug: "duvet",
    name: "اللحاف",
    line: "لحاف ناعم ومريح لنومة أحلى",
    gradient: "from-brand-orange to-brand-bright",
    icon: "bed",
  },
  {
    slug: "sheets",
    name: "الملايات",
    line: "ملايات قطن ومفارش بألوان وخامات تليق بغرفتك",
    gradient: "from-brand-gold to-[#E8A020]",
    icon: "fold",
  },
  {
    slug: "towels",
    name: "الفوط والوبريات",
    line: "فوط ناعمة وبشاكير ووبريات بألوان مبهجة للبيت كله",
    gradient: "from-[#7B2D26] to-burgundy-dark",
    icon: "towel",
  },
  {
    slug: "coverlets",
    name: "الكوفرتات",
    line: "كوفرتات شيك تكمّل شكل أوضتك",
    gradient: "from-[#B3123A] to-brand-bright",
    icon: "sparkles",
  },
  {
    slug: "heaters",
    name: "الدفايات",
    line: "دفايات شتا تدفيكي وتدفي بيتك",
    gradient: "from-brand-bright to-brand-gold",
    icon: "flame",
  },
  {
    slug: "carpet-alternative",
    name: "بديل السجاد",
    line: "بديل سجاد عملي وأنيق لكل ركن في البيت",
    gradient: "from-burgundy to-[#7B2D26]",
    icon: "grid",
  },
  {
    slug: "velvet-spread",
    name: "مفرش قطيفه",
    line: "مفارش قطيفة فاخرة بملمس ناعم وشكل راقي",
    gradient: "from-[#8E1B2C] to-brand-orange",
    icon: "heart",
  },
  {
    slug: "bridal-spreads",
    name: "مفارش الزينه للعرايس",
    line: "مفارش زينة مميزة لتجهيز العروسة — ليوم مميز",
    gradient: "from-brand-gold to-[#B3123A]",
    icon: "crown",
  },
  {
    slug: "sofa-cover",
    name: "كفر أنتريه",
    line: "كفر أنتريه يحافظ على أنتريهك ويجدّد شكله",
    gradient: "from-[#5C1A1B] to-burgundy",
    icon: "sofa",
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
