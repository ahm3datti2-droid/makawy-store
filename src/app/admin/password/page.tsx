"use client";

import { useEffect, useState } from "react";
import { getBrowserSupabase } from "@/lib/supabase";

/**
 * تغيير كلمة سر الأدمن — للمستخدم المسجّل دخوله فقط.
 * الحماية من الـ middleware الموجود (/admin/* يتطلب جلسة أدمن).
 * لا تُكتب أي كلمة سر في أي ملف — التغيير يتم عبر Supabase Auth مباشرة.
 */
export default function AdminPasswordPage() {
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const supabase = getBrowserSupabase();
    if (!supabase) return;
    supabase.auth.getUser().then(({ data }) => {
      if (data.user?.email) setEmail(data.user.email);
    });
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (password.length < 6) {
      setError("كلمة السر لازم تكون 6 حروف أو أرقام على الأقل.");
      return;
    }
    if (password !== confirm) {
      setError("كلمة السر غير متطابقة — اكتب نفس كلمة السر في الخانتين.");
      return;
    }
    const supabase = getBrowserSupabase();
    if (!supabase) {
      setError("لوحة التحكم غير مُعدة بعد — راجع ملف README.md لإعداد Supabase.");
      return;
    }
    setSaving(true);
    const { error } = await supabase.auth.updateUser({ password });
    setSaving(false);
    if (error) {
      setError(`تعذّر تغيير كلمة السر: ${error.message}`);
      return;
    }
    setPassword("");
    setConfirm("");
    setSuccess("تم تغيير كلمة السر ✓ — استخدم كلمة السر الجديدة في المرات الجاية.");
  }

  return (
    <div className="mx-auto max-w-md">
      <div className="admin-card">
        <h1 className="text-xl font-black text-burgundy">تغيير كلمة السر 🔑</h1>
        {email && (
          <p className="mt-2 text-sm text-neutral-500">
            مسجّل دخولك كـ <span className="font-bold text-burgundy" dir="ltr">{email}</span>
          </p>
        )}
        <form onSubmit={submit} className="mt-6 space-y-4">
          <div>
            <label htmlFor="new-password" className="admin-label">
              كلمة السر الجديدة
            </label>
            <input
              id="new-password"
              type="password"
              dir="ltr"
              autoComplete="new-password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="admin-input"
              placeholder="6 حروف أو أرقام على الأقل"
            />
          </div>
          <div>
            <label htmlFor="confirm-password" className="admin-label">
              تأكيد كلمة السر الجديدة
            </label>
            <input
              id="confirm-password"
              type="password"
              dir="ltr"
              autoComplete="new-password"
              required
              minLength={6}
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              className="admin-input"
              placeholder="اكتبها تاني زي ما هي"
            />
          </div>
          {error && (
            <p role="alert" className="rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm font-bold text-red-700">
              {error}
            </p>
          )}
          {success && (
            <p role="status" className="rounded-xl border border-green-300 bg-green-50 px-4 py-3 text-sm font-bold text-green-700">
              {success}
            </p>
          )}
          <button type="submit" disabled={saving} className="admin-btn-gold w-full">
            {saving ? "جاري تغيير كلمة السر…" : "تغيير كلمة السر ✓"}
          </button>
        </form>
        <p className="mt-5 text-center text-xs leading-relaxed text-neutral-400">
          كلمة السر الجديدة هي اللي هتدخل بيها لوحة التحكم بعد كده — احفظها في
          مكان آمن.
        </p>
      </div>
    </div>
  );
}
