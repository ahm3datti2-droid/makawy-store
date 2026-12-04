import { NextRequest } from "next/server";
import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";
import { isNonEmptyString, isValidEnglishSlug } from "@/lib/validate";

export const dynamic = "force-dynamic";

export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });
  const { data, error } = await db.from("categories").select("*").order("sort_order", { ascending: true });
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({ ok: true, categories: data });
}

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
  const b = body as Record<string, unknown>;
  if (!isNonEmptyString(b.name, 60)) {
    return Response.json({ ok: false, error: "اسم القسم مطلوب (حتى 60 حرف)" }, { status: 400 });
  }
  if (!isValidEnglishSlug(b.slug)) {
    return Response.json({ ok: false, error: "الرابط (slug) لازم يكون حروف إنجليزية صغيرة وأرقام وشرطات بس" }, { status: 400 });
  }

  const { data, error } = await db
    .from("categories")
    .insert({
      name: (b.name as string).trim(),
      slug: (b.slug as string).trim(),
      description: typeof b.description === "string" ? b.description.trim().slice(0, 500) : "",
      sort_order: typeof b.sort_order === "number" ? Math.floor(b.sort_order) : 99,
    })
    .select()
    .single();
  if (error) {
    if (error.code === "23505") {
      return Response.json({ ok: false, error: "يوجد قسم بنفس الرابط (slug) بالفعل" }, { status: 400 });
    }
    return Response.json({ ok: false, error: error.message }, { status: 500 });
  }
  return Response.json({ ok: true, category: data }, { status: 201 });
}
