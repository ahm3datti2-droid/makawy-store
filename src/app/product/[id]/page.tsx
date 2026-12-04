import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStoreProduct, getStoreCategory, getRelatedProducts } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { STORE_NAME } from "@/lib/site";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { id: string };
}): Promise<Metadata> {
  const product = await getStoreProduct(params.id);
  if (!product) return { title: `المنتج غير موجود | ${STORE_NAME}` };
  return {
    title: `${product.name} | ${STORE_NAME}`,
    description: product.description || `${product.name} — الطلب عبر واتساب 01281644468.`,
    openGraph: {
      title: `${product.name} | ${STORE_NAME}`,
      description: product.description,
      images: [{ url: product.images?.[0] ?? "/logo.jpg", alt: product.name }],
    },
  };
}

export default async function ProductPage({ params }: { params: { id: string } }) {
  const product = await getStoreProduct(params.id);
  if (!product) notFound();
  const category = await getStoreCategory(product.categorySlug);
  const related = await getRelatedProducts(product);
  const hasDiscount =
    product.price !== null &&
    product.price !== undefined &&
    product.oldPrice !== null &&
    product.oldPrice !== undefined &&
    product.oldPrice > product.price;
  const discountPct = hasDiscount
    ? Math.round((1 - product.price! / product.oldPrice!) * 100)
    : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 md:px-8 md:py-14">
      <nav className="flex items-center gap-2 text-xs font-bold text-ink/50" aria-label="مسار التنقل">
        <Link href="/" className="transition hover:text-burgundy">
          الرئيسية
        </Link>
        {category && (
          <>
            <span aria-hidden="true">/</span>
            <Link href={`/category/${category.slug}`} className="transition hover:text-burgundy">
              {category.name}
            </Link>
          </>
        )}
        <span aria-hidden="true">/</span>
        <span className="text-burgundy">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          <div className="flex flex-wrap items-center gap-2">
            {category && (
              <Link
                href={`/category/${category.slug}`}
                className="rounded-full bg-creamdark px-3 py-1 text-xs font-extrabold text-brand-orange transition hover:bg-burgundy hover:text-white"
              >
                {category.name}
              </Link>
            )}
            {product.isFeatured && (
              <span className="rounded-full bg-brand-gold px-3 py-1 text-[11px] font-black text-burgundy-dark">
                منتج مميز
              </span>
            )}
            {hasDiscount && (
              <span className="rounded-full bg-brand-gold px-3 py-1 text-[11px] font-black text-burgundy-dark">
                خصم {discountPct}%
              </span>
            )}
          </div>
          <h1 className="mt-4 text-3xl font-black leading-snug text-burgundy md:text-4xl">
            {product.name}
          </h1>
          {product.description && (
            <p className="mt-5 leading-relaxed text-ink/80">{product.description}</p>
          )}

          <div className="mt-8 border-t border-burgundy/10 pt-6">
            {product.price !== null && product.price !== undefined ? (
              <p className="text-3xl font-black text-burgundy">
                {formatPrice(product.price)}
                {product.oldPrice ? (
                  <span className="mr-3 text-lg font-normal text-ink/40 line-through">
                    {formatPrice(product.oldPrice)}
                  </span>
                ) : null}
              </p>
            ) : (
              <>
                <p className="text-2xl font-black text-burgundy">السعر عبر واتساب</p>
                <p className="mt-1 text-sm text-ink/60">
                  السعر مش منشور — اسألي على واتساب وهتعرفي السعر وتأكيد التوفر فوراً.
                </p>
              </>
            )}
          </div>

          <Link
            href={`/?product=${encodeURIComponent(product.name)}${
              category ? `&category=${encodeURIComponent(category.name)}` : ""
            }#order`}
            className="btn-whatsapp mt-6 w-full"
          >
            اطلبي دلوقتي
          </Link>
          <p className="mt-3 text-center text-xs text-ink/50">
            هتملي بياناتك (الاسم والرقم والعنوان وطريقة الدفع) وبعدين الطلب
            يتبعت واتساب للمحل — وممكن ترفقي صورة الإيصال معاه.
          </p>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 border-t border-burgundy/10 pt-10">
          <span className="eyebrow text-brand-orange">كمّلي التسوق</span>
          <h2 className="mt-4 text-2xl font-black text-burgundy md:text-3xl">
            منتجات مشابهة
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
