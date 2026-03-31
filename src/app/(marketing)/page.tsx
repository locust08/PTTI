import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  BookOpenCheck,
  MessageCircle,
  Trophy,
  type LucideIcon,
} from "lucide-react";

import {
  askPttiCopy,
  consultantImage,
  homeActions,
  levels,
  otcFlipCards,
  programs,
  quickLinks,
  siteConfig,
  studentResultImages,
} from "@/lib/ptti-data";
import { StudentResultsCarousel } from "@/components/site/student-results-carousel";
import { pillButtonClass, smallPillButtonClass } from "@/lib/link-styles";
import { cn } from "@/lib/utils";

const otcPromoGif =
  "https://media1.giphy.com/media/v1.Y2lkPTc5MGI3NjExazRyYzlkYmVwMmdlcndrOTV3YnB5dDJrZ2VhdTVwdHRseWdrZHM2MCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/GfHDdZDCSac7EMnXO5/giphy.gif";

export default function HomePage() {
  const [otcProgram, trialProgram] = programs;

  return (
    <div className="space-y-20 pb-24">
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] border border-brand/12 bg-white shadow-[0_28px_70px_rgba(16,34,32,0.08)]">
          <div className="grid gap-10 lg:grid-cols-[1.04fr_0.96fr] lg:items-start">
            <div className="flex flex-col justify-center px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-14">
              <div className="mb-4 inline-flex w-fit rounded-full bg-brand/12 px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-brand">
                Award Winning Online Tuition
              </div>
              <h1 className="max-w-2xl text-4xl font-black tracking-tight text-night md:text-6xl">
                Online Tuition SPM Class for Form 5, 4, 3, 2, 1 and Year 6
                students.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                PTTI provides structured online tuition services for students
                who need stronger understanding, better exam preparation, and
                direct academic guidance. Parents and students can explore OTC,
                review learning pathways, and connect with the team for the
                right next step.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                {homeActions.map((action, index) => (
                  <Link
                    key={action.label}
                    href={action.href}
                    target={action.external ? "_blank" : undefined}
                    rel={action.external ? "noreferrer" : undefined}
                    className={cn(
                      index === 0
                        ? pillButtonClass("brand")
                        : pillButtonClass("dark"),
                      "shadow-[0_18px_38px_rgba(19,236,218,0.24)]",
                    )}
                  >
                    {action.label}
                    <ArrowRight className="size-4" />
                  </Link>
                ))}
              </div>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <HighlightCard
                  icon={BookOpenCheck}
                  title="OTC 2026"
                  description="Structured online tuition support for the current intake."
                />
                <HighlightCard
                  icon={Trophy}
                  title="Our Students"
                  description="Trusted by families through visible student progress and results."
                />
                <HighlightCard
                  icon={MessageCircle}
                  title="Ask PTTI"
                  description="Direct tuition enquiry support for schedules, subjects, and registration."
                />
              </div>
            </div>

            <div className="relative bg-[linear-gradient(180deg,rgba(19,236,218,0.08),rgba(255,255,255,0))] p-4 sm:p-6">
              <div className="absolute left-10 top-8 h-24 w-24 rounded-full bg-brand/16 blur-3xl" />
              <div className="absolute bottom-10 right-10 h-28 w-28 rounded-full bg-night/8 blur-3xl" />
              <div className="flex min-h-[360px] flex-col items-center justify-start gap-4 pt-4 sm:pt-6 lg:min-h-[100%] lg:pt-10">
                <div className="w-full max-w-[20.5rem] rounded-[1.9rem] border border-white/60 bg-white/74 p-3 shadow-[0_28px_58px_rgba(16,34,32,0.14)] backdrop-blur">
                  <div className="relative overflow-hidden rounded-[1.55rem] border border-brand/12 bg-night">
                    <div className="relative aspect-[0.96]">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={otcPromoGif}
                        alt="Looping OTC tuition services preview"
                        className="absolute inset-0 h-full w-full object-cover"
                        loading="eager"
                      />
                      <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(7,23,31,0.06),rgba(7,23,31,0.18)_38%,rgba(7,23,31,0.74))]" />
                      <div className="absolute inset-x-4 top-4 flex items-start justify-between gap-3">
                        <span className="rounded-full bg-white/16 px-4 py-2 text-[10px] font-black uppercase tracking-[0.24em] text-white backdrop-blur">
                          Apa Itu OTC?
                        </span>
                        <span className="rounded-full bg-brand px-3 py-2 text-[10px] font-black uppercase tracking-[0.2em] text-night shadow-[0_12px_24px_rgba(19,236,218,0.22)]">
                          Auto Loop
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="w-full max-w-[20.5rem] rounded-[1.7rem] border border-brand/12 bg-white/92 p-5 shadow-[0_18px_38px_rgba(16,34,32,0.08)]">
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-brand">
                    Tuition Services Preview
                  </p>
                  <h2 className="mt-2 text-2xl font-black leading-tight tracking-tight text-night">
                    Structured online tuition support for SPM students.
                  </h2>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    OTC helps students strengthen understanding, practise with
                    guidance, and stay consistent with lessons, revision, and
                    exam preparation.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2">
                    <span className="rounded-full border border-brand/12 bg-brand/8 px-3 py-2 text-xs font-semibold text-night">
                      Guided lessons
                    </span>
                    <span className="rounded-full border border-brand/12 bg-brand/8 px-3 py-2 text-xs font-semibold text-night">
                      Revision support
                    </span>
                    <span className="rounded-full border border-brand/12 bg-brand/8 px-3 py-2 text-xs font-semibold text-night">
                      Parent-friendly guidance
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
            Study Levels
          </p>
          <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
            Levels shown on the original PTTI navigation
          </h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {levels.map((level) => (
            <Link
              key={level.id}
              href={`/free-trial#${level.id}`}
              className="rounded-[1.5rem] border border-brand/12 bg-white p-5 transition-transform hover:-translate-y-0.5"
            >
              <p className="text-lg font-black tracking-tight text-night">
                {level.label}
              </p>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">
                {level.description}
              </p>
            </Link>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
            Featured On Site
          </p>
          <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
            The two key actions surfaced on the original homepage
          </h2>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          <ProgramCard program={otcProgram} />
          <ProgramCard program={trialProgram} />
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
              Apa itu OTC?
            </p>
            <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
              Explore OTC in a cleaner, more interactive way
            </h2>
            <p className="max-w-3xl text-base leading-8 text-muted-foreground">
              Hover each card to reveal the full explanation.
            </p>
          </div>
          <Link
            href="/apa-itu-otc"
            className={cn(smallPillButtonClass("outline"), "w-fit")}
          >
            View OTC Page
          </Link>
        </div>
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {otcFlipCards.map((card, index) => (
            <FlipInfoCard
              key={card.title}
              title={card.title}
              description={card.description}
              points={card.points}
              variant={card.variant}
              index={index}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
              Student Results
            </p>
            <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
              A proof-first gallery using the original result visuals
            </h2>
            <p className="max-w-3xl text-base leading-8 text-muted-foreground">
              The center card stays fully visible while the surrounding results
              stay dimmed until the gallery moves.
            </p>
          </div>
          <a
            href={siteConfig.studentBookUrl}
            target="_blank"
            rel="noreferrer"
            className={cn(smallPillButtonClass("brand"), "w-fit")}
          >
            Open Result Flipbook
          </a>
        </div>
        <StudentResultsCarousel images={studentResultImages} />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-6 overflow-hidden rounded-[2rem] border border-brand/12 bg-white p-4 shadow-[0_22px_56px_rgba(16,34,32,0.08)] md:p-6 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
          <div className="relative min-h-[320px] overflow-hidden rounded-[1.5rem]">
            <Image
              src={consultantImage.src}
              alt={consultantImage.alt}
              fill
              unoptimized
              sizes="(min-width: 1024px) 38vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="px-2 py-4 md:px-4">
            <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
              {askPttiCopy.title}
            </p>
            <h2 className="mt-3 text-3xl font-black tracking-tight text-night md:text-5xl">
              Contact PTTI the way the original site asks you to
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-8 text-muted-foreground">
              {askPttiCopy.description}
            </p>
            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.5rem] bg-brand/10 p-5">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-brand">
                  Whatsapp
                </p>
                <p className="mt-2 text-xl font-black text-night">
                  {siteConfig.whatsappLabel}
                </p>
              </div>
              <div className="rounded-[1.5rem] bg-night p-5 text-white">
                <p className="text-sm font-black uppercase tracking-[0.18em] text-brand">
                  Phone
                </p>
                <p className="mt-2 text-xl font-black">{siteConfig.phone}</p>
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-4 sm:flex-row">
              <a
                href={siteConfig.whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className={pillButtonClass("brand")}
              >
                {siteConfig.whatsappLabel}
              </a>
              <Link
                href="/ask-ptti"
                className={pillButtonClass("outline")}
              >
                Ask PTTI Page
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
            Quick Links
          </p>
          <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
            Keep the useful original links easy to reach
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {quickLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="rounded-[1.5rem] border border-brand/12 bg-white p-6 transition-transform hover:-translate-y-0.5"
            >
              <p className="text-xl font-black tracking-tight text-night">
                {link.label}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Open the original PTTI resource in a new tab.
              </p>
            </a>
          ))}
        </div>
      </section>
    </div>
  );
}

function FlipInfoCard({
  title,
  description,
  points,
  variant = "dark",
  index,
}: {
  title: string;
  description: string;
  points?: readonly string[];
  variant?: "accent" | "dark";
  index: number;
}) {
  const isAccent = variant === "accent";

  return (
    <article
      className="otc-flip-card group"
      style={{ animationDelay: `${index * 90}ms` }}
      tabIndex={0}
    >
      <div className="otc-flip-card__inner">
        <div
          className={cn(
            "otc-flip-card__face otc-flip-card__face--front",
            isAccent
              ? "bg-[linear-gradient(160deg,#2487c9_0%,#1364aa_100%)] text-white"
              : "bg-[linear-gradient(160deg,#091311_0%,#050807_100%)] text-white",
          )}
        >
          <div
            className={cn(
              "pointer-events-none absolute inset-0",
              isAccent
                ? "bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.22),transparent_38%)]"
                : "bg-[radial-gradient(circle_at_top_right,rgba(19,236,218,0.14),transparent_34%)]",
            )}
          />
          <div className="relative flex h-full items-end">
            <h3 className="max-w-[14ch] text-3xl font-black leading-tight tracking-tight sm:text-[2rem]">
              {title}
            </h3>
          </div>
        </div>

        <div
          className={cn(
            "otc-flip-card__face otc-flip-card__face--back",
            isAccent
              ? "border border-white/20 bg-[linear-gradient(165deg,#1f7abc_0%,#0c3f74_100%)] text-white"
              : "border border-brand/12 bg-[linear-gradient(165deg,#102220_0%,#091311_100%)] text-white",
          )}
        >
          <div className="w-full space-y-4 overflow-y-auto pr-1">
            <h3 className="max-w-[18ch] text-2xl font-black leading-tight tracking-tight">
              {title}
            </h3>
            <p className="text-sm leading-7 text-white/82 sm:text-base">
              {description}
            </p>
            {points?.length ? (
              <ul className="space-y-2 text-sm leading-6 text-white/88 sm:text-base">
                {points.map((point) => (
                  <li key={point} className="flex items-start gap-2">
                    <span className="mt-2 size-1.5 shrink-0 rounded-full bg-white/80" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </div>
    </article>
  );
}

function HighlightCard({
  icon: Icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="rounded-[1.5rem] border border-brand/12 bg-background px-4 py-5">
      <div className="flex size-11 items-center justify-center rounded-2xl bg-brand/12 text-brand">
        <Icon className="size-5" />
      </div>
      <p className="mt-4 text-lg font-black tracking-tight text-night">{title}</p>
      <p className="mt-2 text-sm leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  );
}

function ProgramCard({
  program,
}: {
  program: {
    title: string;
    price: string;
    description: string;
    image: string;
    href: string;
    ctaLabel: string;
    external?: boolean;
  };
}) {
  return (
    <article className="overflow-hidden rounded-[2rem] border border-brand/12 bg-white shadow-[0_22px_56px_rgba(16,34,32,0.06)]">
      <div className="relative min-h-[320px]">
        <Image
          src={program.image}
          alt={program.title}
          fill
          unoptimized
          sizes="(min-width: 1024px) 45vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="space-y-4 p-6 md:p-7">
        <div className="flex flex-wrap items-center gap-3">
          <span className="rounded-full bg-brand/12 px-4 py-2 text-xs font-black uppercase tracking-[0.22em] text-brand">
            Featured
          </span>
          <span className="text-sm font-bold text-muted-foreground">
            {program.price}
          </span>
        </div>
        <h3 className="text-2xl font-black tracking-tight text-night md:text-3xl">
          {program.title}
        </h3>
        <p className="text-sm leading-7 text-muted-foreground md:text-base md:leading-8">
          {program.description}
        </p>
        <Link
          href={program.href}
          target={program.external ? "_blank" : undefined}
          rel={program.external ? "noreferrer" : undefined}
          className={pillButtonClass("dark")}
        >
          {program.ctaLabel}
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </article>
  );
}
