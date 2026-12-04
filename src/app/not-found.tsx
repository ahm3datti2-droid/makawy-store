import Link from "next/link";
import { whatsappGeneralUrl } from "@/lib/site";

/** صفحة 404 مخصصة — بدل صفحة Next الافتراضية الفاضية. */
export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center md:py-28">
      <p className="text-6xl font-black text-burgundy">404</p>
      <h1 className="mt-4 text-2xl font-black text-burgundy md:text-3xl">
        الصفحة مش موجودة
      </h1>
      <p className="mx-auto mt-3 max-w-md leading-relaxed text-ink/70">
        يبدو إن الرابط اللي فتحته اتغير أو المنتج اتشال — ارجع للرئيسية وكمّل
        التصفح، أو اسألنا على واتساب.
      </p>
      <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
        <Link href="/" className="btn-primary">
          الرجوع للرئيسية
        </Link>
        <a
          href={whatsappGeneralUrl("أهلاً مكاوي، كنت بدوّر على منتج ومش لاقياه.")}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-whatsapp"
        >
          اسألي على واتساب
        </a>
      </div>
    </div>
  );
}
