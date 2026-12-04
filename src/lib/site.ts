// مكاوي للمفروشات الاسماعيلية — بيانات حقيقية فقط، من صفحة الفيسبوك.
// لا أسعار منشورة: السعر يُسأل عنه على واتساب.

export const STORE_NAME = "مكاوي للمفروشات الاسماعيلية";
export const SLOGAN = "مكاوي للمفروشات اللي مدلع كل البنات";
export const PHONE_DISPLAY = "+20 12 81644468";
export const PHONE_LOCAL = "01281644468";
export const PHONE_INTL = "201281644468";
export const ADDRESS =
  "شارع حسين حجازي أمام البنك العقاري خلف معرض القاضي للسيارات، الإسماعيلية";
export const HOURS = "مفتوح دائماً";
export const SERVICE_AREA = "بتخدم محافظة الإسماعيلية";
export const FACEBOOK_URL = "https://www.facebook.com/100070195543577";
export const FACEBOOK_PAGE_ID = "100070195543577";
export const INSTAGRAM_URL = "https://www.instagram.com/Mekawy.ismailia";
export const INSTAGRAM_HANDLE = "@Mekawy.ismailia";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("شارع حسين حجازي الإسماعيلية");
export const SITE_URL = "https://www.mekkawy-ismalia.store";

export interface PaymentMethods {
  instapay: string;
  vodafoneCash: string;
}

/**
 * طرق الدفع — القيم دي بالظبط كما حددها أحمد، من غير أي تعديل.
 * قابلة للتعديل من لوحة التحكم (/admin ← إعدادات الدفع) وتُحفظ في
 * جدول site_settings — والقيم دي هي الـ fallback لما الإعدادات
 * لسه مش موجودة في قاعدة البيانات.
 */
export const PAYMENT_METHODS: PaymentMethods = {
  instapay: "abdulrahmanmickawy",
  vodafoneCash: "01015138755",
};

/** رابط الاتصال برقم فودافون كاش (01015138755 → +201015138755) */
export const VODAFONE_CASH_TEL = "tel:+201015138755";

export const STATS = {
  followers: "190 ألف",
  followersLabel: "متابع على فيسبوك",
  views: "4.4 مليون",
  viewsLabel: "مشاهدة آخر 28 يوم",
  engagement: "196 ألف",
  engagementLabel: "تفاعل آخر 28 يوم",
};

/** رابط واتساب عام برسالة جاهزة. */
export function whatsappGeneralUrl(message?: string): string {
  const text =
    message ?? "أهلاً مكاوي للمفروشات، عايزة أسأل عن التشكيلات المتاحة.";
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(text)}`;
}

/** رابط واتساب لطلب منتج معيّن — الرسالة فيها اسم المنتج وسعره لو موجود. */
export function whatsappProductUrl(productName: string, price: number | null): string {
  const lines = [
    "أهلاً مكاوي للمفروشات،",
    `عايزة أطلب: ${productName}`,
  ];
  if (price !== null && price !== undefined) {
    lines.push(`السعر: ${new Intl.NumberFormat("ar-EG").format(price)} ج.م`);
  }
  lines.push("ممكن تأكيد التوفر والتوصيل؟");
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}

/** رابط واتساب لسؤال عن قسم معيّن — السعر عبر واتساب. */
export function whatsappCategoryUrl(categoryName: string): string {
  const text = `أهلاً مكاوي للمفروشات، عايزة أسأل عن قسم: ${categoryName}\nممكن الأسعار والتشكيلات المتاحة؟`;
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(text)}`;
}

/** رابط واتساب من نموذج الطلب — بدون باك-إند. */
export function whatsappOrderUrl(opts: {
  name: string;
  phone: string;
  address: string;
  category: string;
  product?: string;
  message: string;
  payment?: string;
  receipt?: string;
  productPhoto?: string;
}): string {
  const lines = [
    "أهلاً مكاوي للمفروشات، عايزة أطلب:",
    `الاسم: ${opts.name}`,
    `رقم الموبايل: ${opts.phone}`,
    `العنوان: ${opts.address.trim()}`,
    `القسم: ${opts.category}`,
  ];
  if (opts.product?.trim()) lines.push(`المنتج: ${opts.product.trim()}`);
  if (opts.productPhoto) lines.push(`صورة المنتج: ${opts.productPhoto}`);
  if (opts.payment) lines.push(`طريقة الدفع: ${opts.payment}`);
  if (opts.receipt) lines.push(`إيصال التحويل: ${opts.receipt}`);
  if (opts.message.trim()) lines.push(`رسالتي: ${opts.message.trim()}`);
  lines.push("ممكن السعر وتأكيد التوفر؟");
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
