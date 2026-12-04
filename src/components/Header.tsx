import Image from "next/image";
import Link from "next/link";
import { STORE_NAME, whatsappGeneralUrl } from "@/lib/site";

const NAV = [
  { href: "#home", label: "الرئيسية" },
  { href: "#categories", label: "تشكيلاتنا" },
  { href: "#why", label: "ليه مكاوي" },
  { href: "#order", label: "اطلبي" },
  { href: "#payment", label: "الدفع" },
  { href: "#contact", label: "تواصل" },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-burgundy/10 bg-cream/95 shadow-sm backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
        <Link
          href="#home"
          className="flex items-center gap-3"
          aria-label={`${STORE_NAME} — الرئيسية`}
        >
          <Image
            src="/logo.jpg"
            alt={STORE_NAME}
            width={52}
            height={52}
            className="h-12 w-12 rounded-full object-cover ring-2 ring-brand-gold"
            priority
          />
          <span className="leading-none">
            <span className="block text-lg font-extrabold tracking-tight text-burgundy md:text-xl">
              مكاوي
            </span>
            <span className="mt-1 block text-[10px] font-bold tracking-[0.14em] text-brand-orange">
              للمفروشات الاسماعيلية
            </span>
          </span>
        </Link>
        <nav
          className="hidden items-center gap-7 lg:flex"
          aria-label="التنقل الرئيسي"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm font-bold text-ink/80 transition hover:text-burgundy"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <a
          href={whatsappGeneralUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white shadow-md transition hover:bg-[#1DA851] hover:shadow-lg"
        >
          واتساب
        </a>
      </div>
      <nav
        className="flex gap-6 overflow-x-auto border-t border-burgundy/10 px-4 py-2.5 lg:hidden"
        aria-label="التنقل على الموبايل"
      >
        {NAV.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="whitespace-nowrap text-xs font-bold text-ink/70"
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
