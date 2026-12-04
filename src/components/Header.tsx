"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  FACEBOOK_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  PHONE_DISPLAY,
  STORE_NAME,
  whatsappGeneralUrl,
} from "@/lib/site";
import { Icon } from "@/components/Icons";

const NAV = [
  { href: "#home", label: "الرئيسية" },
  { href: "#categories", label: "تشكيلاتنا" },
  { href: "#why", label: "ليه مكاوي" },
  { href: "#order", label: "اطلبي" },
];

/**
 * هيدر منظم من صفّين: شريط علوي رفيع (تليفون + مفتوح دائماً + إنستجرام)
 * وشريط رئيسي ثابت (لوجو + تنقّل + زر واتساب واحد).
 * الشريط العلوي بيختفي مع السكرول، والرئيسي بيفضل ثابت.
 */
export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* ===== الشريط العلوي الرفيع ===== */}
      <div className="bg-burgundy-dark text-xs text-white/85">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-1.5 md:px-8">
          <p className="flex items-center gap-3">
            <a href="tel:+201281644468" dir="ltr" className="font-bold text-white transition hover:text-brand-gold">
              {PHONE_DISPLAY}
            </a>
            <span className="text-white/40">|</span>
            <span className="font-bold">مفتوح دائماً</span>
          </p>
          <span className="hidden items-center gap-3 sm:flex">
            <a
              href={FACEBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="فيسبوك مكاوي"
              className="flex items-center gap-1.5 font-bold transition hover:text-brand-gold"
            >
              <Icon name="facebook" className="h-4 w-4" />
              فيسبوك
            </a>
            <span className="text-white/40">|</span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold transition hover:text-brand-gold"
              dir="ltr"
            >
              {INSTAGRAM_HANDLE}
            </a>
          </span>
        </div>
      </div>

      {/* ===== الشريط الرئيسي الثابت ===== */}
      <header className="sticky top-0 z-50 border-b border-burgundy/10 bg-cream/95 shadow-sm backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 md:px-8">
          <Link
            href="#home"
            className="flex shrink-0 items-center gap-3"
            aria-label={`${STORE_NAME} — الرئيسية`}
          >
            <Image
              src="/logo.jpg"
              alt={STORE_NAME}
              width={52}
              height={52}
              className="h-11 w-11 rounded-full object-cover ring-2 ring-brand-gold md:h-12 md:w-12"
              priority
            />
            <span className="leading-none">
              <span className="block text-xl font-black tracking-tight text-burgundy">
                مكاوي
              </span>
              <span className="mt-1 block text-[11px] font-bold text-brand-orange">
                للمفروشات الاسماعيلية
              </span>
            </span>
          </Link>

          <nav
            className="hidden items-center gap-6 lg:flex"
            aria-label="التنقل الرئيسي"
          >
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="text-sm font-bold text-ink/75 transition hover:text-burgundy"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={whatsappGeneralUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp-sm hidden sm:inline-flex"
            >
              واتساب
            </a>
            <button
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}
              className="flex h-10 w-10 items-center justify-center rounded-full text-burgundy ring-1 ring-burgundy/20 transition hover:bg-burgundy/5 lg:hidden"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="h-5 w-5" aria-hidden="true">
                {open ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 7h16M4 12h16M4 17h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* ===== قائمة الموبايل ===== */}
        {open && (
          <nav
            className="border-t border-burgundy/10 bg-cream px-4 py-3 lg:hidden"
            aria-label="قائمة الموبايل"
          >
            <ul className="space-y-1">
              {NAV.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-xl px-3 py-2.5 text-sm font-bold text-ink/80 transition hover:bg-burgundy/5 hover:text-burgundy"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={whatsappGeneralUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full"
                >
                  واتساب المحل
                </a>
              </li>
            </ul>
          </nav>
        )}
      </header>
    </>
  );
}
