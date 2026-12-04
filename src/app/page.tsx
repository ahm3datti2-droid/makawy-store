import Image from "next/image";
import Link from "next/link";
import { FEATURES } from "@/data/categories";
import { getStoreData } from "@/lib/store";
import { Icon } from "@/components/Icons";
import OrderForm from "@/components/OrderForm";
import PaymentMethodsBlock from "@/components/PaymentMethodsBlock";
import {
  ADDRESS,
  FACEBOOK_URL,
  HOURS,
  INSTAGRAM_URL,
  INSTAGRAM_HANDLE,
  LINKTREE_URL,
  MAPS_URL,
  PHONE_DISPLAY,
  SERVICE_AREA,
  SLOGAN,
  STATS,
  STORE_NAME,
  whatsappGeneralUrl,
} from "@/lib/site";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

/** رأس قسم موحّد: تسمية ذهبية + عنوان كبير + سطر واحد. */
function SectionHead({
  eyebrow,
  title,
  subtitle,
  dark = false,
}: {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
}) {
  return (
    <div className="text-center">
      <span className={`eyebrow ${dark ? "text-brand-gold" : "text-brand-orange"}`}>
        {eyebrow}
      </span>
      <h2
        className={`mt-4 text-3xl font-black leading-snug md:text-4xl ${
          dark ? "text-white" : "text-burgundy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mx-auto mt-3 max-w-xl leading-relaxed ${
            dark ? "text-white/70" : "text-ink/70"
          }`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}

export default async function Home() {
  const { categories: CATEGORIES, products, paymentMethods } = await getStoreData();
  const featured = products.filter((p) => p.isFeatured).slice(0, 8);

  return (
    <>
      {/* ===== Hero: تسلسل واحد واضح ===== */}
      <section id="home" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-brand-gold/10 via-cream to-cream" />
        <div className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-brand-gold/20 blur-3xl" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-72 w-72 rounded-full bg-burgundy/10 blur-3xl" />
        <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-12 md:px-8 md:pt-16">
          <div className="grid items-center gap-10 md:grid-cols-[1.05fr_0.95fr] md:gap-14">
            <div className="text-center md:text-right">
              <span className="inline-flex items-center rounded-full bg-white px-4 py-1.5 text-xs font-extrabold text-burgundy shadow-sm ring-1 ring-brand-gold/50">
                {SLOGAN}
              </span>
              <h1 className="mt-5 text-4xl font-black leading-[1.3] text-burgundy md:text-[3.25rem] md:leading-[1.25]">
                مفروشات تليق ببيتك…
                <br />
                <span className="text-gradient-gold">ومدلّعة كل البنات</span>
              </h1>
              <p className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-ink/70 md:mx-0">
                {ADDRESS} — {SERVICE_AREA}
              </p>
              <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start sm:justify-center">
                <a
                  href={whatsappGeneralUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary w-full sm:w-auto"
                >
                  اطلبي على واتساب
                </a>
                <Link href="#categories" className="btn-outline w-full sm:w-auto">
                  شوفي التشكيلات
                </Link>
              </div>
            </div>
            <div className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-3 rounded-[2.75rem] bg-gradient-to-tr from-brand-gold/50 via-brand-orange/30 to-burgundy/20 blur-xl" />
              <div className="relative rounded-[2.5rem] bg-white p-4 shadow-2xl ring-1 ring-brand-gold/40">
                <Image
                  src="/logo.jpg"
                  alt={STORE_NAME}
                  width={1024}
                  height={1024}
                  className="w-full rounded-[2rem] object-cover"
                  priority
                />
              </div>
            </div>
          </div>

          {/* ===== صف الإحصائيات — مرة واحدة ===== */}
          <div className="mt-12 grid grid-cols-3 divide-x divide-x-reverse divide-burgundy/10 rounded-3xl bg-white px-4 py-6 shadow-lg ring-1 ring-burgundy/10 md:px-8">
            {[
              { value: STATS.followers, label: STATS.followersLabel },
              { value: STATS.views, label: STATS.viewsLabel },
              { value: STATS.engagement, label: STATS.engagementLabel },
            ].map((s) => (
              <div key={s.label} className="px-2 text-center">
                <p className="text-2xl font-black text-burgundy md:text-3xl">
                  {s.value}
                </p>
                <p className="mt-1 text-[11px] font-bold text-ink/60 md:text-xs">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== (أ) تشكيلاتنا ===== */}
      <section id="categories" className="mx-auto max-w-7xl scroll-mt-28 px-4 py-16 md:px-8 md:py-20">
        <SectionHead
          eyebrow="تشكيلاتنا"
          title="كل اللي بيتك محتاجه… في مكان واحد"
          subtitle="اختاري القسم وادخلي تشوفي المنتجات المتاحة — والسعر عبر واتساب."
        />
        <div className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
          {CATEGORIES.map((c) => (
            <Link
              key={c.slug}
              href={`/category/${c.slug}`}
              className="group overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-burgundy/10 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div
                className={`flex h-24 items-center justify-center bg-gradient-to-br ${c.gradient} text-white`}
              >
                <span className="rounded-full bg-white/20 p-3.5 backdrop-blur-sm transition group-hover:scale-110">
                  <Icon name={c.icon} className="h-9 w-9" />
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-base font-extrabold text-burgundy transition group-hover:text-brand-orange">
                  {c.name}
                </h3>
                <p className="mt-1 line-clamp-2 min-h-[2.25rem] text-xs leading-relaxed text-ink/60">
                  {c.line}
                </p>
                <p className="mt-3 text-[11px] font-extrabold text-brand-orange">
                  السعر عبر واتساب
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ===== منتجات مميزة (تظهر بس لما الأدمن يضيف منتجات مميزة) ===== */}
      {featured.length > 0 && (
        <section id="featured" className="border-y border-burgundy/10 bg-white py-16 md:py-20">
          <div className="mx-auto max-w-7xl px-4 md:px-8">
            <SectionHead
              eyebrow="الأكثر تميزاً"
              title="منتجات مميزة"
              subtitle="مختارة ليكي بعناية — متوفرة دلوقتي في المحل."
            />
            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featured.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ===== (ب) ليه مكاوي ===== */}
      <section id="why" className="scroll-mt-28 bg-burgundy py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <SectionHead
            eyebrow="ليه مكاوي؟"
            title="لأن بيتك يستاهل الأحسن"
            dark
          />
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15"
              >
                <span className="inline-flex rounded-full bg-brand-gold/20 p-3 text-brand-gold">
                  <Icon
                    name={f.icon === "sparkles" ? "refresh" : f.icon}
                    className="h-7 w-7"
                  />
                </span>
                <h3 className="mt-4 text-lg font-extrabold">{f.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-white/80">
                  {f.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== (ج) طرق الدفع — العرض الوحيد لبيانات الدفع ===== */}
      <section id="payment" className="mx-auto max-w-5xl scroll-mt-28 px-4 py-16 md:px-8 md:py-20">
        <SectionHead
          eyebrow="ادفعي بأمان"
          title="طرق الدفع"
          subtitle="حوّلي على إنستا باي أو فودافون كاش، وبعدين ابعتي صورة التحويل على واتساب لتأكيد طلبك."
        />
        <div className="mt-10">
          <PaymentMethodsBlock />
        </div>
      </section>

      {/* ===== (د) نموذج الطلب ===== */}
      <section id="order" className="mx-auto max-w-7xl scroll-mt-28 px-4 pb-16 md:px-8 md:pb-20">
        <SectionHead
          eyebrow="اطلبي دلوقتي"
          title="اطلبي في دقيقة… على واتساب"
          subtitle="املي البيانات وهنحوّلك لواتساب المحل برسالة جاهزة — من غير تسجيل ومن غير دفع أونلاين."
        />
        <div className="mt-10">
          <OrderForm paymentMethods={paymentMethods} />
        </div>
      </section>

      {/* ===== (هـ) زورينا ===== */}
      <section id="contact" className="scroll-mt-28 border-t border-burgundy/10 bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-8">
          <div>
            <span className="eyebrow text-brand-orange">زورينا في المحل</span>
            <h2 className="mt-4 text-3xl font-black text-burgundy md:text-4xl">
              مستنيينك في الإسماعيلية
            </h2>
            <ul className="mt-8 space-y-5">
              <li className="flex gap-4">
                <span className="shrink-0 rounded-full bg-creamdark p-3 text-burgundy">
                  <Icon name="pin" className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-extrabold">العنوان</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/70">
                    {ADDRESS}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="shrink-0 rounded-full bg-creamdark p-3 text-burgundy">
                  <Icon name="clock" className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-extrabold">المواعيد</p>
                  <p className="mt-1 text-sm text-ink/70">
                    {HOURS} — {SERVICE_AREA}
                  </p>
                </div>
              </li>
              <li className="flex gap-4">
                <span className="shrink-0 rounded-full bg-creamdark p-3 text-burgundy">
                  <Icon name="phone" className="h-6 w-6" />
                </span>
                <div>
                  <p className="font-extrabold">التليفون</p>
                  <p className="mt-1 text-sm text-ink/70">
                    <a href="tel:+201281644468" className="font-bold text-burgundy">
                      {PHONE_DISPLAY}
                    </a>
                  </p>
                </div>
              </li>
            </ul>
            <a
              href={MAPS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline mt-8 text-sm"
            >
              افتحي العنوان على خرائط جوجل
            </a>
          </div>
          <div className="rounded-3xl bg-cream p-6 ring-1 ring-burgundy/10 md:p-8">
            <h3 className="text-xl font-extrabold text-burgundy">
              تابعينا على السوشيال
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              التشكيلات الجديدة والعروض بتنزل أول بأول على فيسبوك وإنستجرام.
            </p>
            <div className="mt-6 space-y-3">
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-burgundy/10 transition hover:shadow-md"
              >
                <span className="font-extrabold text-burgundy">فيسبوك</span>
                <span className="text-sm font-bold text-ink/60">
                  190 ألف متابع ←
                </span>
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-burgundy/10 transition hover:shadow-md"
              >
                <span className="font-extrabold text-burgundy">إنستجرام</span>
                <span className="text-sm font-bold text-ink/60">
                  {INSTAGRAM_HANDLE} ←
                </span>
              </a>
              <a
                href={LINKTREE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-white px-5 py-4 shadow-sm ring-1 ring-burgundy/10 transition hover:shadow-md"
              >
                <span className="font-extrabold text-burgundy">كل اللينكات</span>
                <span className="text-sm font-bold text-ink/60">
                  linktr.ee/mekawy.ismailia ←
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
