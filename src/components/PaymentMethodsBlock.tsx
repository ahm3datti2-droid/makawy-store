import { getPaymentMethods } from "@/lib/store";
import { VODAFONE_CASH_TEL } from "@/lib/site";
import CopyButton from "@/components/CopyButton";

/**
 * طرق الدفع — بتتقرأ من إعدادات الموقع (Supabase) مع fallback
 * للقيم الثابتة. ده العرض الوحيد لبيانات الدفع في الموقع كله
 * (غير الاختيار داخل نموذج الطلب) — بطاقتان مميزتان بشريط ذهبي.
 */
export default async function PaymentMethodsBlock({
  variant = "cards",
}: {
  variant?: "cards" | "compact";
}) {
  void variant;
  const pm = await getPaymentMethods();

  return (
    <div className="grid gap-4 md:grid-cols-2">
      <div className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-burgundy/10">
        <div className="h-1.5 bg-gradient-to-l from-brand-gold via-brand-orange to-burgundy" />
        <div className="p-5">
          <p className="text-lg font-black text-burgundy">إنستا باي</p>
          <p className="mt-1 text-sm leading-relaxed text-ink/60">
            حوّل على حساب الإنستا باي، وابعت صورة التحويل على واتساب لتأكيد طلبك.
          </p>
          <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-cream px-4 py-3 ring-1 ring-burgundy/10">
            <span className="font-black text-burgundy" dir="ltr">
              {pm.instapay}
            </span>
            <CopyButton text={pm.instapay} />
          </div>
        </div>
      </div>
      <div className="overflow-hidden rounded-3xl bg-white shadow-lg ring-1 ring-burgundy/10">
        <div className="h-1.5 bg-gradient-to-l from-brand-gold via-brand-orange to-burgundy" />
        <div className="p-5">
          <p className="text-lg font-black text-burgundy">فودافون كاش</p>
          <p className="mt-1 text-sm leading-relaxed text-ink/60">
            حوّل على رقم فودافون كاش، وابعت صورة التحويل على واتساب لتأكيد طلبك.
          </p>
          <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-cream px-4 py-3 ring-1 ring-burgundy/10">
            <a href={VODAFONE_CASH_TEL} className="font-black text-burgundy" dir="ltr">
              {pm.vodafoneCash}
            </a>
            <CopyButton text={pm.vodafoneCash} />
          </div>
        </div>
      </div>
    </div>
  );
}
