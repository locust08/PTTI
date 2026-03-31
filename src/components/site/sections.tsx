import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check, PlayCircle, Quote, Star } from "lucide-react";

import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Textarea } from "@/components/ui/textarea";
import type {
  Article,
  HeroAction,
  IconCard,
  Metric,
  SocialLink,
  Testimonial,
  Tutor,
} from "@/lib/site-data";
import { siteConfig } from "@/lib/site-data";
import { cn } from "@/lib/utils";

function linkButtonClass({
  variant = "default",
  size = "default",
}: {
  variant?: "default" | "outline" | "secondary";
  size?: "default" | "lg";
}) {
  return cn(
    "inline-flex shrink-0 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-transparent text-sm transition-all outline-none",
    size === "lg" ? "h-11 px-4" : "h-8 px-3",
    variant === "default" && "bg-brand text-night hover:bg-brand/90",
    variant === "outline" &&
      "border-brand/30 bg-transparent text-white hover:bg-white/10",
    variant === "secondary" &&
      "bg-white/12 text-white backdrop-blur hover:bg-white/18",
  );
}

type PageHeroProps = {
  eyebrow?: string;
  title: string;
  description: string;
  image: string;
  actions?: HeroAction[];
  minHeight?: string;
};

export function PageHero({
  eyebrow,
  title,
  description,
  image,
  actions,
  minHeight = "min-h-[420px]",
}: PageHeroProps) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-brand/15 bg-night">
      <div className={cn("relative flex items-end overflow-hidden", minHeight)}>
        <Image
          src={image}
          alt={title}
          fill
          unoptimized
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,34,32,0.25)_0%,rgba(16,34,32,0.88)_72%)]" />
        <div className="relative z-10 flex w-full flex-col gap-5 px-8 py-10 sm:px-10 lg:px-12">
          {eyebrow ? (
            <Badge className="w-fit rounded-full bg-brand px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-night hover:bg-brand">
              {eyebrow}
            </Badge>
          ) : null}
          <div className="max-w-3xl space-y-4">
            <h1 className="text-4xl font-black leading-tight tracking-tight text-white md:text-6xl">
              {title}
            </h1>
            <p className="max-w-2xl text-base leading-8 text-white/80 md:text-xl">
              {description}
            </p>
          </div>
          {actions?.length ? (
            <div className="flex flex-col gap-4 pt-2 sm:flex-row">
              {actions.map((action) => {
                const Icon = action.icon ?? ArrowRight;
                const isSecondary = action.variant === "secondary";
                const isOutline = action.variant === "outline";

                return (
                  <Link
                    key={action.href + action.label}
                    href={action.href}
                    className={cn(
                      linkButtonClass({
                        size: "lg",
                        variant: isSecondary
                          ? "secondary"
                          : isOutline
                            ? "outline"
                            : "default",
                      }),
                      "rounded-2xl px-7 font-bold shadow-none",
                      !isSecondary &&
                        !isOutline &&
                        "shadow-[0_16px_36px_rgba(19,236,218,0.24)]",
                    )}
                  >
                    {action.label}
                    <Icon className="size-4" />
                  </Link>
                );
              })}
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
  center?: boolean;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  center = false,
}: SectionHeadingProps) {
  return (
    <div className={cn("space-y-4", center && "text-center")}>
      {eyebrow ? (
        <p className="text-xs font-black uppercase tracking-[0.28em] text-brand">
          {eyebrow}
        </p>
      ) : null}
      <div className="space-y-3">
        <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
          {title}
        </h2>
        {description ? (
          <p className="max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
            {description}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function MetricGrid({ metrics }: { metrics: Metric[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {metrics.map((metric) => (
        <Card
          key={metric.label}
          className="rounded-3xl border-brand/15 bg-white shadow-none"
        >
          <CardContent className="space-y-2 p-6">
            <p className="text-4xl font-black tracking-tight text-brand">
              {metric.value}
            </p>
            <p className="font-bold text-night">{metric.label}</p>
            {metric.detail ? (
              <p className="text-sm leading-6 text-muted-foreground">
                {metric.detail}
              </p>
            ) : null}
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function IconCardGrid({
  items,
  columns = "md:grid-cols-2 xl:grid-cols-3",
}: {
  items: IconCard[];
  columns?: string;
}) {
  return (
    <div className={cn("grid gap-6", columns)}>
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Card
            key={item.title}
            className="rounded-[1.75rem] border-brand/15 bg-white shadow-none"
          >
            <CardHeader className="space-y-5 pb-3">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-brand/12 text-brand">
                <Icon className="size-6" />
              </div>
              <div className="space-y-2">
                {item.eyebrow ? (
                  <p className="text-[10px] font-black uppercase tracking-[0.22em] text-brand">
                    {item.eyebrow}
                  </p>
                ) : null}
                <CardTitle className="text-2xl font-black tracking-tight text-night">
                  {item.title}
                </CardTitle>
              </div>
            </CardHeader>
            <CardContent>
              <p className="text-sm leading-7 text-muted-foreground">
                {item.description}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

export function PillRow({ items }: { items: string[] }) {
  return (
    <div className="scrollbar-hide flex gap-3 overflow-x-auto pb-2">
      {items.map((item, index) => (
        <span
          key={item}
          className={cn(
            "inline-flex h-10 items-center rounded-full px-5 text-sm whitespace-nowrap",
            index === 0
              ? "bg-brand font-bold text-night"
              : "bg-brand/10 font-medium text-night/75",
          )}
        >
          {item}
        </span>
      ))}
    </div>
  );
}

function ActionLink({
  href,
  children,
  className,
  external = false,
}: {
  href: string;
  children: ReactNode;
  className: string;
  external?: boolean;
}) {
  if (external) {
    return (
      <a href={href} target="_blank" rel="noreferrer" className={className}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      {children}
    </Link>
  );
}

export function CourseCard({
  title,
  description,
  image,
  label,
  price,
  href = "/contact-us",
  external = false,
  ctaLabel = "Ask About This Course",
  priority = false,
}: {
  title: string;
  description: string;
  image: string;
  label?: string;
  price?: string;
  href?: string;
  external?: boolean;
  ctaLabel?: string;
  priority?: boolean;
}) {
  return (
    <Card className="overflow-hidden rounded-[1.75rem] border-brand/10 bg-white shadow-none">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          unoptimized
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <CardContent className="space-y-4 p-6">
        <div className="flex flex-wrap items-center gap-2">
          {label ? (
            <Badge className="rounded-full bg-brand/15 text-[10px] font-black uppercase tracking-[0.18em] text-brand hover:bg-brand/15">
              {label}
            </Badge>
          ) : null}
          {price ? (
            <span className="text-sm font-semibold text-muted-foreground">
              {price}
            </span>
          ) : null}
        </div>
        <h3 className="text-2xl font-black tracking-tight text-night">{title}</h3>
        <p className="text-sm leading-7 text-muted-foreground">{description}</p>
        <ActionLink
          href={href}
          external={external}
          className="inline-flex h-10 items-center justify-center rounded-xl bg-brand px-4 font-bold text-night transition-colors hover:bg-brand/90"
        >
          {ctaLabel}
        </ActionLink>
      </CardContent>
    </Card>
  );
}

export function ArticleCard({ article }: { article: Article }) {
  const href = article.href ?? siteConfig.newsCoverageUrl;
  const ctaLabel = article.ctaLabel ?? "Open News Coverage";

  return (
    <Card className="overflow-hidden rounded-[1.75rem] border-brand/10 bg-white shadow-none">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={article.image}
          alt={article.title}
          fill
          unoptimized
          sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 hover:scale-105"
        />
      </div>
      <CardContent className="space-y-5 p-6">
        <div className="flex items-center justify-between gap-3">
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-brand">
            {article.category}
          </span>
          <span className="text-xs font-medium text-muted-foreground">
            {article.readTime}
          </span>
        </div>
        <div className="space-y-3">
          <h3 className="text-2xl font-black tracking-tight text-night">
            {article.title}
          </h3>
          <p className="text-sm leading-7 text-muted-foreground">
            {article.description}
          </p>
        </div>
        <div className="flex items-center justify-between gap-3 border-t border-brand/10 pt-4">
          <div className="flex items-center gap-3">
            <Avatar className="size-9 border border-brand/20 bg-brand/10">
              <AvatarFallback className="bg-brand/10 text-xs font-black text-brand">
                {article.author
                  .split(" ")
                  .map((part) => part[0])
                  .join("")
                  .slice(0, 2)}
              </AvatarFallback>
            </Avatar>
            <p className="text-sm font-semibold text-night">{article.author}</p>
          </div>
          <ActionLink
            href={href}
            external={article.external ?? true}
            className="font-bold text-brand transition-colors hover:text-brand/80"
          >
            {ctaLabel}
          </ActionLink>
        </div>
      </CardContent>
    </Card>
  );
}

export function TutorCard({
  tutor,
  priority = false,
}: {
  tutor: Tutor;
  priority?: boolean;
}) {
  return (
    <Card className="overflow-hidden rounded-[1.75rem] border-brand/10 bg-white shadow-none">
      <div className="relative aspect-[4/5]">
        <Image
          src={tutor.image}
          alt={tutor.name}
          fill
          unoptimized
          priority={priority}
          sizes="(min-width: 1280px) 25vw, (min-width: 768px) 33vw, 100vw"
          className="object-cover"
        />
        {tutor.badge ? (
          <Badge className="absolute left-4 top-4 rounded-full bg-brand px-3 py-1 text-[10px] font-black uppercase tracking-[0.2em] text-night hover:bg-brand">
            {tutor.badge}
          </Badge>
        ) : null}
      </div>
      <CardContent className="space-y-4 p-5">
        <div>
          <h3 className="text-xl font-black tracking-tight text-night">
            {tutor.name}
          </h3>
          <p className="text-sm font-semibold text-brand">{tutor.role}</p>
        </div>
        <div className="flex items-center gap-2 text-amber-500">
          <div className="flex items-center gap-1">
            {Array.from({ length: 5 }).map((_, index) => (
              <Star key={index} className="size-4 fill-current" />
            ))}
          </div>
          <span className="text-xs font-semibold text-muted-foreground">
            {tutor.reviews}
          </span>
        </div>
        <p className="text-sm leading-7 text-muted-foreground">{tutor.bio}</p>
        <ActionLink
          href={tutor.href ?? "/contact-us"}
          external={tutor.external}
          className="inline-flex w-full items-center justify-center rounded-xl border border-brand/20 bg-brand/5 px-4 py-2.5 font-bold text-night transition-colors hover:bg-brand hover:text-night"
        >
          {tutor.ctaLabel ?? "Ask About This Tutor"}
        </ActionLink>
      </CardContent>
    </Card>
  );
}

export function TestimonialGrid({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((item) => (
        <Card
          key={item.name}
          className="rounded-[1.75rem] border-brand/10 bg-white shadow-none"
        >
          <CardContent className="space-y-5 p-6">
            <Quote className="size-8 text-brand" />
            <p className="text-sm leading-7 text-muted-foreground">
              &quot;{item.quote}&quot;
            </p>
            <Separator className="bg-brand/10" />
            <div className="space-y-1">
              <p className="text-lg font-black tracking-tight text-night">
                {item.name}
              </p>
              <p className="text-sm font-semibold text-muted-foreground">
                {item.role}
              </p>
              <p className="text-sm font-black uppercase tracking-[0.18em] text-brand">
                {item.result}
              </p>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function SuccessStoryGrid({ items }: { items: Testimonial[] }) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {items.map((item) => (
        <Card
          key={item.name}
          className="rounded-[1.75rem] border-brand/10 bg-white shadow-none"
        >
          <CardContent className="space-y-4 p-6">
            <Badge className="rounded-full bg-brand/10 text-[10px] font-black uppercase tracking-[0.2em] text-brand hover:bg-brand/10">
              {item.role}
            </Badge>
            <p className="text-2xl font-black tracking-tight text-night">
              {item.name}
            </p>
            <p className="text-sm leading-7 text-muted-foreground">
              &quot;{item.quote}&quot;
            </p>
            <div className="flex items-center gap-2 text-brand">
              <Check className="size-4" />
              <span className="text-sm font-black uppercase tracking-[0.18em]">
                {item.result}
              </span>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

export function FeaturedStory({
  title,
  description,
  image,
  ctaHref = siteConfig.newsCoverageUrl,
  ctaLabel = "Open News Coverage",
  ctaExternal = true,
}: {
  title: string;
  description: string;
  image: string;
  ctaHref?: string;
  ctaLabel?: string;
  ctaExternal?: boolean;
}) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] bg-night">
      <div className="relative min-h-[340px]">
        <Image
          src={image}
          alt={title}
          fill
          unoptimized
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,34,32,0.18)_0%,rgba(16,34,32,0.92)_88%)]" />
        <div className="relative z-10 flex h-full max-w-3xl flex-col justify-end gap-4 p-8 md:p-10">
          <Badge className="w-fit rounded-full bg-brand px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-night hover:bg-brand">
            Featured Story
          </Badge>
          <h1 className="text-3xl font-black leading-tight tracking-tight text-white md:text-5xl">
            {title}
          </h1>
          <p className="text-base leading-8 text-white/80 md:text-lg">
            {description}
          </p>
          <ActionLink
            href={ctaHref}
            external={ctaExternal}
            className="inline-flex w-fit items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 font-bold text-night transition-colors hover:bg-brand/90"
          >
            {ctaLabel}
            <ArrowRight className="size-4" />
          </ActionLink>
        </div>
      </div>
    </section>
  );
}

export function StoryHighlight({
  title,
  description,
  image,
  items,
  ctaHref = "/contact-us",
  ctaLabel = "Ask About Coaching",
  ctaExternal = false,
}: {
  title: string;
  description: string;
  image: string;
  items: { title: string; description: string; icon: LucideIcon }[];
  ctaHref?: string;
  ctaLabel?: string;
  ctaExternal?: boolean;
}) {
  return (
    <section className="relative overflow-hidden rounded-[2rem] border border-brand/20 bg-[linear-gradient(145deg,rgba(19,236,218,0.11),rgba(255,255,255,0.92))] px-6 py-10 md:px-10 lg:px-12">
      <div className="grid gap-10 lg:grid-cols-[1fr_0.88fr] lg:items-center">
        <div className="space-y-6">
          <Badge className="rounded-full bg-brand/12 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-brand hover:bg-brand/12">
            In-Depth Case Study
          </Badge>
          <div className="space-y-4">
            <h2 className="text-3xl font-black leading-tight tracking-tight text-night md:text-5xl">
              {title}
            </h2>
            <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
              {description}
            </p>
          </div>
          <div className="space-y-4">
            {items.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.title} className="flex gap-4">
                  <div className="mt-1 flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/14 text-brand">
                    <Icon className="size-4" />
                  </div>
                  <div className="space-y-1">
                    <p className="font-bold text-night">{item.title}</p>
                    <p className="text-sm leading-7 text-muted-foreground">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <ActionLink
            href={ctaHref}
            external={ctaExternal}
            className="inline-flex items-center gap-1.5 rounded-xl bg-brand px-4 py-2.5 font-bold text-night transition-colors hover:bg-brand/90"
          >
            {ctaLabel}
            <ArrowRight className="size-4" />
          </ActionLink>
        </div>

        <div className="relative min-h-[360px] overflow-hidden rounded-[2rem] border-8 border-white shadow-[0_28px_64px_rgba(16,34,32,0.16)]">
          <Image
            src={image}
            alt={title}
            fill
            unoptimized
            sizes="(min-width: 1024px) 42vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-6 left-6 rounded-[1.75rem] border border-brand/20 bg-white/94 px-6 py-5 shadow-lg">
            <p className="text-5xl font-black tracking-tight text-brand">92%</p>
            <p className="text-xs font-black uppercase tracking-[0.2em] text-muted-foreground">
              Average Score Improvement
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

type CtaBannerProps = {
  title: string;
  description: string;
  primaryHref: string;
  primaryLabel: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export function CtaBanner({
  title,
  description,
  primaryHref,
  primaryLabel,
  secondaryHref,
  secondaryLabel,
}: CtaBannerProps) {
  return (
    <section className="rounded-[2rem] bg-night px-6 py-12 text-center md:px-10 lg:px-14">
      <div className="mx-auto max-w-4xl space-y-6">
        <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
          {title}
        </h2>
        <p className="text-base leading-8 text-white/75 md:text-xl">
          {description}
        </p>
        <div className="flex flex-col justify-center gap-4 pt-2 sm:flex-row">
            <Link
              href={primaryHref}
              className={cn(
                linkButtonClass({ size: "lg" }),
                "rounded-2xl bg-brand px-8 font-bold text-night hover:bg-brand/90",
              )}
            >
            {primaryLabel}
          </Link>
          {secondaryHref && secondaryLabel ? (
            <Link
              href={secondaryHref}
              className={cn(
                linkButtonClass({ size: "lg", variant: "outline" }),
                "rounded-2xl border-brand/30 bg-transparent px-8 font-bold text-white hover:bg-white/10",
              )}
            >
              {secondaryLabel}
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export function ContactForm() {
  return (
    <Card className="rounded-[2rem] border-brand/10 bg-white shadow-none">
      <CardContent className="space-y-6 p-6 md:p-8">
        <SectionHeading
          title="Send us a message"
          description="Fill out the form below and our education consultants will get back to you within 24 hours."
        />
        <form className="grid gap-5" action={`mailto:${siteConfig.supportEmail}`} method="post" encType="text/plain">
          <div className="grid gap-5 md:grid-cols-2">
            <Input
              aria-label="Full Name"
              name="fullName"
              placeholder="Full Name"
              required
              className="h-12 rounded-xl border-brand/15 bg-background px-4"
            />
            <Input
              aria-label="Email Address"
              name="email"
              type="email"
              placeholder="Email Address"
              required
              className="h-12 rounded-xl border-brand/15 bg-background px-4"
            />
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            <Input
              aria-label="Phone Number"
              name="phoneNumber"
              placeholder="+60 12-345 6789"
              className="h-12 rounded-xl border-brand/15 bg-background px-4"
            />
            <Input
              aria-label="Subject"
              name="subject"
              placeholder="General Inquiry"
              required
              className="h-12 rounded-xl border-brand/15 bg-background px-4"
            />
          </div>
          <Textarea
            aria-label="Message"
            name="message"
            placeholder="How can we help you?"
            required
            className="min-h-36 rounded-2xl border-brand/15 bg-background px-4 py-3"
          />
          <button
            type="submit"
            className="inline-flex items-center justify-center gap-1.5 rounded-xl bg-brand px-4 py-6 font-bold text-night transition-colors hover:bg-brand/90"
          >
            Send Message
            <ArrowRight className="size-4" />
          </button>
        </form>
      </CardContent>
    </Card>
  );
}

export function SocialPills({ items }: { items: SocialLink[] }) {
  return (
    <div className="flex flex-wrap gap-3">
      {items.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.label}
            href={item.href}
            className="flex size-11 items-center justify-center rounded-2xl bg-brand/10 text-night transition-all hover:bg-brand hover:text-night"
            aria-label={item.label}
          >
            <Icon className="size-5" />
          </Link>
        );
      })}
    </div>
  );
}

export function PlayButtonLink({ href }: { href: string }) {
  return (
    <Link
      href={href}
      className={cn(
        linkButtonClass({ variant: "secondary" }),
        "rounded-2xl bg-white/12 font-bold text-white backdrop-blur hover:bg-white/18",
      )}
    >
      Watch Free Lesson
      <PlayCircle className="size-4" />
    </Link>
  );
}
