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
export const LINKTREE_URL = "https://linktr.ee/mekawy.ismailia";
export const MAPS_URL =
  "https://www.google.com/maps/search/?api=1&query=" +
  encodeURIComponent("شارع حسين حجازي الإسماعيلية");
export const SITE_URL = "https://makawy-store.vercel.app";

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

/** رابط واتساب لسؤال عن قسم معيّن — السعر عبر واتساب. */
export function whatsappCategoryUrl(categoryName: string): string {
  const text = `أهلاً مكاوي للمفروشات، عايزة أسأل عن قسم: ${categoryName}\nممكن الأسعار والتشكيلات المتاحة؟`;
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(text)}`;
}

/** رابط واتساب من نموذج الطلب — بدون باك-إند. */
export function whatsappOrderUrl(opts: {
  name: string;
  phone: string;
  category: string;
  message: string;
}): string {
  const lines = [
    "أهلاً مكاوي للمفروشات، عايزة أطلب:",
    `الاسم: ${opts.name}`,
    `رقم الموبايل: ${opts.phone}`,
    `القسم: ${opts.category}`,
  ];
  if (opts.message.trim()) lines.push(`رسالتي: ${opts.message.trim()}`);
  lines.push("ممكن السعر وتأكيد التوفر؟");
  return `https://wa.me/${PHONE_INTL}?text=${encodeURIComponent(
    lines.join("\n")
  )}`;
}
