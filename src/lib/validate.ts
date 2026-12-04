/**
 * تحقق من المدخلات على السيرفر — كل API route محمي بيستخدم الدوال دي.
 * مفيش أي تحقق في المتصفح يعتمد عليه لوحده.
 */

export function isNonEmptyString(v: unknown, max = 500): v is string {
  return typeof v === "string" && v.trim().length > 0 && v.trim().length <= max;
}

/** سعر: "" أو null أو undefined → null (السعر على واتساب). غير كده لازم رقم ≥ 0 */
export function parsePrice(v: unknown): { ok: true; value: number | null } | { ok: false; error: string } {
  if (v === null || v === undefined || v === "") return { ok: true, value: null };
  const n = typeof v === "number" ? v : Number(v);
  if (!Number.isFinite(n) || n < 0) return { ok: false, error: "السعر لازم يكون رقم أكبر من أو يساوي صفر" };
  return { ok: true, value: Math.round(n * 100) / 100 };
}

export function parseOptionalString(v: unknown, max = 500): string | null {
  if (v === null || v === undefined || v === "") return null;
  return typeof v === "string" ? v.trim().slice(0, max) : null;
}

export function parseStringArray(v: unknown, maxItems = 20, maxLen = 500): string[] | null {
  if (!Array.isArray(v)) return null;
  if (v.length > maxItems) return null;
  const out: string[] = [];
  for (const item of v) {
    if (typeof item !== "string") return null;
    const t = item.trim();
    if (t.length === 0 || t.length > maxLen) return null;
    out.push(t);
  }
  return out;
}

/** slug آمن للروابط: حروف وأرقام وشرطات فقط (عربي مسموح) */
export function slugify(input: string): string {
  return input
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^\u0600-\u06ffa-z0-9_-]/g, "")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 60);
}

/** slug إنجليزي بس — لأقسام الموقع (مثال: blankets) */
export function isValidEnglishSlug(v: unknown): v is string {
  return typeof v === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(v.trim());
}

export interface ProductInput {
  name: string;
  category_id: string;
  description: string;
  price: number | null;
  old_price: number | null;
  images: string[];
  is_available: boolean;
  is_featured: boolean;
  sort_order: number;
}

/** تحقق كامل من بيانات منتج — يرجع {ok:true,data} أو {ok:false,error} */
export function validateProductInput(
  body: unknown
): { ok: true; data: ProductInput } | { ok: false; error: string } {
  if (typeof body !== "object" || body === null) {
    return { ok: false, error: "بيانات غير صالحة" };
  }
  const b = body as Record<string, unknown>;

  if (!isNonEmptyString(b.name, 120)) return { ok: false, error: "اسم المنتج مطلوب (حتى 120 حرف)" };
  if (!isNonEmptyString(b.category_id, 80)) return { ok: false, error: "القسم مطلوب" };
  const images = b.images === undefined ? [] : parseStringArray(b.images, 10, 500);
  if (images === null) return { ok: false, error: "الصور لازم تكون قائمة روابط (حتى 10 صور)" };
  for (const u of images) {
    if (!/^https?:\/\//.test(u)) return { ok: false, error: "رابط صورة غير صالح" };
  }
  const price = parsePrice(b.price);
  if (!price.ok) return { ok: false, error: price.error };
  const oldPrice = parsePrice(b.old_price);
  if (!oldPrice.ok) return { ok: false, error: oldPrice.error };
  if (price.value !== null && oldPrice.value !== null && oldPrice.value <= price.value) {
    return { ok: false, error: "السعر القديم لازم يكون أكبر من السعر الحالي" };
  }
  if (b.description !== undefined && typeof b.description !== "string") {
    return { ok: false, error: "الوصف غير صالح" };
  }
  if (typeof b.description === "string" && b.description.length > 2000) {
    return { ok: false, error: "الوصف طويل جداً (حتى 2000 حرف)" };
  }
  const sortOrder =
    typeof b.sort_order === "number" && Number.isFinite(b.sort_order)
      ? Math.floor(b.sort_order)
      : 99;

  return {
    ok: true,
    data: {
      name: (b.name as string).trim(),
      category_id: (b.category_id as string).trim(),
      description: typeof b.description === "string" ? b.description.trim() : "",
      price: price.value,
      old_price: oldPrice.value,
      images,
      is_available: b.is_available !== false,
      is_featured: b.is_featured === true,
      sort_order: sortOrder,
    },
  };
}
