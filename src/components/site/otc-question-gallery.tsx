"use client";

import { useState } from "react";
import { MessageSquareText } from "lucide-react";

import type { OtcFlipCard } from "@/lib/ptti-data";
import { cn } from "@/lib/utils";

type OtcQuestionGalleryProps = {
  items: readonly OtcFlipCard[];
};

export function OtcQuestionGallery({ items }: OtcQuestionGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeItem = items[activeIndex];

  if (!items.length) {
    return null;
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[0.92fr_1.08fr]">
      <div className="rounded-[1.75rem] border border-brand/12 bg-white p-4 shadow-[0_18px_44px_rgba(16,34,32,0.06)] sm:p-5">
        <p className="px-2 text-xs font-black uppercase tracking-[0.24em] text-brand">
          Soalan OTC
        </p>
        <div className="mt-4 space-y-3">
          {items.map((item, index) => {
            const isActive = index === activeIndex;

            return (
              <button
                key={item.title}
                type="button"
                onClick={() => setActiveIndex(index)}
                className={cn(
                  "flex w-full items-start gap-4 rounded-[1.35rem] border px-4 py-4 text-left transition-all duration-200",
                  isActive
                    ? "border-brand bg-brand/10 shadow-[0_12px_24px_rgba(19,236,218,0.16)]"
                    : "border-brand/10 bg-background hover:border-brand/30 hover:bg-white",
                )}
              >
                <span
                  className={cn(
                    "flex size-9 shrink-0 items-center justify-center rounded-full text-sm font-black",
                    isActive
                      ? "bg-brand text-night"
                      : "bg-night text-white",
                  )}
                >
                  {index + 1}
                </span>
                <div className="space-y-1">
                  <p className="text-base font-black leading-6 tracking-tight text-night">
                    {item.title}
                  </p>
                  <p className="text-sm leading-6 text-muted-foreground">
                    Klik untuk baca jawapan.
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <div className="relative rounded-[1.9rem] border border-night/12 bg-night p-6 text-white shadow-[0_22px_54px_rgba(16,34,32,0.18)] sm:p-7">
        <div className="pointer-events-none absolute inset-x-8 top-0 h-px bg-white/20" />
        <div className="absolute -left-2 top-8 hidden h-6 w-6 rotate-45 rounded-[0.6rem] border border-night/12 bg-night lg:block" />
        <div className="flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl bg-white/10 text-brand">
            <MessageSquareText className="size-5" />
          </div>
          <div>
            <p className="text-xs font-black uppercase tracking-[0.22em] text-brand">
              Jawapan
            </p>
            <p className="text-sm text-white/70">
              Pilih soalan untuk baca penerangan penuh.
            </p>
          </div>
        </div>

        <div className="mt-6 rounded-[1.5rem] bg-white/8 p-5 ring-1 ring-white/10 backdrop-blur-sm sm:p-6">
          <p className="text-2xl font-black leading-tight tracking-tight">
            {activeItem.title}
          </p>
          <p className="mt-4 text-sm leading-7 text-white/82 sm:text-base">
            {activeItem.description}
          </p>

          {activeItem.points?.length ? (
            <div className="mt-5 rounded-[1.25rem] bg-white/7 p-4">
              <p className="text-xs font-black uppercase tracking-[0.2em] text-brand">
                Siapa sesuai?
              </p>
              <ul className="mt-3 space-y-2 text-sm leading-6 text-white/86 sm:text-base">
                {activeItem.points.map((point) => (
                  <li key={point} className="flex items-start gap-3">
                    <span className="mt-2 size-2 shrink-0 rounded-full bg-brand" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}
