"use client";

import { useState } from "react";
import Image from "next/image";
import { Icon } from "@/components/Icons";

/** معرض صور المنتج — الصورة الرئيسية + مصغّرات قابلة للنقر. */
export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [selected, setSelected] = useState(0);
  if (!images || images.length === 0) {
    return (
      <div>
        <div className="flex aspect-square items-center justify-center rounded-3xl bg-gradient-to-br from-burgundy to-[#A4133C] text-white shadow-lg">
          <span className="rounded-full bg-white/20 p-8 backdrop-blur-sm">
            <Icon name="layers" className="h-20 w-20" />
          </span>
        </div>
        <p className="mt-3 text-center text-xs text-ink/50">
          الصور الحقيقية للمنتج بتتضاف من لوحة التحكم.
        </p>
      </div>
    );
  }
  const main = images[selected] ?? images[0];
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-creamdark shadow-lg ring-1 ring-burgundy/10">
        <Image
          src={main}
          alt={name}
          fill
          className="object-contain"
          sizes="(max-width: 768px) 100vw, 50vw"
          priority
        />
      </div>
      {images.length > 1 && (
        <div className="mt-3 grid grid-cols-4 gap-2">
          {images.map((url, i) => (
            <button
              key={url}
              type="button"
              onClick={() => setSelected(i)}
              aria-label={`صورة ${i + 1}`}
              className={`relative aspect-square overflow-hidden rounded-xl bg-creamdark ring-2 transition ${
                i === selected ? "ring-burgundy" : "ring-transparent hover:ring-brand-gold"
              }`}
            >
              <Image
                src={url}
                alt={`${name} — صورة ${i + 1}`}
                fill
                className="object-contain"
                sizes="120px"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
