import { NextRequest } from "next/server";
import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";
import { isNonEmptyString } from "@/lib/validate";

export const dynamic = "force-dynamic";

/** تعديل قسم (الاسم والوصف والترتيب — الـ slug ثابت لأنه في الروابط) */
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
  const b = body as Record<string, unknown>;
  if (!isNonEmptyString(b.name, 60)) {
    return Response.json({ ok: false, error: "اسم القسم مطلوب (حتى 60 حرف)" }, { status: 400 });
  }
  const { data, error } = await db
    .from("categories")
    .update({
      name: (b.name as string).trim(),
      description: typeof b.description === "string" ? b.description.trim().slice(0, 500) : "",
      sort_order: typeof b.sort_order === "number" ? Math.floor(b.sort_order) : 99,
    })
    .eq("id", params.id)
    .select()
    .single();
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  if (!data) return Response.json({ ok: false, error: "القسم غير موجود" }, { status: 404 });
  return Response.json({ ok: true, category: data });
}

/** حذف قسم — ممنوع لو فيه منتجات مربوطة به */
export async function DELETE(_req: NextRequest, { params }: { params: { id: string } }) {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });

  const { count } = await db
    .from("products")
    .select("id", { count: "exact", head: true })
    .eq("category_id", params.id);
  if ((count ?? 0) > 0) {
    return Response.json(
      { ok: false, error: `القسم فيه ${count} منتج — انقل المنتجات لقسم تاني أو احذفها الأول` },
      { status: 400 }
    );
  }
  const { error } = await db.from("categories").delete().eq("id", params.id);
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true });
}
