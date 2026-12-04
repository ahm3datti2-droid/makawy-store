-- ============================================================
--  مكاوي للمفروشات الاسماعيلية — قاعدة البيانات (Supabase / Postgres)
--  شغّل هذا الملف في Supabase Dashboard → SQL Editor → New query
--  (الملف مزروع فيه الأقسام العشرة — المنتجات تبدأ فاضية
--   والأدمن بيضيفها من لوحة التحكم /admin)
-- ============================================================

-- ---------- الأقسام ----------
create table if not exists public.categories (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  slug text not null unique,
  description text not null default '',
  image_url text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

-- ---------- المنتجات ----------
create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references public.categories (id) on delete restrict,
  name text not null,
  description text not null default '',
  price numeric(12,2), -- NULL = "السعر عبر واتساب"
  old_price numeric(12,2), -- اختياري: سعر قبل الخصم (لازم يكون أكبر من price)
  images text[] not null default '{}', -- روابط صور من bucket product-images
  is_available boolean not null default true,
  is_featured boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint old_price_gt_price check (old_price is null or price is null or old_price > price),
  constraint price_non_negative check (price is null or price >= 0),
  constraint old_price_non_negative check (old_price is null or old_price >= 0)
);

-- ---------- إعدادات الموقع (key/value — منها طرق الدفع) ----------
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

-- طرق الدفع الافتراضية (القيم كما حددها أحمد بالظبط)
insert into public.site_settings (key, value) values
  ('payment_methods', '{"instapay": "abdulrahmanmickawy", "vodafone_cash": "01015138755"}'::jsonb)
on conflict (key) do nothing;

-- ---------- فهارس ----------
create index if not exists products_category_idx on public.products (category_id);
create index if not exists products_featured_idx on public.products (is_featured);
create index if not exists categories_slug_idx on public.categories (slug);

-- ---------- تحديث updated_at تلقائياً ----------
create or replace function public.set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists products_updated_at on public.products;
create trigger products_updated_at before update on public.products
  for each row execute function public.set_updated_at();
drop trigger if exists site_settings_updated_at on public.site_settings;
create trigger site_settings_updated_at before update on public.site_settings
  for each row execute function public.set_updated_at();

-- ---------- زرع الأقسام العشرة (بدون منتجات — الأقسام تبدأ فاضية) ----------
insert into public.categories (name, slug, description, sort_order) values
  ('البطاطين', 'blankets', 'بطاطين دافية بأوزان وألوان مختلفة لكل بيت', 1),
  ('اللحاف', 'duvet', 'لحاف ناعم ومريح لنومة أحلى', 2),
  ('الملايات', 'sheets', 'ملايات قطن ومفارش بألوان وخامات تليق بغرفتك', 3),
  ('الفوط والوبريات', 'towels', 'فوط ناعمة وبشاكير ووبريات بألوان مبهجة للبيت كله', 4),
  ('الكوفرتات', 'coverlets', 'كوفرتات شيك تكمّل شكل أوضتك', 5),
  ('الدفايات', 'heaters', 'دفايات شتا تدفيكي وتدفي بيتك', 6),
  ('بديل السجاد', 'carpet-alternative', 'بديل سجاد عملي وأنيق لكل ركن في البيت', 7),
  ('مفرش قطيفه', 'velvet-spread', 'مفارش قطيفة فاخرة بملمس ناعم وشكل راقي', 8),
  ('مفارش الزينه للعرايس', 'bridal-spreads', 'مفارش زينة مميزة لتجهيز العروسة — ليوم مميز', 9),
  ('كفر أنتريه', 'sofa-cover', 'كفر أنتريه يحافظ على أنتريهك ويجدّد شكله', 10)
on conflict (slug) do nothing;

-- ============================================================
--  Row Level Security (RLS)
--  قراءة عامة للجميع — الكتابة للمستخدمين المسجّلين فقط.
--  ملحوظة: كود الموقع بيكتب من السيرفر بـ service-role وبعد
--  التحقق من إيميل الأدمن في كل API route، وسياسات RLS دي
--  طبقة حماية إضافية لو حد حاول من المتصفح.
-- ============================================================
alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.site_settings enable row level security;

-- قراءة عامة للأقسام والمنتجات (الموقع العام)
drop policy if exists "public read categories" on public.categories;
create policy "public read categories" on public.categories
  for select using (true);
drop policy if exists "public read products" on public.products;
create policy "public read products" on public.products
  for select using (true);

-- قراءة عامة لإعدادات الموقع (طرق الدفع بتظهر للزوار)
drop policy if exists "public read site_settings" on public.site_settings;
create policy "public read site_settings" on public.site_settings
  for select using (true);

-- الكتابة للمستخدمين المسجّلين فقط
drop policy if exists "authenticated write categories" on public.categories;
create policy "authenticated write categories" on public.categories
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
drop policy if exists "authenticated write products" on public.products;
create policy "authenticated write products" on public.products
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');
drop policy if exists "authenticated write site_settings" on public.site_settings;
create policy "authenticated write site_settings" on public.site_settings
  for all using (auth.role() = 'authenticated')
  with check (auth.role() = 'authenticated');

-- ============================================================
--  Storage: bucket صور المنتجات (قراءة عامة)
--  لو الـ bucket موجود أصلاً السطر ده مش هيعمل حاجة
-- ============================================================
insert into storage.buckets (id, name, public)
values ('product-images', 'product-images', true)
on conflict (id) do nothing;

drop policy if exists "public read product images" on storage.objects;
create policy "public read product images" on storage.objects
  for select using (bucket_id = 'product-images');

drop policy if exists "authenticated write product images" on storage.objects;
create policy "authenticated write product images" on storage.objects
  for all using (
    bucket_id = 'product-images'
    and auth.role() = 'authenticated'
  )
  with check (
    bucket_id = 'product-images'
    and auth.role() = 'authenticated'
  );

-- ============================================================
--  منح الصلاحيات على الجداول (GRANTS)
--  مهم: RLS لوحده لا يكفي — الجداول المنشأة بـ SQL خام لا تأخذ
--  منحاً تلقائية، فبدون هذه الأسطر يرجع خطأ 42501
--  "permission denied" حتى مع وجود السياسات.
--  الكتابة تظل مقيدة بسياسات RLS (مسجّلين فقط).
-- ============================================================
grant select on public.categories, public.products, public.site_settings to anon, authenticated;
grant select, insert, update, delete on public.categories, public.products, public.site_settings to authenticated;
grant all on all tables in schema public to service_role;
grant all on all sequences in schema public to service_role;
alter default privileges in schema public grant select on tables to anon, authenticated;
alter default privileges in schema public grant select, insert, update, delete on tables to authenticated;
alter default privileges in schema public grant all on tables to service_role;
