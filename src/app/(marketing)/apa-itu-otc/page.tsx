import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { OtcQuestionGallery } from "@/components/site/otc-question-gallery";
import { pillButtonClass } from "@/lib/link-styles";
import { levels, otcFlipCards, programs, siteConfig } from "@/lib/ptti-data";

export default function ApaItuOtcPage() {
  const [otcProgram] = programs;

  return (
    <div className="space-y-20 pb-24">
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-6 overflow-hidden rounded-[2rem] border border-brand/12 bg-white p-4 shadow-[0_24px_64px_rgba(16,34,32,0.08)] lg:grid-cols-[1fr_1fr] lg:p-6">
          <div className="relative min-h-[320px] overflow-hidden rounded-[1.5rem]">
            <Image
              src={otcProgram.image}
              alt={otcProgram.title}
              fill
              unoptimized
              sizes="(min-width: 1024px) 46vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-2 py-4 md:px-4">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
              Apa itu OTC?
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-night md:text-6xl">
              {otcProgram.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {siteConfig.description} This page keeps the exact OTC emphasis
              from the original PTTI site while presenting it in a cleaner
              layout and using the real non-promotional OTC imagery.
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <a
                href={otcProgram.href}
                target="_blank"
                rel="noreferrer"
                className={pillButtonClass("brand")}
              >
                Join OTC
                <ArrowRight className="size-4" />
              </a>
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className={pillButtonClass("outline")}
              >
                {siteConfig.whatsappLabel}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
            Available Levels
          </p>
          <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
            OTC coverage across the same forms shown on the live site
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {levels.map((level) => (
            <div
              key={level.id}
              className="rounded-[1.5rem] border border-brand/12 bg-white p-5"
            >
              <p className="text-lg font-black tracking-tight text-night">
                {level.label}
              </p>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {level.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
            OTC Gallery
          </p>
          <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
            Klik soalan dan baca jawapan penuh
          </h2>
          <p className="max-w-3xl text-base leading-8 text-muted-foreground">
            Senarai ini dibuat lebih ringkas supaya pengguna hanya perlu klik
            soalan dan terus baca jawapan dalam message box.
          </p>
        </div>
        <OtcQuestionGallery items={otcFlipCards} />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-night px-6 py-12 text-center md:px-10 lg:px-14">
          <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            Need help choosing your OTC level?
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
            Start with Free Trial or go straight to Ask PTTI if you want a
            faster recommendation.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/free-trial"
              className={pillButtonClass("brand")}
            >
              Go to Free Trial
            </Link>
            <Link
              href="/ask-ptti"
              className={pillButtonClass("light-outline")}
            >
              Ask PTTI
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
