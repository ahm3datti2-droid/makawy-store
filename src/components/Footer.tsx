import Image from "next/image";
import Link from "next/link";
import {
  ADDRESS,
  FACEBOOK_URL,
  INSTAGRAM_URL,
  LINKTREE_URL,
  PHONE_DISPLAY,
  SLOGAN,
  STORE_NAME,
  whatsappGeneralUrl,
} from "@/lib/site";
import PaymentMethodsBlock from "@/components/PaymentMethodsBlock";

export default function Footer() {
  return (
    <footer className="bg-burgundy-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt={STORE_NAME}
              width={56}
              height={56}
              className="h-14 w-14 rounded-full object-cover ring-2 ring-brand-gold"
            />
            <div>
              <p className="text-xl font-extrabold">مكاوي</p>
              <p className="text-xs font-bold text-brand-gold">
                للمفروشات الاسماعيلية
              </p>
            </div>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-white/80">
            {SLOGAN} ❤️
            <br />
            مفروشات وملايات وبطاطين ومراتب — في الإسماعيلية.
          </p>
        </div>
        <div>
          <h3 className="text-sm font-extrabold tracking-wide text-brand-gold">
            روابط سريعة
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <Link href="#categories" className="transition hover:text-white">
                تشكيلاتنا
              </Link>
            </li>
            <li>
              <Link href="#why" className="transition hover:text-white">
                ليه مكاوي؟
              </Link>
            </li>
            <li>
              <Link href="#order" className="transition hover:text-white">
                اطلبي واتساب
              </Link>
            </li>
            <li>
              <Link href="#contact" className="transition hover:text-white">
                زورينا في المحل
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h3 className="text-sm font-extrabold tracking-wide text-brand-gold">
            تواصلي معانا
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-white/80">
            <li>
              <a href={`tel:+201281644468`} className="transition hover:text-white">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={whatsappGeneralUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                واتساب: {PHONE_DISPLAY}
              </a>
            </li>
            <li>
              <a
                href={FACEBOOK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                فيسبوك — 190 ألف متابع
              </a>
            </li>
            <li>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                إنستجرام @Mekawy.ismailia
              </a>
            </li>
            <li>
              <a
                href={LINKTREE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="transition hover:text-white"
              >
                linktr.ee/mekawy.ismailia
              </a>
            </li>
            <li className="pt-1 text-white/60">{ADDRESS}</li>
          </ul>
          <h3 className="mt-6 text-sm font-extrabold tracking-wide text-brand-gold">
            طرق الدفع
          </h3>
          <div className="mt-3">
            <PaymentMethodsBlock variant="compact" />
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/60">
        © {new Date().getFullYear()} {STORE_NAME} — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
