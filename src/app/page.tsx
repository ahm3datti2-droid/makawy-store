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
  whatsappCategoryUrl,
  whatsappGeneralUrl,
} from "@/lib/site";

export const dynamic = "force-dynamic";

export default async function Home() {
  const { categories: CATEGORIES, paymentMethods } = await getStoreData();
  return (
    <>
      {/* ===== Hero ===== */}
      <section id="home" className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-burgundy/5 via-cream to-cream" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-10 px-4 pb-16 pt-12 md:grid-cols-2 md:px-8 md:pt-20">
          <div className="text-center md:text-right">
            <p className="eyebrow text-brand-orange">
              الإسماعيلية • {HOURS}
            </p>
            <h1 className="mt-4 text-4xl font-black leading-[1.25] text-burgundy md:text-5xl md:leading-[1.2]">
              مفروشات تليق ببيتك…
              <br />
              <span className="text-gradient-gold">ومدلّعة كل البنات</span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-ink/75">
              {SLOGAN} ❤️ — بطاطين ولحاف وملايات وفوط وكوفرتات
              ودفايات وبديل سجاد ومفارش قطيفة وزينة عرايس وكفر أنتريه،
              بخامات أصلية وتشكيلات جديدة باستمرار.
            </p>
            <p className="mt-3 flex items-center justify-center gap-2 text-sm font-bold text-ink/60 md:justify-start">
              <span className="text-burgundy">
                <Icon name="pin" className="h-4 w-4" />
              </span>
              {ADDRESS}
            </p>
            <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row md:justify-start sm:justify-center">
              <a
                href={whatsappGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full rounded-full bg-burgundy px-7 py-3.5 text-base font-extrabold text-white shadow-lg transition hover:bg-burgundy-dark hover:shadow-xl sm:w-auto"
              >
                اطلبي على واتساب
              </a>
              <Link
                href="#categories"
                className="w-full rounded-full border-2 border-burgundy px-7 py-3.5 text-center text-base font-extrabold text-burgundy transition hover:bg-burgundy hover:text-white sm:w-auto"
              >
                شوفي التشكيلات
              </Link>
            </div>
            <p className="mt-4 text-sm font-bold text-ink/60">
              <a href="tel:+201281644468" className="text-burgundy">
                {PHONE_DISPLAY}
              </a>
              {" • "}
              {SERVICE_AREA}
            </p>
          </div>
          <div className="relative mx-auto w-full max-w-md">
            <div className="absolute -inset-4 rounded-full bg-gradient-to-tr from-brand-gold/40 via-brand-orange/30 to-burgundy/20 blur-2xl" />
            <Image
              src="/logo.jpg"
              alt={STORE_NAME}
              width={1024}
              height={1024}
              className="relative w-full rounded-[2.5rem] object-cover shadow-2xl ring-4 ring-white"
              priority
            />
            <div className="absolute -bottom-4 right-4 rounded-2xl bg-white px-5 py-3 shadow-xl ring-1 ring-burgundy/10">
              <p className="text-2xl font-black text-burgundy">
                {STATS.followers}
              </p>
              <p className="text-xs font-bold text-ink/60">
                {STATS.followersLabel}
              </p>
            </div>
          </div>
        </div>
        {/* ===== Stats strip ===== */}
        <div className="relative border-y border-burgundy/10 bg-white">
          <div className="mx-auto grid max-w-7xl grid-cols-3 divide-x divide-x-reverse divide-burgundy/10 px-4 py-6 md:px-8">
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

      {/* ===== Categories ===== */}
      <section id="categories" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="text-center">
          <p className="eyebrow text-brand-orange">تشكيلاتنا</p>
          <h2 className="mt-3 text-3xl font-black text-burgundy md:text-4xl">
            كل اللي بيتك محتاجه… في مكان واحد
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/70">
            اختاري القسم واسألي عن الأسعار والتشكيلات المتاحة على واتساب —
            السعر عبر واتساب.
          </p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {CATEGORIES.map((c) => (
            <article
              key={c.slug}
              className="group overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-burgundy/10 transition hover:-translate-y-1 hover:shadow-xl"
            >
              <Link
                href={`/category/${c.slug}`}
                className={`flex h-36 items-center justify-center bg-gradient-to-br ${c.gradient} text-white`}
              >
                <span className="rounded-full bg-white/20 p-5 backdrop-blur-sm transition group-hover:scale-110">
                  <Icon name={c.icon} className="h-12 w-12" />
                </span>
              </Link>
              <div className="p-6">
                <Link href={`/category/${c.slug}`}>
                  <h3 className="text-xl font-extrabold text-burgundy transition group-hover:text-brand-orange">
                    {c.name}
                  </h3>
                </Link>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">
                  {c.line}
                </p>
                <div className="mt-5 flex items-center justify-between">
                  <Link
                    href={`/category/${c.slug}`}
                    className="rounded-full bg-creamdark px-3 py-1 text-xs font-bold text-brand-orange transition hover:bg-burgundy hover:text-white"
                  >
                    شوفي المنتجات ←
                  </Link>
                  <a
                    href={whatsappCategoryUrl(c.name)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-extrabold text-burgundy transition hover:text-brand-orange"
                  >
                    اسألي عن القسم ←
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ===== Why Makawy ===== */}
      <section id="why" className="bg-burgundy py-16 text-white md:py-20">
        <div className="mx-auto max-w-7xl px-4 md:px-8">
          <div className="text-center">
            <p className="eyebrow text-brand-gold">ليه مكاوي؟</p>
            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              لأن بيتك يستاهل الأحسن
            </h2>
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {FEATURES.map((f) => (
              <div
                key={f.title}
                className="rounded-3xl bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur transition hover:bg-white/15"
              >
                <span className="inline-flex rounded-full bg-brand-gold/20 p-3 text-brand-gold">
                  <Icon name={f.icon} className="h-8 w-8" />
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

      {/* ===== Order form ===== */}
      <section id="order" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="text-center">
          <p className="eyebrow text-brand-orange">اطلبي دلوقتي</p>
          <h2 className="mt-3 text-3xl font-black text-burgundy md:text-4xl">
            اطلبي في دقيقة… على واتساب
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/70">
            املي البيانات وهنحوّلك لواتساب المحل برسالة جاهزة — من غير تسجيل
            ومن غير دفع أونلاين.
          </p>
        </div>
        <div className="mt-10">
          <OrderForm paymentMethods={paymentMethods} />
        </div>
      </section>

      {/* ===== Payment methods ===== */}
      <section id="payment" className="mx-auto max-w-7xl px-4 py-16 md:px-8 md:py-20">
        <div className="text-center">
          <p className="eyebrow text-brand-orange">طرق الدفع</p>
          <h2 className="mt-3 text-3xl font-black text-burgundy md:text-4xl">
            ادفعي بالطريقة اللي تريحك
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-ink/70">
            حوّلي على إنستا باي أو فودافون كاش، وبعدين ابعتي صورة التحويل
            على واتساب لتأكيد طلبك.
          </p>
        </div>
        <div className="mt-10">
          <PaymentMethodsBlock variant="cards" />
        </div>
      </section>

      {/* ===== Visit / Contact ===== */}
      <section id="contact" className="border-t border-burgundy/10 bg-white py-16 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 md:grid-cols-2 md:px-8">
          <div>
            <p className="eyebrow text-brand-orange">زورينا في المحل</p>
            <h2 className="mt-3 text-3xl font-black text-burgundy md:text-4xl">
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
                  <p className="font-extrabold">التليفون / واتساب</p>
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
              className="mt-8 inline-block rounded-full bg-burgundy px-7 py-3 text-sm font-extrabold text-white shadow-lg transition hover:bg-burgundy-dark"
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
              <a
                href={whatsappGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl bg-[#25D366] px-5 py-4 font-extrabold text-white shadow-sm transition hover:bg-[#1DA851]"
              >
                <span>واتساب المحل</span>
                <span className="text-sm">{PHONE_DISPLAY} ←</span>
              </a>
            </div>
            <h3 className="mt-6 text-lg font-extrabold text-burgundy">طرق الدفع</h3>
            <div className="mt-3">
              <PaymentMethodsBlock variant="compact" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
