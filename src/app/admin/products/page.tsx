"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import Image from "next/image";
import { formatPrice } from "@/lib/format";

interface Category {
  id: string;
  name: string;
  slug: string;
  sort_order: number;
}

interface Product {
  id: string;
  category_id: string;
  name: string;
  description: string;
  price: number | null;
  old_price: number | null;
  images: string[];
  is_available: boolean;
  is_featured: boolean;
  sort_order: number;
  categories?: { id: string; name: string; slug: string } | null;
}

const EMPTY: Omit<Product, "id"> = {
  category_id: "",
  name: "",
  description: "",
  price: null,
  old_price: null,
  images: [],
  is_available: true,
  is_featured: false,
  sort_order: 99,
};

export default function AdminProductsPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [form, setForm] = useState<Omit<Product, "id">>(EMPTY);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [msg, setMsg] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [filterCat, setFilterCat] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const [p, c] = await Promise.all([
        fetch("/api/admin/products").then((r) => r.json()),
        fetch("/api/admin/categories").then((r) => r.json()),
      ]);
      if (!p.ok) throw new Error(p.error ?? "تعذّر تحميل المنتجات");
      setProducts(p.products);
      if (c.ok) setCategories(c.categories);
    } catch (e) {
      setError(e instanceof Error ? e.message : "تعذّر تحميل البيانات");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    const q = search.trim();
    return products.filter(
      (p) =>
        (filterCat === "" || p.category_id === filterCat) &&
        (q === "" || p.name.includes(q) || (p.description ?? "").includes(q))
    );
  }, [products, search, filterCat]);

  function startAdd() {
    setForm({ ...EMPTY, category_id: categories[0]?.id ?? "" });
    setEditingId(null);
    setShowForm(true);
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function startEdit(p: Product) {
    setForm({
      category_id: p.category_id,
      name: p.name,
      description: p.description ?? "",
      price: p.price,
      old_price: p.old_price,
      images: [...(p.images ?? [])],
      is_available: p.is_available,
      is_featured: p.is_featured,
      sort_order: p.sort_order,
    });
    setEditingId(p.id);
    setShowForm(true);
    setMsg(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  async function save() {
    if (!form.name.trim()) {
      setMsg("خطأ: اسم المنتج مطلوب");
      return;
    }
    if (!form.category_id) {
      setMsg("خطأ: اختار القسم");
      return;
    }
    setSaving(true);
    setMsg(null);
    const res = await fetch(
      editingId ? `/api/admin/products/${editingId}` : "/api/admin/products",
      {
        method: editingId ? "PUT" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      }
    );
    const data = await res.json();
    setSaving(false);
    if (!data.ok) {
      setMsg(`خطأ: ${data.error ?? "تعذّر الحفظ"}`);
      return;
    }
    setMsg(editingId ? "تم حفظ التعديلات ✓" : "تمت إضافة المنتج ✓");
    setShowForm(false);
    setEditingId(null);
    load();
  }

  // تأكيد الحذف داخل الصفحة (زرّين) بدل window.confirm — نوافذ التأكيد
  // الأصلية لا تظهر في بعض المتصفحات فيُرفض الحذف بصمت بلا أي رد فعل.
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [deleting, setDeleting] = useState(false);

  async function remove(p: Product) {
    if (confirmDeleteId !== p.id) {
      setConfirmDeleteId(p.id);
      return;
    }
    setDeleting(true);
    setMsg(null);
    try {
      const res = await fetch(`/api/admin/products/${p.id}`, { method: "DELETE" });
      const data = await res.json();
      if (!data.ok) {
        setMsg(`خطأ: تعذّر الحذف: ${data.error ?? ""}`);
        return;
      }
      setMsg("تم حذف المنتج ✓");
      load();
    } catch {
      setMsg("خطأ: تعذّر الحذف — مشكلة في الاتصال، حاول تاني.");
    } finally {
      setConfirmDeleteId(null);
      setDeleting(false);
    }
  }

  async function uploadImage(file: File) {
    setUploading(true);
    const fd = new FormData();
    fd.append("file", file);
    const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
    const data = await res.json();
    setUploading(false);
    if (!data.ok) {
      setMsg(`خطأ في الرفع: ${data.error ?? ""}`);
      return;
    }
    setForm((f) => ({ ...f, images: [...(f.images ?? []), data.url] }));
  }

  if (loading) return <p className="py-10 text-center text-sm font-bold">جاري تحميل المنتجات…</p>;
  if (error) {
    return (
      <div className="admin-card">
        <h1 className="text-xl font-black text-burgundy">المنتجات</h1>
        <p className="mt-3 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-800">{error}</p>
        <button onClick={load} className="admin-btn-ghost mt-4">إعادة المحاولة</button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-black text-burgundy">المنتجات 🛍️</h1>
          <p className="mt-1 text-sm text-neutral-500">{products.length} منتج — اضغط على منتج للتعديل، أو أضف منتجاً جديداً.</p>
        </div>
        <button onClick={startAdd} className="admin-btn-gold">➕ منتج جديد</button>
      </div>

      {msg && (
        <p className={`mt-4 rounded-xl border px-4 py-3 text-sm font-bold ${msg.startsWith("خطأ") ? "border-red-300 bg-red-50 text-red-700" : "border-green-300 bg-green-50 text-green-700"}`}>
          {msg}
        </p>
      )}

      {showForm && (
        <div className="admin-card mt-6">
          <h2 className="text-lg font-black text-burgundy">{editingId ? "تعديل منتج" : "منتج جديد"}</h2>
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            <div>
              <label className="admin-label">اسم المنتج *</label>
              <input className="admin-input" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="مثال: بطانية قطيفة مجوز" />
            </div>
            <div>
              <label className="admin-label">القسم *</label>
              <select className="admin-input" value={form.category_id} onChange={(e) => setForm({ ...form, category_id: e.target.value })}>
                {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
            <div>
              <label className="admin-label">السعر (ج.م) — فاضي = السعر عبر واتساب</label>
              <input className="admin-input" type="number" min="0" inputMode="decimal" dir="ltr"
                value={form.price ?? ""} onChange={(e) => setForm({ ...form, price: e.target.value === "" ? null : Number(e.target.value) })} placeholder="مثال: 850" />
            </div>
            <div>
              <label className="admin-label">السعر القديم (اختياري — لازم يكون أكبر من السعر)</label>
              <input className="admin-input" type="number" min="0" inputMode="decimal" dir="ltr"
                value={form.old_price ?? ""} onChange={(e) => setForm({ ...form, old_price: e.target.value === "" ? null : Number(e.target.value) })} placeholder="مثال: 1100" />
            </div>
            <div>
              <label className="admin-label">ترتيب الظهور (رقم أصغر = يظهر الأول)</label>
              <input className="admin-input" type="number" dir="ltr"
                value={form.sort_order} onChange={(e) => setForm({ ...form, sort_order: Number(e.target.value) || 0 })} />
            </div>
            <div className="flex items-end gap-6 pb-3">
              <label className="flex items-center gap-2 text-sm font-bold">
                <input type="checkbox" checked={form.is_available} onChange={(e) => setForm({ ...form, is_available: e.target.checked })} className="h-5 w-5 accent-[#6E0F1C]" />
                متاح على الموقع
              </label>
              <label className="flex items-center gap-2 text-sm font-bold">
                <input type="checkbox" checked={form.is_featured} onChange={(e) => setForm({ ...form, is_featured: e.target.checked })} className="h-5 w-5 accent-[#F5B301]" />
                منتج مميز ⭐
              </label>
            </div>
            <div className="md:col-span-2">
              <label className="admin-label">الوصف</label>
              <textarea className="admin-input min-h-20" value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="وصف قصير وصادق عن المنتج…" />
            </div>
            <div className="md:col-span-2">
              <label className="admin-label">الصور — ارفع من موبايلك (حتى 10 صور، كل صورة أقل من 5 ميجا)</label>
              <div className="flex flex-wrap gap-3">
                {(form.images ?? []).map((url) => (
                  <div key={url} className="relative h-20 w-20 overflow-hidden rounded-xl border border-neutral-300">
                    <Image src={url} alt="صورة المنتج" fill className="object-cover" sizes="80px" />
                    <button type="button" aria-label="حذف الصورة"
                      onClick={() => setForm((f) => ({ ...f, images: (f.images ?? []).filter((u) => u !== url) }))}
                      className="absolute left-1 top-1 flex h-6 w-6 items-center justify-center rounded-full bg-red-600 text-xs font-black text-white">✕</button>
                  </div>
                ))}
                <label className="flex h-20 w-20 cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-brand-gold bg-[#FFF8E0] text-center text-[11px] font-bold text-[#8a6d1a]">
                  {uploading ? "جاري الرفع…" : "＋ رفع صورة"}
                  <input type="file" accept="image/*" className="hidden"
                    onChange={(e) => { const f = e.target.files?.[0]; if (f) uploadImage(f); e.target.value = ""; }} />
                </label>
              </div>
              {(form.images ?? []).length === 0 && (
                <p className="mt-2 text-xs text-neutral-400">لو مفيش صور، الموقع بيعرض بلاطة أنيقة باسم المنتج لحد ما ترفع صور حقيقية.</p>
              )}
            </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <button onClick={save} disabled={saving} className="admin-btn-gold">
              {saving ? "جاري الحفظ…" : editingId ? "حفظ التعديلات ✓" : "إضافة المنتج ✓"}
            </button>
            <button onClick={() => { setShowForm(false); setEditingId(null); }} className="admin-btn-ghost">إلغاء</button>
          </div>
        </div>
      )}

      <div className="mt-6 grid gap-3 md:grid-cols-2">
        <input
          className="admin-input"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="🔍 ابحث باسم المنتج…"
        />
        <select className="admin-input" value={filterCat} onChange={(e) => setFilterCat(e.target.value)}>
          <option value="">— كل الأقسام —</option>
          {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
        </select>
      </div>

      <div className="mt-4 grid gap-3">
        {filtered.map((p) => (
          <div key={p.id} className="admin-card !p-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex min-w-0 items-start gap-3">
                {p.images?.[0] ? (
                  <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-neutral-200">
                    <Image src={p.images[0]} alt={p.name} fill className="object-cover" sizes="56px" />
                  </span>
                ) : null}
                <div className="min-w-0">
                  <p className="font-black text-burgundy">{p.name}</p>
                  <p className="mt-1 text-xs text-neutral-500">
                    {p.categories?.name ?? "—"}
                    {p.is_featured ? " · ⭐ مميز" : ""}
                    {!p.is_available ? " · ⛔ غير متاح" : ""}
                  </p>
                  <p className="mt-1 text-sm font-bold">
                    {formatPrice(p.price)}
                    {p.old_price ? <span className="mr-2 text-xs font-normal text-neutral-400 line-through">{formatPrice(p.old_price)}</span> : null}
                  </p>
                </div>
              </div>
              <div className="flex shrink-0 gap-2">
                <button onClick={() => startEdit(p)} className="admin-btn-ghost">تعديل</button>
                {confirmDeleteId === p.id ? (
                  <>
                    <button onClick={() => remove(p)} disabled={deleting} className="rounded-full bg-red-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-red-700 disabled:opacity-50">
                      {deleting ? "جاري الحذف…" : "احذف نهائياً"}
                    </button>
                    <button onClick={() => setConfirmDeleteId(null)} className="admin-btn-ghost">إلغاء</button>
                  </>
                ) : (
                  <button onClick={() => remove(p)} className="rounded-full border border-red-300 bg-white px-4 py-2.5 text-xs font-bold text-red-600 hover:bg-red-50">حذف</button>
                )}
              </div>
            </div>
          </div>
        ))}
        {filtered.length === 0 && (
          <p className="rounded-2xl border border-neutral-200 bg-white py-10 text-center text-sm font-bold">
            {products.length === 0 ? "مفيش منتجات — أضف أول منتج من الزر فوق." : "مفيش نتائج مطابقة للبحث."}
          </p>
        )}
      </div>
    </div>
  );
}
