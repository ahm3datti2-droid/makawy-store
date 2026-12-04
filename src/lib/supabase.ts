/**
 * Supabase — عميل المتصفح (لصفحة تسجيل دخول الأدمن فقط).
 * يستخدم الـ anon key العلني فقط — مفيش أي سر هنا.
 * لو متغيرات البيئة مش موجودة، الدوال دي بترجع null
 * والصفحات بتشتغل بالبيانات الثابتة (fallback).
 */
import { createBrowserClient } from "@supabase/ssr";

/**
 * إيميل الأدمن الوحيد — مستخدم Supabase Auth اللي بيتعمل من الداشبورد.
 * (حساب صاحب المحل — الباسورد حدده أحمد بنفسه ولا يُسجَّل في أي ملف.)
 */
export const ADMIN_EMAIL = "abdomekkawy86@gmail.com";

export function isSupabaseConfigured(): boolean {
  return Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
  );
}

export function getBrowserSupabase() {
  if (!isSupabaseConfigured()) return null;
  return createBrowserClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
  );
}
