import { NextRequest } from "next/server";
import { getAdminSupabase } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

const MAX_BYTES = 5 * 1024 * 1024; // 5MB
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp", "image/gif"];

/**
 * رفع صورة من عميل (عام، بلا تسجيل دخول): إيصال تحويل أو صورة منتج.
 * بيرفع في bucket product-images تحت مجلد receipts/ أو product-photos/
 * باسم عشوائي وبيرجع الرابط العام — العميل بيبعته للمحل في رسالة واتساب.
 * حماية: صور بس، أقل من 5 ميجا، اسم ملف عشوائي.
 */
export async function POST(req: NextRequest) {
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });

  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return Response.json({ ok: false, error: "بيانات غير صالحة" }, { status: 400 });
  }
  const file = form.get("file");
  if (!(file instanceof File)) {
    return Response.json({ ok: false, error: "اختار صورة أولاً" }, { status: 400 });
  }
  if (!ALLOWED_TYPES.includes(file.type)) {
    return Response.json({ ok: false, error: "الصورة لازم تكون JPG أو PNG أو WebP" }, { status: 400 });
  }
  if (file.size > MAX_BYTES) {
    return Response.json({ ok: false, error: "حجم الصورة لازم يكون أقل من 5 ميجا" }, { status: 400 });
  }

  const folder = form.get("kind") === "product" ? "product-photos" : "receipts";
  const ext = file.name.split(".").pop()?.toLowerCase() || "jpg";
  const path = `${folder}/${Date.now()}-${Math.random().toString(36).slice(2, 10)}.${ext}`;
  const { error } = await db.storage
    .from("product-images")
    .upload(path, file, { contentType: file.type, upsert: false });
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });

  const { data } = db.storage.from("product-images").getPublicUrl(path);
  return Response.json({ ok: true, url: data.publicUrl, path });
}
