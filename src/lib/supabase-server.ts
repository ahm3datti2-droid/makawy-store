/**
 * Supabase — كود السيرفر فقط.
 * الملف ده ممنوع يتستورد من أي Client Component.
 * الـ service-role key هنا بس — عمره ما يوصل للمتصفح.
 */
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { ADMIN_EMAIL } from "./supabase";

export { ADMIN_EMAIL };

function env() {
  return {
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    anon: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    service: process.env.SUPABASE_SERVICE_ROLE_KEY,
  };
}

export function isServerSupabaseConfigured(): boolean {
  const { url, anon } = env();
  return Boolean(url && anon);
}

/** عميل السيرفر بجلسة المستخدم (cookies) — للقراءة والتحقق من الهوية */
export function getServerSupabase(): SupabaseClient | null {
  const { url, anon } = env();
  if (!url || !anon) return null;
  const cookieStore = cookies();
  return createServerClient(url, anon, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options)
          );
        } catch {
          // setAll بيتنادى من Server Component — الكوكيز بتتحدث في الـ middleware
        }
      },
    },
  });
}

/** عميل الخدمة — يتجاوز RLS. للسيرفر فقط، وللكتابة من API routes */
export function getAdminSupabase(): SupabaseClient | null {
  const { url, service } = env();
  if (!url || !service) return null;
  return createClient(url, service, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export type AdminCheck =
  | { ok: true; user: { id: string; email: string } }
  | { ok: false; error: "not_configured" | "unauthorized" };

/**
 * التحقق من الأدمن على السيرفر — بتتنادى في أول كل API route محمي.
 * لازم: جلسة Supabase صالحة + الإيميل هو إيميل الأدمن بالظبط.
 */
export async function requireAdmin(): Promise<AdminCheck> {
  const supabase = getServerSupabase();
  if (!supabase) return { ok: false, error: "not_configured" };
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser();
  if (error || !user || user.email !== ADMIN_EMAIL) {
    return { ok: false, error: "unauthorized" };
  }
  return { ok: true, user: { id: user.id, email: user.email } };
}

/** رد خطأ موحد للـ API routes المحمية */
export function adminErrorResponse(check: Extract<AdminCheck, { ok: false }>) {
  if (check.error === "not_configured") {
    return Response.json(
      { ok: false, error: "Supabase غير مُعد بعد — راجع README.md" },
      { status: 503 }
    );
  }
  return Response.json(
    { ok: false, error: "غير مصرّح — سجّل الدخول كأدمن أولاً" },
    { status: 401 }
  );
}
