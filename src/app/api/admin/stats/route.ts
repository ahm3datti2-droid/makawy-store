import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

/** إحصائيات لوحة التحكم */
export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });

  const [productsRes, categoriesRes, availableRes, featuredRes] = await Promise.all([
    db.from("products").select("id", { count: "exact", head: true }),
    db.from("categories").select("id", { count: "exact", head: true }),
    db.from("products").select("id", { count: "exact", head: true }).eq("is_available", true),
    db.from("products").select("id", { count: "exact", head: true }).eq("is_featured", true),
  ]);
  if (productsRes.error || categoriesRes.error || availableRes.error || featuredRes.error) {
    return Response.json({ ok: false, error: "تعذّر قراءة الإحصائيات" }, { status: 500 });
  }
  return Response.json({
    ok: true,
    stats: {
      products: productsRes.count ?? 0,
      categories: categoriesRes.count ?? 0,
      available: availableRes.count ?? 0,
      featured: featuredRes.count ?? 0,
    },
  });
}
