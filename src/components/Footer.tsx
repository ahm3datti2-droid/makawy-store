import Image from "next/image";
import { ADDRESS, MAPS_URL, STORE_NAME } from "@/lib/site";
import { Icon } from "@/components/Icons";

/**
 * فوتر مينيمال: اللوجو + سطر صغير بأيقونة لوكيشن والعنوان فقط،
 * ثم حقوق النشر. بلا روابط سوشيال وبلا سطر دفع وبلا أي بلوكات.
 */
export default function Footer() {
  return (
    <footer className="bg-burgundy-dark text-white">
      <div className="mx-auto max-w-7xl px-4 py-8 text-center md:px-8">
        <div className="flex items-center justify-center gap-3">
          <Image
            src="/logo.jpg"
            alt={STORE_NAME}
            width={40}
            height={40}
            className="h-10 w-10 rounded-full object-cover ring-2 ring-brand-gold"
          />
          <p className="text-lg font-black leading-none">مكاوي</p>
        </div>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-xs leading-relaxed text-white/70">
          <a
            href={MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="موقع المحل على خرائط جوجل"
            className="shrink-0 text-brand-gold transition hover:text-white"
          >
            <Icon name="pin" className="h-4 w-4" />
          </a>
          <span>{ADDRESS}</span>
        </p>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-white/50">
        © {new Date().getFullYear()} {STORE_NAME} — جميع الحقوق محفوظة
      </div>
    </footer>
  );
}
