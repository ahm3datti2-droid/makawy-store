import Image from "next/image";
import Link from "next/link";
import type { PublicProduct } from "@/lib/store";
import { formatPrice } from "@/lib/format";
import { whatsappProductUrl } from "@/lib/site";
import { Icon } from "@/components/Icons";

/**
 * بطاقة منتج — صورة حقيقية من الأدمن، أو بلاطة بتدرج لو مفيش صور.
 * السعر الحقيقي اللي دخّله الأدمن فقط؛ لو مفيش سعر: «السعر عبر واتساب».
 */
export default function ProductCard({ product }: { product: PublicProduct }) {
  const image = product.images?.[0];
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-md ring-1 ring-burgundy/10 transition hover:-translate-y-1 hover:shadow-xl">
      <Link href={`/product/${product.id}`} className="block">
        {image ? (
          <div className="relative h-56 w-full bg-creamdark">
            <Image
              src={image}
              alt={product.name}
              fill
              className="object-contain"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            />
          </div>
        ) : (
          <div className="flex h-56 items-center justify-center bg-gradient-to-br from-burgundy to-[#A4133C] text-white">
            <span className="rounded-full bg-white/20 p-5 backdrop-blur-sm">
              <Icon name="layers" className="h-12 w-12" />
            </span>
          </div>
        )}
      </Link>
      <div className="flex flex-1 flex-col p-5">
        <Link href={`/product/${product.id}`}>
          <h3 className="text-lg font-extrabold text-burgundy transition group-hover:text-brand-orange">
            {product.name}
          </h3>
        </Link>
        {product.description && (
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-ink/70">
            {product.description}
          </p>
        )}
        <p className="mt-3 text-xl font-black text-burgundy">
          {formatPrice(product.price)}
          {product.oldPrice !== null && product.oldPrice !== undefined && (
            <span className="mr-2 text-sm font-normal text-ink/40 line-through">
              {formatPrice(product.oldPrice)}
            </span>
          )}
        </p>
        <div className="mt-4 flex flex-1 items-end gap-2">
          <a
            href={whatsappProductUrl(product.name, product.price)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 rounded-full bg-[#25D366] px-4 py-2.5 text-center text-sm font-extrabold text-white shadow transition hover:bg-[#1DA851]"
          >
            اطلبي واتساب
          </a>
          <Link
            href={`/product/${product.id}`}
            className="rounded-full border-2 border-burgundy px-4 py-2.5 text-sm font-extrabold text-burgundy transition hover:bg-burgundy hover:text-white"
          >
            التفاصيل
          </Link>
        </div>
      </div>
    </article>
  );
}
