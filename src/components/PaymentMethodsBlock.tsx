import { getPaymentMethods } from "@/lib/store";
import { VODAFONE_CASH_TEL } from "@/lib/site";
import CopyButton from "@/components/CopyButton";

/**
 * طرق الدفع — بتتقرأ من إعدادات الموقع (Supabase) مع fallback
 * للقيم الثابتة. نسختان: بطاقات كبيرة (cards) أو صفوف مدمجة (compact).
 */
export default async function PaymentMethodsBlock({
  variant = "cards",
}: {
  variant?: "cards" | "compact";
}) {
  const pm = await getPaymentMethods();

  if (variant === "compact") {
    return (
      <div className="space-y-2">
        <div className="flex items-center justify-between gap-2 rounded-xl bg-cream px-4 py-3 ring-1 ring-burgundy/10">
          <div>
            <p className="text-xs font-bold text-ink/50">إنستا باي</p>
            <p className="font-black text-burgundy" dir="ltr">{pm.instapay}</p>
          </div>
          <CopyButton text={pm.instapay} />
        </div>
        <div className="flex items-center justify-between gap-2 rounded-xl bg-cream px-4 py-3 ring-1 ring-burgundy/10">
          <div>
            <p className="text-xs font-bold text-ink/50">فودافون كاش</p>
            <a href={VODAFONE_CASH_TEL} className="font-black text-burgundy" dir="ltr">
              {pm.vodafoneCash}
            </a>
          </div>
          <CopyButton text={pm.vodafoneCash} />
        </div>
      </div>
    );
  }

  return (
    <div className="grid gap-5 md:grid-cols-2">
      <div className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-burgundy/10">
        <p className="text-lg font-extrabold text-burgundy">إنستا باي</p>
        <p className="mt-1 text-sm text-ink/60">
          حوّل على حساب الإنستا باي وابعت صورة التحويل على واتساب.
        </p>
        <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-cream px-4 py-3">
          <span className="font-black text-burgundy" dir="ltr">{pm.instapay}</span>
          <CopyButton text={pm.instapay} />
        </div>
      </div>
      <div className="rounded-3xl bg-white p-6 shadow-md ring-1 ring-burgundy/10">
        <p className="text-lg font-extrabold text-burgundy">فودافون كاش</p>
        <p className="mt-1 text-sm text-ink/60">
          حوّل على رقم فودافون كاش وابعت صورة التحويل على واتساب.
        </p>
        <div className="mt-4 flex items-center justify-between gap-2 rounded-2xl bg-cream px-4 py-3">
          <a href={VODAFONE_CASH_TEL} className="font-black text-burgundy" dir="ltr">
            {pm.vodafoneCash}
          </a>
          <CopyButton text={pm.vodafoneCash} />
        </div>
      </div>
    </div>
  );
}
