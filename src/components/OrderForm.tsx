"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { CATEGORIES } from "@/data/categories";
import { whatsappOrderUrl, whatsappGeneralUrl, type PaymentMethods, VODAFONE_CASH_TEL } from "@/lib/site";
import CopyButton from "@/components/CopyButton";

/**
 * نموذج طلب — يبني رسالة واتساب جاهزة ويفتحها.
 * بدون باك-إند وبدون إرسال وهمي.
 * زر «اطلبي» في أي منتج بيفتح النموذج ده والمنتج متعبّي
 * (?product=اسم المنتج) — والعميل يكمّل الاسم والرقم والعنوان
 * والدفع وإرفاق الإيصال من نفس النموذج.
 * بعد الإرسال بيعرض تفاصيل الدفع المختارة مع زر نسخ
 * وزر «ابعت صورة التحويل على واتساب».
 */
export default function OrderForm({ paymentMethods }: { paymentMethods: PaymentMethods }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [category, setCategory] = useState(CATEGORIES[0].name);
  const [product, setProduct] = useState("");
  const [payment, setPayment] = useState<"" | "instapay" | "vodafone">("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<"" | "instapay" | "vodafone">("");

  /** تعبئة المنتج (والقسم لو اتبعت) من رابط زر «اطلبي» في بطاقة المنتج */
  const searchParams = useSearchParams();
  useEffect(() => {
    const p = searchParams.get("product");
    const c = searchParams.get("category");
    if (p) {
      setProduct(p);
      document.getElementById("order")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
    if (c && CATEGORIES.some((cat) => cat.name === c)) setCategory(c);
  }, [searchParams]);
  const [receiptUrl, setReceiptUrl] = useState("");
  const [receiptName, setReceiptName] = useState("");
  const [receiptPreview, setReceiptPreview] = useState("");
  const [receiptStatus, setReceiptStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [receiptError, setReceiptError] = useState("");
  const [productPhotoUrl, setProductPhotoUrl] = useState("");
  const [productPhotoName, setProductPhotoName] = useState("");
  const [productPhotoPreview, setProductPhotoPreview] = useState("");
  const [productPhotoStatus, setProductPhotoStatus] = useState<"idle" | "uploading" | "done" | "error">("idle");
  const [productPhotoError, setProductPhotoError] = useState("");

  /** رفع صورة (إيصال أو صورة منتج) — بيرجع رابط عام بيتبعت مع رسالة واتساب */
  async function uploadImage(file: File, kind: "receipt" | "product"): Promise<string> {
    if (!file.type.startsWith("image/")) {
      throw new Error("اختار صورة من موبايلك (JPG أو PNG).");
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new Error("حجم الصورة لازم يكون أقل من 5 ميجا.");
    }
    const form = new FormData();
    form.append("file", file);
    form.append("kind", kind);
    const res = await fetch("/api/receipt/upload", { method: "POST", body: form });
    const data = (await res.json()) as { ok: boolean; url?: string; error?: string };
    if (!data.ok || !data.url) throw new Error(data.error || "رفع الصورة فشل");
    return data.url;
  }

  async function handleReceiptChange(file: File | undefined) {
    if (!file) return;
    setReceiptError("");
    setReceiptStatus("uploading");
    setReceiptName(file.name);
    setReceiptPreview(URL.createObjectURL(file));
    try {
      const url = await uploadImage(file, "receipt");
      setReceiptUrl(url);
      setReceiptStatus("done");
    } catch (e) {
      setReceiptStatus("error");
      setReceiptError(e instanceof Error ? e.message : "رفع الإيصال فشل — جرّبي تاني");
    }
  }

  async function handleProductPhotoChange(file: File | undefined) {
    if (!file) return;
    setProductPhotoError("");
    setProductPhotoStatus("uploading");
    setProductPhotoName(file.name);
    setProductPhotoPreview(URL.createObjectURL(file));
    try {
      const url = await uploadImage(file, "product");
      setProductPhotoUrl(url);
      setProductPhotoStatus("done");
    } catch (e) {
      setProductPhotoStatus("error");
      setProductPhotoError(e instanceof Error ? e.message : "رفع الصورة فشل — جرّبي تاني");
    }
  }

  const inputCls =
    "w-full rounded-2xl border border-burgundy/15 bg-white px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-burgundy focus:outline-none focus:ring-2 focus:ring-burgundy/20";

  function paymentLabel(method: "instapay" | "vodafone"): string {
    return method === "instapay"
      ? `إنستا باي (${paymentMethods.instapay})`
      : `فودافون كاش (${paymentMethods.vodafoneCash})`;
  }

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
    if (!address.trim()) {
      setError("اكتبي عنوان التوصيل عشان نعرف نوصّلك الطلب.");
      return;
    }
    if (!payment) {
      setError("اختاري طريقة الدفع (إنستا باي أو فودافون كاش).");
      return;
    }
    setError("");
    const url = whatsappOrderUrl({
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      category,
      product,
      message,
      payment: paymentLabel(payment),
      receipt: receiptUrl || undefined,
      productPhoto: productPhotoUrl || undefined,
    });
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitted(payment);
  }

  return (
    <div className="mx-auto max-w-2xl">
      <form
        onSubmit={handleSubmit}
        className="rounded-[2rem] bg-white p-6 shadow-xl ring-1 ring-burgundy/10 md:p-8"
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
          <label htmlFor="order-address" className="mb-1.5 block text-sm font-bold text-ink">
            العنوان *
          </label>
          <input
            id="order-address"
            type="text"
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            placeholder="عنوان التوصيل بالتفصيل"
            className={inputCls}
          />
        </div>
        <div className="mt-4">
          <label htmlFor="order-product" className="mb-1.5 block text-sm font-bold text-ink">
            اسم المنتج (اختياري)
          </label>
          <input
            id="order-product"
            type="text"
            value={product}
            onChange={(e) => setProduct(e.target.value)}
            placeholder="مثال: بطانية قطيفة مجوز"
            className={inputCls}
          />
          {/* ===== إرسال صورة المنتج — تحت اسم المنتج ===== */}
          <div className="mt-2">
            {productPhotoStatus === "done" && productPhotoPreview ? (
              <div className="flex items-center gap-3 rounded-2xl bg-cream px-3 py-2 ring-1 ring-burgundy/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={productPhotoPreview}
                  alt="صورة المنتج"
                  className="h-12 w-12 rounded-xl object-cover ring-1 ring-burgundy/20"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-extrabold text-green-700">تم رفع صورة المنتج ✓</p>
                  <p className="mt-0.5 truncate text-xs text-ink/60">{productPhotoName}</p>
                </div>
                <label
                  htmlFor="product-photo-file"
                  className="shrink-0 cursor-pointer rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-burgundy ring-1 ring-burgundy/20 transition hover:bg-burgundy/5"
                >
                  غيّر الصورة
                </label>
              </div>
            ) : (
              <label
                htmlFor="product-photo-file"
                className="flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-burgundy/30 bg-cream px-4 py-2.5 text-sm font-extrabold text-burgundy transition hover:border-burgundy hover:bg-burgundy/5"
              >
                {productPhotoStatus === "uploading" ? "جاري رفع الصورة" : "📷 ابعت صورة المنتج"}
              </label>
            )}
            <input
              id="product-photo-file"
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                void handleProductPhotoChange(e.target.files?.[0]);
                e.target.value = "";
              }}
            />
            {productPhotoStatus === "error" && productPhotoError && (
              <p className="mt-2 text-xs font-bold text-red-700">{productPhotoError}</p>
            )}
            {productPhotoStatus !== "done" && (
              <p className="mt-1.5 text-xs leading-relaxed text-ink/50">
                لو عندك صورة المنتج اللي عايزاه (من إنستجرام أو من موبايلك) ارفقيها
                هنا — هيتبعت لينكها مع طلبك.
              </p>
            )}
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
        <fieldset className="mt-4">
          <legend className="mb-1.5 block text-sm font-bold text-ink">طريقة الدفع *</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            <label
              className={`cursor-pointer rounded-2xl border-2 px-4 py-3 transition ${
                payment === "instapay" ? "border-burgundy bg-cream" : "border-burgundy/15 bg-white"
              }`}
            >
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="instapay"
                  checked={payment === "instapay"}
                  onChange={() => setPayment("instapay")}
                  className="h-4 w-4 accent-[#6E0F1C]"
                />
                <span className="text-sm font-extrabold text-burgundy">إنستا باي</span>
              </span>
              <span className="mt-1 flex items-center justify-between gap-2 pr-6">
                <span className="text-xs font-bold text-ink/60" dir="ltr">
                  {paymentMethods.instapay}
                </span>
                <CopyButton text={paymentMethods.instapay} className="shrink-0 px-2.5 py-1" />
              </span>
            </label>
            <label
              className={`cursor-pointer rounded-2xl border-2 px-4 py-3 transition ${
                payment === "vodafone" ? "border-burgundy bg-cream" : "border-burgundy/15 bg-white"
              }`}
            >
              <span className="flex items-center gap-2">
                <input
                  type="radio"
                  name="payment"
                  value="vodafone"
                  checked={payment === "vodafone"}
                  onChange={() => setPayment("vodafone")}
                  className="h-4 w-4 accent-[#6E0F1C]"
                />
                <span className="text-sm font-extrabold text-burgundy">فودافون كاش</span>
              </span>
              <span className="mt-1 flex items-center justify-between gap-2 pr-6">
                <span className="text-xs font-bold text-ink/60" dir="ltr">
                  {paymentMethods.vodafoneCash}
                </span>
                <CopyButton text={paymentMethods.vodafoneCash} className="shrink-0 px-2.5 py-1" />
              </span>
            </label>
          </div>
        </fieldset>
        {/* ===== إرفاق إثبات الإيصال — باين في النموذج نفسه ===== */}
        <div className="mt-4 rounded-2xl bg-cream p-4 ring-1 ring-burgundy/10">
          <p className="text-sm font-extrabold text-burgundy">ارفق إثبات الإيصال (اختياري)</p>
          <p className="mt-1 text-xs leading-relaxed text-ink/60">
            اختاري طريقة الدفع وحوّلي، وبعدين صوّري سكرين شوت الإيصال وارفقها
            هنا — هيتبعت لينكها مع طلبك على واتساب والمحل يشوفها على طول.
          </p>
          {receiptStatus === "done" && receiptPreview ? (
            <div className="mt-3 flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={receiptPreview}
                alt="إثبات الإيصال"
                className="h-16 w-16 rounded-xl object-cover ring-1 ring-burgundy/20"
              />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-extrabold text-green-700">تم رفع الإيصال ✓</p>
                <p className="mt-0.5 truncate text-xs text-ink/60">{receiptName}</p>
              </div>
              <label
                htmlFor="receipt-file"
                className="shrink-0 cursor-pointer rounded-full bg-white px-3 py-1.5 text-xs font-extrabold text-burgundy ring-1 ring-burgundy/20 transition hover:bg-burgundy/5"
              >
                غيّر الصورة
              </label>
            </div>
          ) : (
            <label
              htmlFor="receipt-file"
              className="mt-3 flex cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-burgundy/30 bg-white px-4 py-3 text-sm font-extrabold text-burgundy transition hover:border-burgundy hover:bg-burgundy/5"
            >
              {receiptStatus === "uploading" ? "جاري رفع الإيصال" : "📎 ارفق صورة الإيصال"}
            </label>
          )}
          <input
            id="receipt-file"
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              void handleReceiptChange(e.target.files?.[0]);
              e.target.value = "";
            }}
          />
          {receiptStatus === "error" && receiptError && (
            <p className="mt-2 text-xs font-bold text-red-700">{receiptError}</p>
          )}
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
            placeholder="مثال: عايزة ملاية قطن مقاس كبير لون بيج"
            className={inputCls}
          />
        </div>
        {error && (
          <p className="mt-4 rounded-lg bg-red-50 px-4 py-2 text-sm font-bold text-red-700">
            {error}
          </p>
        )}
        <button type="submit" className="btn-whatsapp mt-6 w-full">
          إرسال الطلب على واتساب
        </button>
        <p className="mt-3 text-center text-xs text-ink/50">
          الطلب بيتبعت رسالة واتساب للمحل مباشرة — السعر والتوفر بيتأكدوا معاكي
          في الشات، ومفيش دفع أونلاين.
        </p>
      </form>

      {submitted && (
        <div className="mt-6 rounded-[2rem] bg-[#FFF8E0] p-6 shadow-lg ring-2 ring-brand-gold/60">
          <h3 className="text-lg font-extrabold text-burgundy">كمّلي الدفع</h3>
          <p className="mt-1 text-sm leading-relaxed text-ink/70">
            اتبعت طلبك على واتساب — دلوقتي حوّلي المبلغ وبعدين ابعتي صورة
            التحويل على واتساب لتأكيد طلبك.
          </p>
          <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-white px-4 py-3 ring-1 ring-burgundy/10">
            <div>
              <p className="text-xs font-bold text-ink/50">
                {submitted === "instapay" ? "إنستا باي" : "فودافون كاش"}
              </p>
              {submitted === "instapay" ? (
                <p className="font-black text-burgundy" dir="ltr">{paymentMethods.instapay}</p>
              ) : (
                <a href={VODAFONE_CASH_TEL} className="font-black text-burgundy" dir="ltr">
                  {paymentMethods.vodafoneCash}
                </a>
              )}
            </div>
            <CopyButton
              text={submitted === "instapay" ? paymentMethods.instapay : paymentMethods.vodafoneCash}
            />
          </div>
          <a
            href={whatsappGeneralUrl(
              receiptUrl
                ? `أهلاً مكاوي، دي صورة إيصال التحويل لتأكيد طلبي: ${receiptUrl}`
                : "أهلاً مكاوي، دي صورة التحويل لتأكيد طلبي."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-4 w-full text-sm"
          >
            {receiptUrl ? "ابعت الإيصال على واتساب" : "ابعت صورة التحويل على واتساب"}
          </a>
        </div>
      )}
    </div>
  );
}
