"use client";

import { useState, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { getBrowserSupabase, isSupabaseConfigured, ADMIN_EMAIL } from "@/lib/supabase";

function LoginForm() {
  const params = useSearchParams();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(
    params.get("error") === "forbidden" ? "هذا الحساب غير مصرّح له بإدارة المتجر." : null
  );
  const [loading, setLoading] = useState(false);
  // بعد نجاح الدخول، الانتقال لـ /admin نفسه ممكن ياخد وقت (فحص الجلسة
  // على السيرفر + تحميل الإحصائيات من Supabase) — فبنعرض حالة مختلفة
  // بدل ما الزر يفضل معلّق على «جاري تسجيل الدخول…» بلا أي توضيح.
  const [redirecting, setRedirecting] = useState(false);
  const configured = isSupabaseConfigured();

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    const supabase = getBrowserSupabase();
    if (!supabase) {
      setError("لوحة التحكم غير مُعدة بعد — راجع ملف README.md لإعداد Supabase.");
      return;
    }
    setLoading(true);
    // مهلة 20 ثانية: لو طلب الدخول علّق نرجّع الزر ونعرض رسالة
    // بدل ما الصفحة تفضل معلّقة للأبد.
    const timeout = new Promise<never>((_resolve, reject) =>
      setTimeout(() => reject(new Error("timeout")), 20000)
    );
    try {
      const { data, error } = await Promise.race([
        supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        }),
        timeout,
      ]);
      if (error || !data.user) {
        setError("بيانات الدخول غير صحيحة — تأكد من الإيميل وكلمة السر وحاول تاني.");
        setLoading(false);
        return;
      }
      if (data.user.email !== ADMIN_EMAIL) {
        await supabase.auth.signOut();
        setError("هذا الحساب غير مصرّح له بإدارة المتجر.");
        setLoading(false);
        return;
      }
    } catch {
      setError("انتهت مهلة الاتصال — الطلب علّق ومفيش رد. جرّب تسجيل الدخول تاني، ولو اتكررت جرّب من رابط vercel.app.");
      setLoading(false);
      return;
    }
    setRedirecting(true);
    setLoading(false);
    // تنقّل كامل للصفحة بدل router.push + refresh — التنقّل الداخلي
    // كان يعلّق أحياناً بعد الدخول فتبقى اللوحة مغلقة رغم نجاحه.
    window.location.assign("/admin");
  }

  return (
    <div className="mx-auto max-w-sm py-10">
      <div className="admin-card">
        <p className="text-center text-3xl" aria-hidden="true">❤️</p>
        <h1 className="mt-3 text-center text-2xl font-black text-burgundy">لوحة تحكم مكاوي للمفروشات</h1>
        <p className="mt-2 text-center text-sm text-neutral-500">
          دخول صاحب المتجر فقط — الإيميل وكلمة السر بتوعك في Supabase.
        </p>

        {!configured && (
          <p className="mt-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800">
            لوحة التحكم لسه غير مُعدة: لازم إنشاء مشروع Supabase وإضافة مفاتيحه
            في Vercel (الخطوات في ملف README.md).
          </p>
        )}

        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="email" className="admin-label">الإيميل</label>
            <input
              id="email"
              type="email"
              dir="ltr"
              autoComplete="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="admin-input"
              placeholder={ADMIN_EMAIL}
            />
          </div>
          <div>
            <label htmlFor="password" className="admin-label">كلمة السر</label>
            <input
              id="password"
              type="password"
              dir="ltr"
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="admin-input"
              placeholder="••••••••"
            />
          </div>
          {error && (
            <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              {error}
            </p>
          )}
          <button type="submit" disabled={loading || redirecting || !configured} className="admin-btn-gold w-full">
            {redirecting ? "تم الدخول ✓ — جاري فتح لوحة التحكم…" : loading ? "جاري تسجيل الدخول…" : "تسجيل الدخول"}
          </button>
        </form>
        <p className="mt-5 text-center text-xs leading-relaxed text-neutral-400">
          نسيت كلمة السر؟ غيّرها من Supabase Dashboard ← Authentication ← Users.
        </p>
      </div>
    </div>
  );
}

export default function AdminLoginPage() {
  return (
    <Suspense fallback={<div className="py-10 text-center text-sm">جاري التحميل…</div>}>
      <LoginForm />
    </Suspense>
  );
}
