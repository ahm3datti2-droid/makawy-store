import Image from "next/image";
import Link from "next/link";
import type { PublicProduct } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { whatsappProductUrl } from "@/lib/site";

/**
 * بطاقة منتج على نمط المتاجر: صورة كبيرة فوق، شارة خصم %
 * (لما الأدمن يدخل سعر قديم أكبر من السعر)، الاسم، السعر بالجنيه
 * وتحته القديم مشطوب، وزر طلب واحد على واتساب.
 * السعر الحقيقي اللي دخّله الأدمن فقط؛ لو مفيش سعر: «السعر عبر واتساب».
 * لا توجد مقاسات/متغيرات في بيانات المنتج، فلا تُعرض أي شرائح مخترعة.
 */
export default function ProductCard({ product }: { product: PublicProduct }) {
  const image = product.images?.[0];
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
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-burgundy/10 transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/product/${product.id}`} className="relative block" aria-label={product.name}>
        {image ? (
          <div className="relative aspect-square w-full bg-creamdark">
            <Image
              src={image}
              alt={product.name}
              fill
              className="object-contain transition duration-300 group-hover:scale-[1.03]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>
        ) : (
          <div className="flex aspect-square items-center justify-center bg-gradient-to-br from-burgundy to-[#A4133C]">
            <span className="text-7xl font-black text-white/90">
              {product.name.trim().charAt(0)}
            </span>
          </div>
        )}
        {hasDiscount && (
          <span className="absolute right-3 top-3 rounded-full bg-brand-gold px-3 py-1 text-xs font-black text-burgundy-dark shadow-md">
            خصم {discountPct}%
          </span>
        )}
        {product.isFeatured && (
          <span className="absolute left-3 top-3 rounded-full bg-burgundy px-3 py-1 text-[11px] font-black text-white shadow-md">
            مميز
          </span>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <Link href={`/product/${product.id}`}>
          <h3 className="line-clamp-2 min-h-[3.25rem] text-base font-extrabold leading-snug text-burgundy transition group-hover:text-brand-orange">
            {product.name}
          </h3>
        </Link>
        <p className="mt-3 text-xl font-black text-burgundy">
          {formatPrice(product.price)}
          {product.oldPrice !== null && product.oldPrice !== undefined && (
            <span className="mr-2 text-sm font-normal text-ink/40 line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </p>
        <div className="mt-4 flex flex-1 items-end">
          <a
            href={whatsappProductUrl(product.name, product.price)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp-sm w-full py-3 text-sm"
          >
            اطلبي واتساب
          </a>
        </div>
      </div>
    </article>
  );
}
