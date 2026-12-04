"use client";

import { useCallback, useEffect, useState } from "react";

interface Category {
  id: string;
  name: string;
  slug: string;
  description: string | null;
  sort_order: number;
}

export default function AdminCategoriesPage() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [msg, setMsg] = useState<string | null>(null);

  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [description, setDescription] = useState("");
  const [sortOrder, setSortOrder] = useState(99);
  const [editingId, setEditingId] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/admin/categories").then((r) => r.json());
      if (!res.ok) throw new Error(res.error ?? "تعذّر تحميل الأقسام");
      setCategories(res.categories);
    } catch (e) {
      setError(e instanceof Error ? e.message : "تعذّر تحميل البيانات");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  function resetForm() {
    setName("");
    setSlug("");
    setDescription("");
    setSortOrder(99);
    setEditingId(null);
  }

  async function save() {
    if (!name.trim()) {
      setMsg("خطأ: اسم القسم مطلوب");
      return;
    }
    if (!editingId && !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug.trim())) {
      setMsg("خطأ: الرابط (slug) لازم يكون حروف إنجليزية صغيرة وأرقام وشرطات بس — مثال: blankets");
      return;
    }
    const res = await fetch(
      editingId ? `/api/admin/categories/${editingId}` : "/api/admin/categories",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          slug: editingId ? undefined : slug.trim(),
          description,
          sort_order: sortOrder,
        }),
      }
    );
    const data = await res.json();
    if (!data.ok) {
      setMsg(`خطأ: ${data.error ?? ""}`);
      return;
    }
    setMsg(editingId ? "تم حفظ القسم ✓" : "تمت إضافة القسم ✓");
    resetForm();
    load();
  }

  async function deleteCategory(c: Category) {
    if (!window.confirm(`متأكد تحذف قسم «${c.name}»؟`)) return;
    const res = await fetch(`/api/admin/categories/${c.id}`, { method: "DELETE" });
    const data = await res.json();
    if (!data.ok) {
      alert(`تعذّر الحذف: ${data.error ?? ""}`);
      return;
    }
    setMsg("تم حذف القسم ✓");
    load();
  }

  if (loading) return <p className="py-10 text-center text-sm font-bold">جاري تحميل الأقسام…</p>;
  if (error) {
    return (
      <div className="admin-card">
        <h1 className="text-xl font-black text-burgundy">الأقسام</h1>
        <p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</p>
        <button onClick={load} className="admin-btn-ghost mt-4">إعادة المحاولة</button>
      </div>
    );
  }

  return (
    <div>
      <h1 className="text-2xl font-black text-burgundy">الأقسام 🗂️</h1>
      <p className="mt-1 text-sm text-neutral-500">
        {categories.length} قسم — حذف القسم ممنوع لو لسه فيه منتجات مربوطة به.
      </p>
      {msg && (
        <p className={`mt-4 rounded-xl border px-4 py-3 text-sm font-bold ${msg.startsWith("خطأ") ? "border-red-300 bg-red-50 text-red-700" : "border-green-300 bg-green-50 text-green-700"}`}>
          {msg}
        </p>
      )}

      <section className="admin-card mt-6">
        <h2 className="text-lg font-black text-burgundy">الأقسام الحالية</h2>
        <div className="mt-4 space-y-2">
          {categories.map((c) => (
            <div key={c.id} className="flex items-center justify-between gap-2 rounded-xl border border-neutral-200 px-4 py-3">
              <div className="min-w-0">
                <p className="font-bold text-burgundy">{c.name}</p>
                <p className="text-xs text-neutral-400" dir="ltr">/category/{c.slug} · ترتيب {c.sort_order}</p>
                {c.description && <p className="mt-0.5 truncate text-xs text-neutral-500">{c.description}</p>}
              </div>
              <div className="flex shrink-0 gap-2">
                <button
                  onClick={() => {
                    setEditingId(c.id);
                    setName(c.name);
                    setSlug(c.slug);
                    setDescription(c.description ?? "");
                    setSortOrder(c.sort_order);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="admin-btn-ghost !px-3 !py-2">تعديل</button>
                <button onClick={() => deleteCategory(c)} className="rounded-full border border-red-300 bg-white px-3 py-2 text-xs font-bold text-red-600">حذف</button>
              </div>
            </div>
          ))}
          {categories.length === 0 && (
            <p className="py-6 text-center text-sm font-bold text-neutral-400">مفيش أقسام — أضف أول قسم من النموذج تحت.</p>
          )}
        </div>

        <div className="mt-5 grid gap-3 border-t border-neutral-200 pt-5 md:grid-cols-2">
          <div>
            <label className="admin-label">{editingId ? "اسم القسم" : "اسم قسم جديد *"}</label>
            <input className="admin-input" value={name} onChange={(e) => setName(e.target.value)} placeholder="مثال: كوفرتات" />
          </div>
          {!editingId && (
            <div>
              <label className="admin-label">الرابط (slug بالإنجليزي) *</label>
              <input className="admin-input" dir="ltr" value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="coverlets" />
            </div>
          )}
          <div>
            <label className="admin-label">ترتيب الظهور</label>
            <input className="admin-input" type="number" dir="ltr" value={sortOrder} onChange={(e) => setSortOrder(Number(e.target.value) || 0)} />
          </div>
          <div className="md:col-span-2">
            <label className="admin-label">وصف قصير</label>
            <input className="admin-input" value={description} onChange={(e) => setDescription(e.target.value)} placeholder="وصف القسم اللي يظهر تحت اسمه" />
          </div>
          {editingId && (
            <p className="text-xs text-neutral-400 md:col-span-2">
              الرابط (slug) ثابت بعد الإنشاء لأنه مستخدم في روابط الموقع — لو عايز تغيّره، احذف القسم (بعد نقل منتجاته) وأنشئ قسماً جديداً.
            </p>
          )}
          <div className="flex gap-3 md:col-span-2">
            <button onClick={save} className="admin-btn-gold">{editingId ? "حفظ التعديل ✓" : "إضافة القسم ✓"}</button>
            {editingId && <button onClick={resetForm} className="admin-btn-ghost">إلغاء</button>}
          </div>
        </div>
      </section>
    </div>
  );
}
