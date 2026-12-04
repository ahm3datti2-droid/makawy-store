import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getStoreProduct, getStoreCategory, getRelatedProducts } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { STORE_NAME, whatsappProductUrl } from "@/lib/site";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import PaymentMethodsBlock from "@/components/PaymentMethodsBlock";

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

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 md:px-8">
      <nav className="text-xs text-ink/50" aria-label="مسار التنقل">
        <Link href="/" className="hover:underline">
          الرئيسية
        </Link>
        {category && (
          <>
            {" / "}
            <Link href={`/category/${category.slug}`} className="hover:underline">
              {category.name}
            </Link>
          </>
        )}
        {" / "}
        <span className="font-bold text-ink">{product.name}</span>
      </nav>

      <div className="mt-8 grid gap-10 md:grid-cols-2 md:gap-16">
        <ProductGallery images={product.images} name={product.name} />
        <div>
          {product.isFeatured && (
            <span className="rounded-full bg-brand-gold px-3 py-1 text-[11px] font-black text-burgundy-dark">
              منتج مميز
            </span>
          )}
          <h1 className="mt-4 text-3xl font-black text-burgundy md:text-4xl">
            {product.name}
          </h1>
          <p className="mt-2 text-sm text-ink/60">
            {category?.name ?? ""}
          </p>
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

          <a
            href={whatsappProductUrl(product.name, product.price)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 block rounded-full bg-[#25D366] px-6 py-4 text-center text-base font-extrabold text-white shadow-lg transition hover:bg-[#1DA851]"
          >
            اطلبي عبر واتساب — {product.name}
          </a>
          <p className="mt-3 text-center text-xs text-ink/50">
            الرسالة هتوصل جاهزة باسم المنتج وسعره — زوّدي أي سؤال قبل الإرسال.
          </p>

          <div className="mt-8 border-t border-burgundy/10 pt-6">
            <h2 className="text-sm font-extrabold text-burgundy">طرق الدفع</h2>
            <p className="mt-1 text-xs leading-relaxed text-ink/60">
              حوّلي على إنستا باي أو فودافون كاش، وبعدين ابعتي صورة التحويل
              على واتساب لتأكيد طلبك.
            </p>
            <div className="mt-3">
              <PaymentMethodsBlock variant="compact" />
            </div>
          </div>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-20 border-t border-burgundy/10 pt-10">
          <h2 className="text-2xl font-black text-burgundy">منتجات مشابهة</h2>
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
