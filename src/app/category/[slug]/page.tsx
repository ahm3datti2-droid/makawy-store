import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStoreCategory, getStoreProductsInCategory } from "@/lib/store";
import ProductCard from "@/components/ProductCard";
import { STORE_NAME, whatsappCategoryUrl } from "@/lib/site";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const cat = await getStoreCategory(params.slug);
  if (!cat) return { title: `القسم غير موجود | ${STORE_NAME}` };
  return {
    title: `${cat.name} | ${STORE_NAME}`,
    description: `${cat.name} — ${cat.line} الطلب عبر واتساب 01281644468.`,
  };
}

/** عدد المنتجات بالعربي: منتج واحد / منتجان / N منتجات / N منتج */
function countLabel(n: number): string {
  if (n === 1) return "منتج واحد";
  if (n === 2) return "منتجان";
  if (n >= 3 && n <= 10) return `${n} منتجات`;
  return `${n} منتج`;
}

export default async function CategoryPage({ params }: { params: { slug: string } }) {
  const cat = await getStoreCategory(params.slug);
  if (!cat) notFound();
  const products = await getStoreProductsInCategory(cat.slug);

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
      <nav className="flex items-center gap-2 text-xs font-bold text-ink/50" aria-label="مسار التنقل">
        <Link href="/" className="transition hover:text-burgundy">
          الرئيسية
        </Link>
        <span aria-hidden="true">/</span>
        <Link href="/#categories" className="transition hover:text-burgundy">
          تشكيلاتنا
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-burgundy">{cat.name}</span>
      </nav>

      {cat.imageUrl ? (
        <>
          <div className="relative mt-8 h-44 overflow-hidden rounded-3xl md:h-60">
            <Image
              src={cat.imageUrl}
              alt={cat.name}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 1280px"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/15 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-5 md:p-6">
              <span className="eyebrow text-brand-gold">تشكيلاتنا</span>
              <h1 className="mt-2 text-3xl font-black text-white md:text-4xl">
                {cat.name}
              </h1>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
            <p className="max-w-2xl leading-relaxed text-ink/70">{cat.line}</p>
            <span className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-burgundy shadow-sm ring-1 ring-burgundy/10">
              {countLabel(products.length)}
            </span>
          </div>
        </>
      ) : (
        <div className="mt-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow text-brand-orange">تشكيلاتنا</span>
            <h1 className="mt-4 text-4xl font-black text-burgundy md:text-5xl">
              {cat.name}
            </h1>
            <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">{cat.line}</p>
          </div>
          <span className="rounded-full bg-white px-4 py-2 text-sm font-extrabold text-burgundy shadow-sm ring-1 ring-burgundy/10">
            {countLabel(products.length)}
          </span>
        </div>
      )}

      {products.length === 0 ? (
        <div className="mt-12 rounded-3xl border-2 border-dashed border-burgundy/25 bg-white p-10 text-center shadow-sm md:p-14">
          <p className="text-2xl font-black text-burgundy">تشكيلة جديدة قريباً</p>
          <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink/70">
            لسه بنجهّز تشكيلة «{cat.name}» — اسألي على واتساب عن المتاح
            دلوقتي والأسعار، وهنرد عليكي فوراً.
          </p>
          <a
            href={whatsappCategoryUrl(cat.name)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp mt-8"
          >
            اسألي على واتساب
          </a>
        </div>
      ) : (
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
