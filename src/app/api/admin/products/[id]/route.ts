import { NextRequest } from "next/server";
import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";
import { validateProductInput } from "@/lib/validate";

export const dynamic = "force-dynamic";

/** تعديل منتج */
export async function PUT(req: NextRequest, { params }: { params: { id: string } }) {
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

  const { data: cat } = await db.from("categories").select("id").eq("id", valid.data.category_id).maybeSingle();
  if (!cat) return Response.json({ ok: false, error: "القسم المختار غير موجود" }, { status: 400 });

  const { data, error } = await db
    .from("products")
    .update(valid.data)
    .eq("id", params.id)
    .select()
    .single();
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  if (!data) return Response.json({ ok: false, error: "المنتج غير موجود" }, { status: 404 });
  return Response.json({ ok: true, product: data });
}

/** حذف منتج */
export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });

  const { error } = await db.from("products").delete().eq("id", params.id);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
