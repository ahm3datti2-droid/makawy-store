/**
 * طبقة بيانات المتجر — السيرفر فقط.
 * بتقرأ من Supabase لو متغيرات البيئة موجودة،
 * ولو مش موجودة بترجع للأقسام الثابتة في src/data/categories.ts
 * مع صفر منتجات — فالموقع عمره ما يقع.
 *
 * كل الصفحات العامة بتستخدم الدوال دي مع no-store،
 * فأي تعديل من لوحة التحكم بيظهر فوراً على الموقع.
 */
import { unstable_noStore as noStore } from "next/cache";
import { getServerSupabase } from "./supabase-server";
import { CATEGORIES as FALLBACK_CATEGORIES } from "@/data/categories";
import { PAYMENT_METHODS, type PaymentMethods } from "./site";

export interface DbCategory {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  image_url: string | null;
  sort_order: number;
  created_at?: string;
}

export interface DbProduct {
  id: string;
  category_id: string;
  name: string;
  description: string | null;
  price: number | null;
  old_price: number | null;
  images: string[];
  is_available: boolean;
  is_featured: boolean;
  sort_order: number;
  created_at?: string;
  updated_at?: string;
}

export interface PublicCategory {
  id: string;
  slug: string;
  name: string;
  line: string;
  gradient: string;
  icon: string;
  /** صورة حقيقية للقسم من عمود image_url في قاعدة البيانات — null = مفيش صورة بعد */
  imageUrl: string | null;
}

export interface PublicProduct {
  id: string;
  categoryId: string;
  categorySlug: string;
  name: string;
  description: string;
  price: number | null;
  oldPrice: number | null;
  images: string[];
  isAvailable: boolean;
  isFeatured: boolean;
  sortOrder: number;
}

function toPublicCategory(row: DbCategory): PublicCategory {
  const fallback = FALLBACK_CATEGORIES.find((c) => c.slug === row.slug);
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    line: row.description?.trim() || fallback?.line || "",
    gradient: fallback?.gradient || "from-burgundy to-[#A4133C]",
    icon: fallback?.icon || "layers",
    imageUrl: row.image_url?.trim() || null,
  };
}

function toPublicProduct(row: DbProduct, slugById: Map<string, string>): PublicProduct {
  return {
    id: row.id,
    categoryId: row.category_id,
    categorySlug: slugById.get(row.category_id) ?? "",
    name: row.name,
    description: row.description ?? "",
    price: row.price,
    oldPrice: row.old_price,
    images: row.images ?? [],
    isAvailable: row.is_available,
    isFeatured: row.is_featured,
    sortOrder: row.sort_order,
  };
}

export interface StoreData {
  categories: PublicCategory[];
  products: PublicProduct[];
  paymentMethods: PaymentMethods;
  fromDb: boolean;
}

/** طرق الدفع من جدول site_settings — مع fallback للقيم الثابتة */
function parsePaymentMethods(value: unknown): PaymentMethods {
  const v = (value ?? {}) as Record<string, unknown>;
  return {
    instapay:
      typeof v.instapay === "string" && v.instapay.trim()
        ? v.instapay.trim()
        : PAYMENT_METHODS.instapay,
    vodafoneCash:
      typeof v.vodafone_cash === "string" && v.vodafone_cash.trim()
        ? v.vodafone_cash.trim()
        : PAYMENT_METHODS.vodafoneCash,
  };
}

async function fetchFromDb(): Promise<StoreData | null> {
  const supabase = getServerSupabase();
  if (!supabase) return null;
  const [catsRes, prodsRes, settingsRes] = await Promise.all([
    supabase.from("categories").select("*").order("sort_order", { ascending: true }),
    supabase
      .from("products")
      .select("*")
      .eq("is_available", true)
      .order("sort_order", { ascending: true })
      .order("created_at", { ascending: false }),
    supabase
      .from("site_settings")
      .select("value")
      .eq("key", "payment_methods")
      .maybeSingle(),
  ]);
  if (catsRes.error || prodsRes.error) return null;
  const categories = (catsRes.data as DbCategory[]).map(toPublicCategory);
  const slugById = new Map(categories.map((c) => [c.id, c.slug]));
  return {
    categories,
    products: (prodsRes.data as DbProduct[]).map((p) => toPublicProduct(p, slugById)),
    paymentMethods: parsePaymentMethods(
      (settingsRes.data as { value?: unknown } | null)?.value
    ),
    fromDb: true,
  };
}

function fallbackData(): StoreData {
  return {
    categories: FALLBACK_CATEGORIES.map((c) => ({
      id: c.slug,
      slug: c.slug,
      name: c.name,
      line: c.line,
      gradient: c.gradient,
      icon: c.icon,
      imageUrl: null,
    })),
    products: [],
    paymentMethods: PAYMENT_METHODS,
    fromDb: false,
  };
}

/** كل بيانات المتجر — من قاعدة البيانات أو من البيانات الثابتة */
export async function getStoreData(): Promise<StoreData> {
  noStore();
  const db = await fetchFromDb().catch(() => null);
  return db ?? fallbackData();
}

export async function getPaymentMethods(): Promise<PaymentMethods> {
  return (await getStoreData()).paymentMethods;
}

export async function getStoreCategories(): Promise<PublicCategory[]> {
  return (await getStoreData()).categories;
}

export async function getStoreCategory(slug: string): Promise<PublicCategory | null> {
  const { categories } = await getStoreData();
  return categories.find((c) => c.slug === slug) ?? null;
}

export async function getStoreProducts(): Promise<PublicProduct[]> {
  return (await getStoreData()).products;
}

export async function getStoreProduct(id: string): Promise<PublicProduct | null> {
  const { products } = await getStoreData();
  return products.find((p) => p.id === id) ?? null;
}

export async function getStoreProductsInCategory(slug: string): Promise<PublicProduct[]> {
  const { products } = await getStoreData();
  return products.filter((p) => p.categorySlug === slug);
}

export async function getRelatedProducts(
  product: PublicProduct,
  count = 4
): Promise<PublicProduct[]> {
  const { products } = await getStoreData();
  const same = products.filter(
    (p) => p.id !== product.id && p.categorySlug === product.categorySlug
  );
  const others = products.filter(
    (p) => p.id !== product.id && p.categorySlug !== product.categorySlug
  );
  return [...same, ...others].slice(0, count);
}
