import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { pillButtonClass } from "@/lib/link-styles";
import { levels, programs, siteConfig } from "@/lib/ptti-data";

export default function FreeTrialPage() {
  const [, trialProgram] = programs;

  return (
    <div className="space-y-20 pb-24">
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 overflow-hidden rounded-[2rem] border border-brand/12 bg-white p-4 shadow-[0_24px_64px_rgba(16,34,32,0.08)] lg:grid-cols-[0.9fr_1.1fr] lg:p-6">
          <div className="relative min-h-[320px] overflow-hidden rounded-[1.5rem] bg-brand/5">
            <Image
              src={trialProgram.image}
              alt={trialProgram.title}
              fill
              unoptimized
              sizes="(min-width: 1024px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex flex-col justify-center px-2 py-4 md:px-4">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
              Free Trial
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-night md:text-6xl">
              {trialProgram.title}
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              The original PTTI site features this consultation product as the
              quick way in for Form 5, 4, 3, 2, and 1 students. It offers a
              simple path into guidance before joining OTC.
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-brand/10 p-5">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-brand">
                  Price on site
                </p>
                <p className="mt-2 text-2xl font-black text-night">
                  {trialProgram.price}
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-night p-5 text-white">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-brand">
                  Contact options
                </p>
                <p className="mt-2 text-2xl font-black">Whatsapp / call</p>
              </div>
            </div>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <a
                href={trialProgram.href}
                target="_blank"
                rel="noreferrer"
                className={pillButtonClass("brand")}
              >
                Start Free Trial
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
            Form Selection
          </p>
          <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
            Choose the same study levels listed on the original menu
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {levels.map((level) => (
            <article
              id={level.id}
              key={level.id}
              className="rounded-[1.5rem] border border-brand/12 bg-white p-6 shadow-[0_18px_40px_rgba(16,34,32,0.05)]"
            >
              <div className="flex items-start gap-3">
                <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/12 text-brand">
                  <Check className="size-4" />
                </div>
                <div>
                  <p className="text-xl font-black tracking-tight text-night">
                    {level.label}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-muted-foreground">
                    {level.description}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-night px-6 py-12 text-center md:px-10 lg:px-14">
          <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            Prefer to talk to someone first?
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
            Ask PTTI directly through Whatsapp or move on to the OTC page if
            you already know the level you need.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/ask-ptti"
              className={pillButtonClass("brand")}
            >
              Ask PTTI
            </Link>
            <Link
              href="/apa-itu-otc"
              className={pillButtonClass("light-outline")}
            >
              Apa itu OTC?
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
