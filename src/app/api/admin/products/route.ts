import { NextRequest } from "next/server";
import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";
import { validateProductInput } from "@/lib/validate";

export const dynamic = "force-dynamic";

/** قائمة المنتجات (للأدمن) */
export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });
  const { data, error } = await db
    .from("products")
    .select("*, categories(id, name, slug)")
    .order("created_at", { ascending: false });
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, products: data });
}

/** إضافة منتج جديد */
export async function POST(req: NextRequest) {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return Response.json({ ok: false, error: "بيانات غير صالحة" }, { status: 400 });
  }
  const valid = validateProductInput(body);
  if (!valid.ok) return Response.json({ ok: false, error: valid.error }, { status: 400 });

  // القسم لازم يكون موجود فعلاً
  const { data: cat } = await db.from("categories").select("id").eq("id", valid.data.category_id).maybeSingle();
  if (!cat) return Response.json({ ok: false, error: "القسم المختار غير موجود" }, { status: 400 });

  const { data, error } = await db
    .from("products")
    .insert(valid.data)
    .select()
    .single();
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, product: data }, { status: 201 });
}
