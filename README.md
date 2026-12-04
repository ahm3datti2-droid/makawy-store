# مكاوي للمفروشات الاسماعيلية — الموقع الرسمي

الموقع الرسمي لمحل **مكاوي للمفروشات الاسماعيلية** — مفروشات وملايات
وبطاطين ومراتب ومخدات ومفروشات عرايس وأطفال.

- **الشعار:** «مكاوي للمفروشات اللي مدلع كل البنات» ❤️
- **التليفون / واتساب:** 01281644468 — [wa.me/201281644468](https://wa.me/201281644468)
- **العنوان:** شارع حسين حجازي أمام البنك العقاري خلف معرض القاضي
  للسيارات، الإسماعيلية — مفتوح دائماً، وبتخدم محافظة الإسماعيلية.
- **فيسبوك:** [صفحة مكاوي للمفروشات الاسماعيلية](https://www.facebook.com/100070195543577)
  — 190 ألف متابع، 4.4 مليون مشاهدة آخر 28 يوم.
- **إنستجرام:** [@Mekawy.ismailia](https://www.instagram.com/Mekawy.ismailia)
- **كل اللينكات:** [linktr.ee/mekawy.ismailia](https://linktr.ee/mekawy.ismailia)

**لا توجد أسعار منشورة** — السعر يُسأل عنه على واتساب. ولا توجد صور
منتجات مخترعة: الأقسام بلاطات بتدرجات وأيقونات فقط، واللوجو الحقيقي
للمحل هو الصورة الوحيدة في الموقع.

## التقنية

- Next.js 14 (App Router) + TypeScript + Tailwind CSS 3، عربي RTL،
  خط Cairo من Google Fonts، Mobile-first.
- صفحة واحدة: Hero + شريط إحصائيات + 6 أقسام + ليه مكاوي + نموذج طلب
  (يبني رسالة واتساب جاهزة — بدون باك-إند) + تواصل وعنوان + فوتر.
- SEO: عنوان ووصف عربي، Open Graph باللوجو، `robots.txt` و `sitemap.xml`.
- لا قاعدة بيانات ولا لوحة تحكم — عرض + طلب واتساب فقط.

## تشغيل محلي

```bash
npm install
npm run dev
# http://localhost:3000
```

## Build

```bash
npm run build
npm start
```

## النشر — GitHub + Vercel

الريبو المقترح: **`makawy-store`** تحت حساب GitHub **`ahm3datti2-droid`**،
و Vercel على تيم **`ahmed-8285`** (نفس حسابات باقي المشاريع).

### 1) إنشاء الريبو على GitHub (من المتصفح أولاً)

1. افتح github.com/new وسجّل دخول بحساب `ahm3datti2-droid`.
2. اسم الريبو: `makawy-store` — Public — بدون README ولا .gitignore ولا
   License (الكود جاهز محلياً).
3. بعد الإنشاء، تأكد أن تطبيق GitHub (Meta Muse AI) ما زال مختاراً لريبو
   `makawy-store` — إضافة ريبو جديد أحياناً تُسقط اختيار الريبو السابق،
   فراجع الإعدادات قبل الدفع.

### 2) الدفع من الجهاز

الدفع يتم عبر أداة GitHub الخاصة بـ Muse (لا توجد بيانات اعتماد Git محلية
على الجهاز، فلا تستخدم `git push` مباشرة). الملفات المرفوعة نص UTF-8
عادي — لا ترسل الملفات Base64. و `public/logo.jpg` ملف Binary: ارفعه من
متصفح GitHub بعد الدفع الأول (Upload files) إن لم ترفعه الأداة، لأنه
اللوجو المستخدم في الهيدر والهيرو والفوتر والـ favicon.

أو بالـ Git التقليدي إن كانت بيانات الاعتماد مضبوطة على جهازك:

```bash
cd ~/workspace/makawy-store
git init
git add .
git commit -m "Makawy store — initial site: Next.js showcase, WhatsApp orders, no prices"
git branch -M main
git remote add origin https://github.com/ahm3datti2-droid/makawy-store.git
git push -u origin main
```

### 3) الاستيراد في Vercel

1. افتح Vercel على تيم `ahmed-8285` → Add New → Project → Import من
   `ahm3datti2-droid/makawy-store`.
2. Framework: Next.js (يُكتشف تلقائياً) — لا توجد متغيرات بيئة مطلوبة.
3. Deploy، ثم افتح رابط `*.vercel.app` وتأكد أن الرئيسية تعمل واللوجو
   ظاهر وزر واتساب بيفتح الشات.

### 4) ربط الدومين (اختياري)

في Vercel → Project → Settings → Domains: أضف الدومين (مثلاً
`makawy-ismailia.store` و `www.makawy-ismailia.store`) واتبع تعليمات
DNS عند مسجّل الدومين. بعد الربط، حدّث `SITE_URL` في
`src/lib/site.ts` ليعكس الدومين النهائي وأعد النشر.
