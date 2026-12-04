"use client";

import { useState } from "react";
import { CATEGORIES } from "@/data/categories";
import { whatsappOrderUrl } from "@/lib/site";

/**
 * نموذج طلب بسيط — يبني رسالة واتساب جاهزة ويفتحها.
 * بدون باك-إند وبدون إرسال وهمي.
 */
export default function OrderForm() {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const inputCls =
    "w-full rounded-xl border border-burgundy/20 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/20";

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("اكتبي اسمك الأول عشان نعرف نرد عليكي.");
      return;
    }
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 10) {
      setError("اكتبي رقم موبايل صحيح (11 رقم يبدأ بـ 01).");
      return;
    }
    setError("");
    const url = whatsappOrderUrl({
      name: name.trim(),
      phone: phone.trim(),
      category,
      message,
    });
    window.open(url, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="mx-auto max-w-2xl rounded-3xl border border-burgundy/10 bg-white p-6 shadow-xl md:p-8"
    >
      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="order-name" className="mb-1.5 block text-sm font-bold text-ink">
            الاسم
          </label>
          <input
            id="order-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="اسمك الكريم"
            className={inputCls}
          />
        </div>
        <div>
          <label htmlFor="order-phone" className="mb-1.5 block text-sm font-bold text-ink">
            رقم الموبايل
          </label>
          <input
            id="order-phone"
            type="tel"
            dir="ltr"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="01xxxxxxxxx"
            className={`${inputCls} text-left`}
          />
        </div>
      </div>
      <div className="mt-4">
        <label htmlFor="order-category" className="mb-1.5 block text-sm font-bold text-ink">
          اختاري القسم
        </label>
        <select
          id="order-category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className={inputCls}
        >
          {CATEGORIES.map((c) => (
            <option key={c.slug} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-4">
        <label htmlFor="order-message" className="mb-1.5 block text-sm font-bold text-ink">
          رسالتك (اختياري)
        </label>
        <textarea
          id="order-message"
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="مثال: عايزة ملاية قطن مقاس كبير لون بيج…"
          className={inputCls}
        />
      </div>
      {error && (
        <p className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm font-bold text-red-700">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="mt-6 w-full rounded-full bg-[#25D366] py-3.5 text-base font-extrabold text-white shadow-lg transition hover:bg-[#1DA851] hover:shadow-xl"
      >
        إرسال الطلب على واتساب
      </button>
      <p className="mt-3 text-center text-xs text-ink/50">
        الطلب بيتبعت رسالة واتساب للمحل مباشرة — السعر والتوفر بيتأكدوا معاكي
        في الشات، ومفيش دفع أونلاين.
      </p>
    </form>
  );
}
