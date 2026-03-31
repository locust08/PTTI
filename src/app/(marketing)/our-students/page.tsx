import Image from "next/image";
import Link from "next/link";

import { pillButtonClass } from "@/lib/link-styles";
import { siteConfig, studentResultImages } from "@/lib/ptti-data";
import { cn } from "@/lib/utils";

export default function OurStudentsPage() {
  return (
    <div className="space-y-20 pb-24">
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="grid gap-8 overflow-hidden rounded-[2rem] border border-brand/12 bg-white p-4 shadow-[0_24px_64px_rgba(16,34,32,0.08)] lg:grid-cols-[1.06fr_0.94fr] lg:p-6">
          <div className="flex flex-col justify-center px-2 py-4 md:px-4">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
              Our Students
            </p>
            <h1 className="mt-3 text-4xl font-black tracking-tight text-night md:text-6xl">
              RESULT PELAJAR ONLINE PTTI
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              The original PTTI experience leans heavily on visible student
              proof. Instead of placeholder testimonials, this page uses the
              same result imagery and points visitors to the published flipbook
              for a deeper look.
            </p>
            <div className="mt-7 flex flex-col gap-4 sm:flex-row">
              <a
                href={siteConfig.studentBookUrl}
                target="_blank"
                rel="noreferrer"
                className={pillButtonClass("brand")}
              >
                Open Result Flipbook
              </a>
              <Link
                href="/free-trial"
                className={pillButtonClass("outline")}
              >
                Go to Free Trial
              </Link>
            </div>
          </div>
          <div className="relative min-h-[340px] overflow-hidden rounded-[1.5rem]">
            <Image
              src={studentResultImages[0].src}
              alt={studentResultImages[0].alt}
              fill
              unoptimized
              sizes="(min-width: 1024px) 42vw, 100vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
            Student Results
          </p>
          <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
            A proof-first gallery using the original result visuals
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {studentResultImages.map((image, index) => (
            <div
              key={image.src}
              className={cn(
                "relative min-h-[220px] overflow-hidden rounded-[1.5rem] border border-brand/12 bg-white",
                index === 0 && "sm:col-span-2 xl:row-span-2 xl:min-h-[456px]",
              )}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                unoptimized
                sizes="(min-width: 1280px) 25vw, (min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] bg-night px-6 py-12 text-center md:px-10 lg:px-14">
          <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
            Ready to become part of the next result batch?
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-base leading-8 text-white/75 md:text-lg">
            Continue to Free Trial or ask PTTI directly if you want help choosing
            the right next step.
          </p>
          <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/free-trial"
              className={pillButtonClass("brand")}
            >
              Free Trial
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
