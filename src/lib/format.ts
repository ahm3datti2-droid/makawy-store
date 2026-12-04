/** تنسيق السعر بالجنيه — دالة نقية، آمنة للمتصفح والسيرفر */
export function formatPrice(price: number | null | undefined): string {
  if (price === null || price === undefined) return "السعر عبر واتساب";
  return `${new Intl.NumberFormat("ar-EG").format(price)} ج.م`;
}
