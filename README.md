# مكاوي للمفروشات الاسماعيلية — الموقع الرسمي

الموقع الرسمي لمحل **مكاوي للمفروشات الاسماعيلية** — كتالوج منتجات حقيقي
بلوحة تحكم كاملة، والطلب عبر واتساب.

- **الشعار:** «مكاوي للمفروشات اللي مدلع كل البنات» ❤️
- **التليفون / واتساب:** 01281644468 — [wa.me/201281644468](https://wa.me/201281644468)
- **العنوان:** شارع حسين حجازي أمام البنك العقاري خلف معرض القاضي
  للسيارات، الإسماعيلية — مفتوح دائماً، وبتخدم محافظة الإسماعيلية.
- **فيسبوك:** [صفحة مكاوي للمفروشات الاسماعيلية](https://www.facebook.com/100070195543577)
  — 190 ألف متابع، 4.4 مليون مشاهدة آخر 28 يوم.
- **إنستجرام:** [@Mekawy.ismailia](https://www.instagram.com/Mekawy.ismailia)
- **كل اللينكات:** [linktr.ee/mekawy.ismailia](https://linktr.ee/mekawy.ismailia)
- **الدومين:** https://www.mekkawy-ismalia.store

**الأقسام العشرة:** البطاطين، اللحاف، الملايات، الفوط والوبريات،
الكوفرتات، الدفايات، بديل السجاد، مفرش قطيفه، مفارش الزينه للعرايس،
كفر أنتريه. الأقسام تبدأ فاضية — المنتجات والأسعار والصور بتتضاف من
لوحة التحكم فقط، ومفيش أي منتجات أو أسعار مخترعة على الموقع.

## التقنية

- Next.js 14 (App Router) + TypeScript + Tailwind CSS 3، عربي RTL،
  خط Cairo من Google Fonts، Mobile-first.
- **Supabase** (Postgres + Auth + Storage): جدولا `categories` و `products`
  + bucket `product-images` لصور المنتجات.
- الموقع العام بيقرأ من Supabase مباشرة (no-store — أي تعديل من الأدمن
  بيظهر فوراً)، ولو Supabase مش مُعد لسه بيرجع للأقسام الثابتة مع صفر
  منتجات — الموقع عمره ما يقع.
- لوحة تحكم `/admin`: دخول بالإيميل وكلمة السر (Supabase Auth)، إدارة
  كاملة للأقسام (إضافة/تعديل/حذف — الحذف ممنوع لو القسم فيه منتجات)
  وللمنتجات (اسم/قسم/سعر/سعر قديم/وصف/صور متعددة/متاح/مميز/ترتيب).

## تشغيل محلي

```bash
npm install
cp .env.example .env.local   # وحط مفاتيح Supabase الحقيقية
npm run dev
# http://localhost:3000
```

من غير `.env.local` الموقع بيشتغل عادي بالأقسام الثابتة، وصفحة
`/admin/login` هتقول إن لوحة التحكم غير مُعدة.

## Build

```bash
npm run build
npm start
```

الـ build لازم ينجح حتى من غير متغيرات Supabase — العميل بيتحوّط
(`getBrowserSupabase` / `getServerSupabase` بيرجعوا `null`).

## إعداد Supabase (مرة واحدة)

### 1) إنشاء المشروع

1. افتح [supabase.com/dashboard](https://supabase.com/dashboard) وسجّل
   دخول بحساب GitHub (ahm3datti2-droid).
2. New project → اسم المشروع `makawy-store` → Region: **Frankfurt
   (eu-central-1)** لو متاحة، وإلا أقرب منطقة أوروبية → Create.
3. استنى لحد ما المشروع يبقى جاهز.

> ⚠️ **حد الخطة المجانية (ديسمبر 2026):** حساب Supabase بتاع أحمد
> (ahm3d.atti2@gmail.com) وصل للحد — مشروعان مجانيان نشطان (darsak-ar +
> «piko») فزرار إنشاء مشروع جديد معطّل. البدائل: إنشاء المشروع على
> حساب Supabase تاني (حساب aattiaapv فيه مشروع واحد: الحكمدار / حساب
> ahm33d.attiaa فيه مشروع واحد: رفيق)، أو إيقاف/حذف مشروع — وده بيوقف
> موقعه الحي فلا يُعمل من غير قرار أحمد، أو الترقية لخطة مدفوعة.
> المفاتيح في الخطوة 4 بتتاخد من أي مشروع يتعمل — الكود مش فارق معاه
> أنهو حساب.

### 2) تشغيل الـ migrations

1. من الداشبورد: **SQL Editor → New query**.
2. انسخ كامل محتوى ملف `supabase/migrations.sql` والصقه وشغّله (Run).
3. الملف بيعمل: جدولي `categories` و `products` + الفهارس + trigger
   لتحديث `updated_at` + **زرع الأقسام العشرة** + سياسات RLS (قراءة
   عامة، كتابة للمسجّلين فقط) + bucket `product-images` العام وسياساته
   + الـ GRANTs الصريحة (مهمة — من غيرها القراءة بتفشل 42501 رغم RLS).
4. اتأكد من **Table Editor**: جدول `categories` فيه 10 صفوف، وجدول
   `products` فاضي.

### 3) إنشاء مستخدم الأدمن

1. من الداشبورد: **Authentication → Users → Add user → Create new user**.
2. الإيميل: **`abdomekkawy86@gmail.com`** — لازم نفس الإيميل بالظبط
   (الكود بيتحقق منه في `src/lib/supabase.ts`).
3. كلمة السر: يحددها أحمد بنفسه (ولا تُسجَّل في أي ملف) — وفعّل
   **Auto Confirm User** عشان الدخول يشتغل فوراً من غير تأكيد إيميل.
4. الدخول للوحة التحكم من: `https://www.mekkawy-ismalia.store/admin`
   (أو رابط `vercel.app` قبل ربط الدومين).

### 4) مفاتيح Vercel

من Supabase Dashboard → **Project Settings → API**، انسخ:

- `NEXT_PUBLIC_SUPABASE_URL` — الـ Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` — مفتاح `anon public`
- `SUPABASE_SERVICE_ROLE_KEY` — مفتاح `service_role` (**سري — للسيرفر فقط**)

وحطهم في Vercel → Project `makawy-store` → **Settings → Environment
Variables** (الثلاثة على Production + Preview + Development)، وبعدين
**Deployments → ⋯ → Redeploy** لآخر deployment.

## طرق الدفع

بتتعرض على الموقع في: قسم «طرق الدفع» على الرئيسية، نموذج الطلب
(العميلة بتختار طريقة الدفع وبتتكتب في رسالة الواتساب، وبعد الإرسال
بيظهر لها تفاصيل الدفع مع زر نسخ وزر «ابعت صورة التحويل على واتساب»)،
صفحة المنتج، وقسم التواصل والفوتر.

- **إنستا باي:** `abdulrahmanmickawy`
- **فودافون كاش:** `01015138755`

القيم دي محفوظة في جدول `site_settings` (مفتاح `payment_methods`)
وتتعدل من لوحة التحكم → «إعدادات الدفع» — أي تعديل بيظهر فوراً على
الموقع. والقيم الثابتة في `src/lib/site.ts` (نفس القيم بالظبط) هي
الـ fallback لما الإعدادات لسه مش موجودة في قاعدة البيانات.

## النشر — GitHub + Vercel

- **الريبو:** `ahm3datti2-droid/makawy-store` (public، main).
- **Vercel:** project `makawy-store`، تيم `ahmed-8285`، Framework: Next.js
  (يُكتشف تلقائياً) — أي push على `main` بيعمل deploy تلقائي.
- **الدومين:** `www.mekkawy-ismalia.store` أساسي + apex يحوّل 308 لـ www.
  سجلات DNS في IT-PLUS: apex A @ → `216.198.79.1`، www CNAME →
  `e0723b2b17de5214.vercel-dns-017.com.`
- **ملحوظة عن الرفع:** `public/logo.jpg` ملف Binary — أداة الدفع
  (push_files) مبتدعمش ملفات binary، فلو اتمسح لازم يترفع من متصفح
  GitHub (Upload files) زي ما اتعمل أول مرة (كوميت 1556ffc).

## ملفات مهمة

- `supabase/migrations.sql` — كل قاعدة البيانات + الأقسام العشرة.
- `src/lib/store.ts` — قراءة المتجر من Supabase مع fallback ثابت.
- `src/lib/supabase.ts` — عميل المتصفح + إيميل الأدمن.
- `src/lib/supabase-server.ts` — عميل السيرفر + service-role + التحقق من الأدمن.
- `src/app/admin/` — لوحة التحكم (login / dashboard / products / categories).
- `src/app/api/admin/` — API routes المحمية (products / categories / stats / upload).
- `src/app/category/[slug]/page.tsx` — صفحة القسم بمنتجاتها.
- `src/app/product/[id]/page.tsx` — صفحة المنتج (معرض صور + سعر + واتساب).
