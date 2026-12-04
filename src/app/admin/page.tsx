"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

interface Stats {
  products: number;
  categories: number;
  available: number;
  featured: number;
}

export default function AdminDashboard() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [instapay, setInstapay] = useState("");
  const [vodafoneCash, setVodafoneCash] = useState("");
  const [savingSettings, setSavingSettings] = useState(false);
  const [settingsMsg, setSettingsMsg] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/admin/stats")
      .then((r) => r.json())
      .then((s) => {
        if (!s.ok) setError(s.error ?? "تعذّر تحميل البيانات");
        else setStats(s.stats);
      })
      .catch(() => setError("تعذّر الاتصال بالسيرفر"))
      .finally(() => setLoading(false));
    fetch("/api/admin/settings")
      .then((r) => r.json())
      .then((s) => {
        if (s.ok) {
          setInstapay(s.settings.instapay);
          setVodafoneCash(s.settings.vodafone_cash);
        }
      })
      .catch(() => undefined);
  }, []);

  async function saveSettings() {
    setSavingSettings(true);
    setSettingsMsg(null);
    const res = await fetch("/api/admin/settings", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ instapay, vodafone_cash: vodafoneCash }),
    });
    const data = await res.json();
    setSavingSettings(false);
    if (!data.ok) {
      setSettingsMsg(`خطأ: ${data.error ?? "تعذّر الحفظ"}`);
      return;
    }
    setSettingsMsg("تم حفظ طرق الدفع ✓ — هتظهر فوراً على الموقع");
  }

  if (loading) return <p className="py-10 text-center text-sm font-bold">جاري تحميل لوحة التحكم…</p>;
  if (error) {
    return (
      <div className="admin-card">
        <h1 className="text-xl font-black text-burgundy">لوحة التحكم</h1>
        <p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm leading-relaxed text-amber-800">
          {error} — لو دي أول مرة، راجع خطوات الإعداد في ملف README.md (إنشاء مشروع Supabase + مفاتيح Vercel).
        </p>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black text-burgundy md:text-3xl">أهلاً بيك في لوحة التحكم ❤️</h1>
      <p className="mt-2 text-sm text-neutral-500">
        من هنا بتدير منتجاتك وأقسامك وأسعارك وصورك — أي تعديل بيظهر فوراً على الموقع.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-5">
        <Link href="/admin/products" className="admin-card !p-4 text-center md:!p-6">
          <p className="text-3xl font-black text-burgundy md:text-4xl">{stats?.products ?? 0}</p>
          <p className="mt-1 text-xs font-black md:text-sm">منتج</p>
          <p className="mt-1 hidden text-xs text-neutral-400 md:block">إدارة المنتجات ←</p>
        </Link>
        <Link href="/admin/categories" className="admin-card !p-4 text-center md:!p-6">
          <p className="text-3xl font-black text-burgundy md:text-4xl">{stats?.categories ?? 0}</p>
          <p className="mt-1 text-xs font-black md:text-sm">قسم</p>
          <p className="mt-1 hidden text-xs text-neutral-400 md:block">إدارة الأقسام ←</p>
        </Link>
        <Link href="/admin/products" className="admin-card !p-4 text-center md:!p-6">
          <p className="text-3xl font-black text-burgundy md:text-4xl">{stats?.available ?? 0}</p>
          <p className="mt-1 text-xs font-black md:text-sm">منتج متاح</p>
          <p className="mt-1 hidden text-xs text-neutral-400 md:block">ظاهر على الموقع ←</p>
        </Link>
        <Link href="/admin/products" className="admin-card !p-4 text-center md:!p-6">
          <p className="text-3xl font-black text-burgundy md:text-4xl">{stats?.featured ?? 0}</p>
          <p className="mt-1 text-xs font-black md:text-sm">منتج مميز</p>
          <p className="mt-1 hidden text-xs text-neutral-400 md:block">بشارة «مميز» ←</p>
        </Link>
      </div>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        <div className="admin-card">
          <h2 className="font-black text-burgundy">روابط سريعة ⚡</h2>
          <div className="mt-4 grid gap-3">
            <Link href="/admin/products" className="rounded-xl bg-burgundy px-4 py-3 text-sm font-black text-white">
              ➕ إضافة منتج جديد
            </Link>
            <Link href="/admin/categories" className="rounded-xl border border-neutral-300 px-4 py-3 text-sm font-bold">
              🗂️ إضافة قسم جديد / تعديل الأقسام
            </Link>
            <Link href="/" target="_blank" className="rounded-xl border border-neutral-300 px-4 py-3 text-sm font-bold">
              👀 عرض المتجر العام ↗
            </Link>
          </div>
        </div>
        <div className="admin-card">
          <h2 className="font-black text-burgundy">إعدادات الدفع 💳</h2>
          <p className="mt-1 text-xs leading-relaxed text-neutral-500">
            طرق الدفع اللي بتظهر على الموقع (الرئيسية ونموذج الطلب وصفحة
            المنتج والفوتر) — أي تعديل بيظهر فوراً.
          </p>
          <div className="mt-4 space-y-3">
            <div>
              <label className="admin-label">حساب إنستا باي</label>
              <input
                className="admin-input"
                dir="ltr"
                value={instapay}
                onChange={(e) => setInstapay(e.target.value)}
                placeholder="abdulrahmanmickawy"
              />
            </div>
            <div>
              <label className="admin-label">رقم فودافون كاش</label>
              <input
                className="admin-input"
                dir="ltr"
                inputMode="tel"
                value={vodafoneCash}
                onChange={(e) => setVodafoneCash(e.target.value)}
                placeholder="01015138755"
              />
            </div>
            {settingsMsg && (
              <p className={`rounded-xl border px-4 py-3 text-sm font-bold ${settingsMsg.startsWith("خطأ") ? "border-red-300 bg-red-50 text-red-700" : "border-green-300 bg-green-50 text-green-700"}`}>
                {settingsMsg}
              </p>
            )}
            <button onClick={saveSettings} disabled={savingSettings} className="admin-btn-gold">
              {savingSettings ? "جاري الحفظ…" : "حفظ طرق الدفع ✓"}
            </button>
          </div>
        </div>
        <div className="admin-card">
          <h2 className="font-black text-burgundy">الأقسام العشرة</h2>
          <p className="mt-3 text-sm leading-relaxed text-neutral-500">
            البطاطين، اللحاف، الملايات، الفوط والوبريات، الكوفرتات، الدفايات،
            بديل السجاد، مفرش قطيفه، مفارش الزينه للعرايس، كفر أنتريه.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-neutral-500">
            الأقسام بتبدأ فاضية — أضف منتجات بأسعارها وصورها الحقيقية من صفحة
            المنتجات، وهتظهر فوراً في قسمها على الموقع.
          </p>
        </div>
      </div>
    </div>
  );
}
