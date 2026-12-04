import { NextRequest } from "next/server";
import { requireAdmin, adminErrorResponse, getAdminSupabase } from "@/lib/supabase-server";
import { PAYMENT_METHODS } from "@/lib/site";

export const dynamic = "force-dynamic";

/** قراءة طرق الدفع الحالية (للأدمن) */
export async function GET() {
  const check = await requireAdmin();
  if (!check.ok) return adminErrorResponse(check);
  const db = getAdminSupabase();
  if (!db) return Response.json({ ok: false, error: "Supabase غير مُعد" }, { status: 503 });
  const { data, error } = await db
    .from("site_settings")
    .select("value")
    .eq("key", "payment_methods")
    .maybeSingle();
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  const v = (data?.value ?? {}) as Record<string, unknown>;
  return Response.json({
    ok: true,
    settings: {
      instapay:
        typeof v.instapay === "string" && v.instapay.trim()
          ? v.instapay.trim()
          : PAYMENT_METHODS.instapay,
      vodafone_cash:
        typeof v.vodafone_cash === "string" && v.vodafone_cash.trim()
          ? v.vodafone_cash.trim()
          : PAYMENT_METHODS.vodafoneCash,
    },
  });
}

/** حفظ طرق الدفع (إنستا باي + فودافون كاش) */
export async function PUT(req: NextRequest) {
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
  const instapay = typeof b.instapay === "string" ? b.instapay.trim() : "";
  const vodafoneCash = typeof b.vodafone_cash === "string" ? b.vodafone_cash.trim() : "";
  if (!instapay || instapay.length > 60) {
    return Response.json({ ok: false, error: "حساب الإنستا باي مطلوب (حتى 60 حرف)" }, { status: 400 });
  }
  if (!/^01\d{9}$/.test(vodafoneCash)) {
    return Response.json({ ok: false, error: "رقم فودافون كاش لازم يكون 11 رقم يبدأ بـ 01" }, { status: 400 });
  }

  const { error } = await db
    .from("site_settings")
    .upsert(
      { key: "payment_methods", value: { instapay, vodafone_cash: vodafoneCash } },
      { onConflict: "key" }
    );
  if (error) return Response.json({ ok: false, error: error.message }, { status: 500 });
  return Response.json({
    ok: true,
    settings: { instapay, vodafone_cash: vodafoneCash },
  });
}
