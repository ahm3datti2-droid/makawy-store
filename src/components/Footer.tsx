import Image from "next/image";
import Link from "next/link";
import {
  ADDRESS,
  FACEBOOK_URL,
  HOURS,
  INSTAGRAM_URL,
  LINKTREE_URL,
  PHONE_DISPLAY,
  STORE_NAME,
} from "@/lib/site";
import { Icon } from "@/components/Icons";

/**
 * فوتر متجر مدمج: علامة + روابط سريعة + تواصل + سوشيال،
 * ثم سطر دفع واحد (أسماء الطرق فقط، بلا أرقام) وحقوق النشر.
 * بلا أي روابط واتساب وبلا تكرار لأي بلوك.
 */
export default function Footer() {
  return (
    <footer className="bg-burgundy-dark text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_0.8fr_1.1fr_0.9fr] md:px-8">
        <div>
          <div className="flex items-center gap-3">
            <Image
              src="/logo.jpg"
              alt={STORE_NAME}
              width={48}
              height={48}
              className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-gold"
            />
            <div>
              <p className="text-xl font-black leading-none">مكاوي</p>
              <p className="mt-1 text-xs font-bold text-brand-gold">
                للمفروشات الاسماعيلية
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/70">
            مفروشات وملايات وبطاطين وكوفرتات — بخامات أصلية، في الإسماعيلية.
          </p>
        </div>

        <nav aria-label="روابط سريعة">
          <h3 className="text-sm font-extrabold tracking-wide text-brand-gold">
            روابط سريعة
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li>
              <Link href="#categories" className="transition hover:text-white">
                تشكيلاتنا
              </Link>
            </li>
            <li>
              <Link href="#featured" className="transition hover:text-white">
                منتجات مميزة
              </Link>
            </li>
            <li>
              <Link href="#why" className="transition hover:text-white">
                ليه مكاوي؟
              </Link>
            </li>
            <li>
              <Link href="#contact" className="transition hover:text-white">
                تواصل معانا
              </Link>
            </li>
          </ul>
        </nav>

        <div>
          <h3 className="text-sm font-extrabold tracking-wide text-brand-gold">
            تواصل معانا
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-white/80">
            <li>
              <a href="tel:+201281644468" dir="ltr" className="font-bold text-white transition hover:text-brand-gold">
                {PHONE_DISPLAY}
              </a>
            </li>
            <li className="leading-relaxed">{ADDRESS}</li>
            <li>{HOURS} — بتخدم محافظة الإسماعيلية</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-extrabold tracking-wide text-brand-gold">
            تابعينا
          </h3>
          <div className="mt-4 flex items-center gap-2">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="فيسبوك مكاوي"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-gold hover:text-burgundy-dark"
            >
              <Icon name="facebook" className="h-5 w-5" />
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="إنستجرام مكاوي"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-brand-gold hover:text-burgundy-dark"
            >
              <Icon name="instagram" className="h-5 w-5" />
            </a>
          </div>
          <a
            href={LINKTREE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 inline-block text-sm font-bold text-white/80 transition hover:text-white"
            dir="ltr"
          >
            linktr.ee/mekawy.ismailia
          </a>
          <p className="mt-2 text-xs text-white/60">فيسبوك — 190 ألف متابع</p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-3 text-center text-xs font-bold text-white/60 md:px-8">
          الدفع عبر إنستا باي وفودافون كاش
        </p>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {STORE_NAME} — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
