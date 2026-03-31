import Image from "next/image";
import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  BookOpenCheck,
  Clock3,
  ExternalLink,
  MapPinned,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { AskPttiForm } from "@/components/site/ask-ptti-form";
import { aboutMetrics, aboutPillars, pageImages } from "@/lib/site-data";
import {
  askPttiCopy,
  consultantImage,
  quickLinks,
  siteConfig,
  socialLinks,
} from "@/lib/ptti-data";
import { pillButtonClass } from "@/lib/link-styles";
import { cn } from "@/lib/utils";

const supportPromises = [
  "Enrollment questions answered with human support",
  "Guidance for Form 1 to Form 5 learning pathways",
  "Fast follow-up for WhatsApp and call enquiries",
];

const aboutHighlights = [
  {
    title: "Built for measurable progress",
    description:
      "PTTI combines high-energy teaching, practical revision systems, and continuous support so students can improve with clarity.",
    icon: Sparkles,
  },
  {
    title: "Guidance that feels personal",
    description:
      "Parents and students can reach the team directly for subject planning, class recommendations, and next-step advice.",
    icon: Users,
  },
  {
    title: "Support that starts before registration",
    description:
      "Ask PTTI is designed to make first contact easy, helpful, and reassuring instead of overwhelming.",
    icon: BookOpenCheck,
  },
];

const contactDetails: {
  title: string;
  value: string;
  detail: string;
  icon: LucideIcon;
  href: string;
  external?: boolean;
}[] = [
  {
    title: "WhatsApp",
    value: siteConfig.whatsappLabel,
    detail: "Best for fast replies, intake guidance, and registration help.",
    icon: MessageCircle,
    href: siteConfig.whatsappUrl,
    external: true,
  },
  {
    title: "Phone Line",
    value: siteConfig.phone,
    detail: "Speak directly with the team during working hours.",
    icon: Phone,
    href: `tel:${siteConfig.phone.replace(/\s+/g, "")}`,
  },
  {
    title: "Visit HQ",
    value: "PTTI Headquarters",
    detail: "Level 15, Menara PTTI, Jalan Kerinchi, Bangsar South, Kuala Lumpur.",
    icon: MapPinned,
    href: "https://maps.google.com/?q=Menara%20PTTI%20Bangsar%20South",
    external: true,
  },
];

export default function AskPttiPage() {
  return (
    <div className="space-y-24 pb-24">
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-[2rem] border border-brand/15 bg-night shadow-[0_30px_80px_rgba(16,34,32,0.18)]">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(19,236,218,0.22),transparent_38%),linear-gradient(135deg,rgba(255,255,255,0.02),transparent_42%)]" />
          <div className="grid gap-0 lg:grid-cols-[0.98fr_1.02fr]">
            <div className="relative z-10 flex flex-col justify-center px-6 py-10 sm:px-8 lg:px-12 lg:py-14">
              <Badge className="w-fit rounded-full bg-brand/12 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-brand hover:bg-brand/12">
                Ask PTTI
              </Badge>
              <h1 className="mt-5 max-w-2xl text-4xl font-black tracking-tight text-white md:text-6xl">
                Talk to the team and discover what makes PTTI different.
              </h1>
              <p className="mt-5 max-w-2xl text-base leading-8 text-white/72 md:text-lg">
                {askPttiCopy.description} We also brought the About PTTI story
                into this page so parents and students can understand the
                mission, results, and values behind the support they are
                contacting.
              </p>
              <div className="mt-8 flex flex-col gap-4 sm:flex-row">
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={cn(
                    pillButtonClass("brand"),
                    "rounded-full px-7 shadow-[0_18px_40px_rgba(19,236,218,0.2)]",
                  )}
                >
                  {siteConfig.whatsappLabel}
                  <ArrowRight className="size-4" />
                </a>
                <a
                  href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                  className={cn(
                    pillButtonClass("light-outline"),
                    "rounded-full border-white/18 bg-white/6 px-7 text-white backdrop-blur",
                  )}
                >
                  Call {siteConfig.phone}
                </a>
                <Link
                  href="#about-ptti"
                  className={cn(
                    pillButtonClass("light-outline"),
                    "rounded-full border-white/12 px-7 text-white/86",
                  )}
                >
                  Explore Our Story
                </Link>
              </div>

              <div className="mt-8 grid gap-3 sm:grid-cols-3">
                {[
                  {
                    label: "Reply target",
                    value: "Within 24 hours",
                    icon: Clock3,
                  },
                  {
                    label: "Support style",
                    value: "Personal & direct",
                    icon: Users,
                  },
                  {
                    label: "Why students trust PTTI",
                    value: "Results-first guidance",
                    icon: Sparkles,
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div
                      key={item.label}
                      className="rounded-[1.5rem] border border-white/10 bg-white/6 p-4 backdrop-blur"
                    >
                      <div className="flex size-10 items-center justify-center rounded-2xl bg-brand/14 text-brand">
                        <Icon className="size-4" />
                      </div>
                      <p className="mt-4 text-xs font-black uppercase tracking-[0.2em] text-white/52">
                        {item.label}
                      </p>
                      <p className="mt-2 text-base font-black text-white">
                        {item.value}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="relative min-h-[380px] overflow-hidden lg:min-h-[560px]">
              <Image
                src={consultantImage.src}
                alt={consultantImage.alt}
                fill
                unoptimized
                priority
                sizes="(min-width: 1024px) 50vw, 100vw"
                className="object-cover object-center"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,34,32,0.08)_0%,rgba(16,34,32,0.26)_38%,rgba(16,34,32,0.82)_100%)]" />
              <div className="absolute inset-x-5 bottom-5 rounded-[1.75rem] border border-white/14 bg-[rgba(16,34,32,0.74)] p-5 text-white shadow-2xl backdrop-blur md:inset-x-8 md:bottom-8">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-brand">
                  Contact Our Team
                </p>
                <p className="mt-3 text-2xl font-black leading-tight md:text-3xl">
                  Fast answers for registration, schedule details, and next
                  steps.
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {supportPromises.map((promise) => (
                    <span
                      key={promise}
                      className="rounded-full border border-white/12 bg-white/7 px-3 py-2 text-xs font-semibold text-white/78"
                    >
                      {promise}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-8 px-4 sm:px-6 lg:grid-cols-[1.02fr_0.98fr] lg:items-start lg:px-8">
        <Card className="relative self-start overflow-hidden rounded-[2rem] border-brand/12 bg-white shadow-[0_24px_64px_rgba(16,34,32,0.08)]">
          <div className="absolute inset-x-0 top-0 h-40 bg-[radial-gradient(circle_at_top_left,rgba(19,236,218,0.2),transparent_65%)]" />
          <div className="absolute right-6 top-6 size-28 rounded-full bg-brand/10 blur-3xl" />
          <CardContent className="relative space-y-8 p-6 md:p-8">
            <div className="flex flex-col gap-5 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-3">
                <Badge className="rounded-full bg-brand/12 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-brand hover:bg-brand/12">
                  Send Us A Message
                </Badge>
                <h2 className="max-w-2xl text-3xl font-black tracking-tight text-night md:text-4xl">
                  Start with a question. We&apos;ll help with the next step.
                </h2>
                <p className="max-w-2xl text-base leading-8 text-muted-foreground">
                  Inspired by the structure in your shared Figma file, this form
                  keeps the experience clear and low-friction for parents and
                  students who just need a human response.
                </p>
              </div>

              <div className="min-w-[220px] rounded-[1.5rem] border border-brand/12 bg-night p-5 text-white shadow-[0_20px_40px_rgba(16,34,32,0.16)]">
                <p className="text-xs font-black uppercase tracking-[0.22em] text-brand">
                  Response Window
                </p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="flex size-11 items-center justify-center rounded-2xl bg-white/10 text-brand">
                    <Clock3 className="size-5" />
                  </div>
                  <div>
                    <p className="text-lg font-black">Within 24 hours</p>
                    <p className="text-sm leading-6 text-white/68">
                      Usually faster on WhatsApp during working hours.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                {
                  label: "1. Tell us the goal",
                  value: "Registration, schedule, or subject advice",
                },
                {
                  label: "2. Get a clear reply",
                  value: "Personal guidance from the PTTI team",
                },
                {
                  label: "3. Choose the next move",
                  value: "Continue by call, WhatsApp, or campus visit",
                },
              ].map((item) => (
                <div
                  key={item.label}
                  className="rounded-[1.5rem] border border-brand/10 bg-muted/35 p-4"
                >
                  <p className="text-xs font-black uppercase tracking-[0.18em] text-brand">
                    {item.label}
                  </p>
                  <p className="mt-3 text-sm leading-7 text-night/78">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>

            <AskPttiForm whatsappUrl={siteConfig.whatsappUrl} />

            <div className="rounded-[1.6rem] border border-brand/10 bg-[linear-gradient(135deg,rgba(16,34,32,1),rgba(16,34,32,0.94))] p-5 text-white">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-xs font-black uppercase tracking-[0.22em] text-brand">
                    What Happens Next
                  </p>
                  <p className="mt-2 text-lg font-black">
                    A real person reviews your message and points you to the
                    best next step.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  {supportPromises.map((promise) => (
                    <span
                      key={promise}
                      className="rounded-full border border-white/12 bg-white/8 px-3 py-2 text-xs font-semibold text-white/78"
                    >
                      {promise}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid gap-6 self-start">
          <Card className="relative overflow-hidden rounded-[2rem] border-brand/12 bg-white shadow-[0_18px_40px_rgba(16,34,32,0.06)]">
            <div className="absolute inset-x-0 top-0 h-32 bg-[linear-gradient(180deg,rgba(19,236,218,0.12),transparent)]" />
            <CardContent className="relative space-y-6 p-6 md:p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                <div className="space-y-3">
                  <Badge className="rounded-full bg-night px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-brand hover:bg-night">
                    Contact Information
                  </Badge>
                  <h2 className="text-3xl font-black tracking-tight text-night">
                    Reach PTTI the way that feels easiest.
                  </h2>
                  <p className="max-w-xl text-base leading-8 text-muted-foreground">
                    Choose the channel that matches your pace, whether you want
                    a fast chat, a direct call, or directions to the
                    headquarters.
                  </p>
                </div>

                <div className="rounded-[1.25rem] border border-brand/12 bg-brand/8 px-4 py-3 text-sm font-semibold text-night">
                  WhatsApp usually gets the fastest follow-up.
                </div>
              </div>

              <div className="space-y-4">
                {contactDetails.map((item) => {
                  const Icon = item.icon;

                  return (
                    <a
                      key={item.title}
                      href={item.href}
                      target={item.external ? "_blank" : undefined}
                      rel={item.external ? "noreferrer" : undefined}
                      className="group flex gap-4 rounded-[1.5rem] border border-brand/10 bg-muted/35 p-4 transition-all hover:-translate-y-0.5 hover:border-brand/30 hover:bg-white hover:shadow-[0_16px_32px_rgba(16,34,32,0.08)]"
                    >
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/12 text-brand transition-transform group-hover:scale-105">
                        <Icon className="size-5" />
                      </div>
                      <div className="min-w-0 flex-1 space-y-1">
                        <p className="text-sm font-black uppercase tracking-[0.16em] text-brand">
                          {item.title}
                        </p>
                        <p className="text-lg font-black text-night">
                          {item.value}
                        </p>
                        <p className="text-sm leading-7 text-muted-foreground">
                          {item.detail}
                        </p>
                      </div>
                      <ArrowRight className="mt-1 size-5 shrink-0 text-night/35 transition-transform group-hover:translate-x-1 group-hover:text-night" />
                    </a>
                  );
                })}
              </div>

              <div className="flex flex-wrap gap-3">
                {socialLinks.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full border border-brand/12 bg-brand/6 px-4 py-2 text-sm font-semibold text-night transition-colors hover:border-brand hover:bg-brand/12"
                  >
                    {link.label}
                    <ExternalLink className="size-3.5" />
                  </a>
                ))}
              </div>
            </CardContent>
          </Card>

          <div className="grid gap-6 md:grid-cols-[1.08fr_0.92fr]">
            <Card className="self-start overflow-hidden rounded-[2rem] border-brand/12 bg-white shadow-[0_18px_40px_rgba(16,34,32,0.06)]">
              <CardContent className="p-0">
                <div className="relative min-h-[260px]">
                  <Image
                    src={pageImages.contactMap}
                    alt="Map to PTTI headquarters"
                    fill
                    unoptimized
                    sizes="(min-width: 768px) 35vw, 100vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,34,32,0.02),rgba(16,34,32,0.34))]" />
                  <div className="absolute left-5 top-5 rounded-full border border-white/16 bg-[rgba(16,34,32,0.74)] px-4 py-2 text-xs font-black uppercase tracking-[0.2em] text-brand backdrop-blur">
                    Visit PTTI HQ
                  </div>
                </div>

                <div className="space-y-4 p-6">
                  <div className="space-y-2">
                    <p className="text-2xl font-black tracking-tight text-night">
                      Bangsar South, Kuala Lumpur
                    </p>
                    <p className="text-sm leading-7 text-muted-foreground">
                      Level 15, Menara PTTI, Jalan Kerinchi, Bangsar South,
                      Kuala Lumpur.
                    </p>
                  </div>

                  <a
                    href="https://maps.google.com/?q=Menara%20PTTI%20Bangsar%20South"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex rounded-full border border-brand/20 bg-white px-5 py-3 text-sm font-bold text-night shadow-[0_14px_28px_rgba(16,34,32,0.08)] transition-colors hover:border-brand hover:bg-brand/6"
                  >
                    View on Google Maps
                  </a>
                </div>
              </CardContent>
            </Card>

            <Card className="self-start overflow-hidden rounded-[2rem] border-[rgba(37,211,102,0.18)] bg-[linear-gradient(180deg,rgba(231,255,240,1),rgba(255,255,255,1))] shadow-[0_18px_40px_rgba(16,34,32,0.06)]">
              <CardContent className="flex h-full flex-col justify-between p-6">
                <div>
                  <div className="flex size-14 items-center justify-center rounded-[1.25rem] bg-[#25d366] text-white shadow-[0_16px_32px_rgba(37,211,102,0.22)]">
                    <MessageCircle className="size-7" />
                  </div>
                  <p className="mt-5 text-xs font-black uppercase tracking-[0.22em] text-[#22a957]">
                    Fastest Channel
                  </p>
                  <h3 className="mt-2 text-2xl font-black tracking-tight text-night">
                    Instant Support via WhatsApp
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-muted-foreground">
                    Connect directly with our consultants for enrolment
                    questions, schedule details, and general support.
                  </p>
                </div>

                <div className="mt-6 space-y-4">
                  <div className="flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#25d366]/10 px-3 py-2 text-xs font-semibold text-[#1f8c4b]">
                      Quick answers
                    </span>
                    <span className="rounded-full bg-[#25d366]/10 px-3 py-2 text-xs font-semibold text-[#1f8c4b]">
                      Registration help
                    </span>
                  </div>

                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex rounded-[1.25rem] bg-[#25d366] px-5 py-4 text-white shadow-[0_12px_28px_rgba(37,211,102,0.24)] transition-transform hover:-translate-y-0.5"
                  >
                    <div className="flex-1">
                      <p className="text-sm font-semibold text-white/80">
                        Chat & register
                      </p>
                      <p className="text-lg font-black">via WhatsApp</p>
                    </div>
                    <ArrowRight className="mt-1 size-5 shrink-0" />
                  </a>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-muted-foreground">
                    Available Mon - Fri, 9AM - 6PM
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <section
        id="about-ptti"
        className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8"
      >
        <div className="grid gap-8 rounded-[2rem] border border-brand/12 bg-white p-6 shadow-[0_24px_64px_rgba(16,34,32,0.08)] lg:grid-cols-[1fr_1.04fr] lg:p-8">
          <div className="relative min-h-[360px] overflow-hidden rounded-[1.75rem] lg:min-h-[520px]">
            <Image
              src={pageImages.aboutStory}
              alt="About PTTI"
              fill
              unoptimized
              sizes="(min-width: 1024px) 44vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(16,34,32,0.02),rgba(16,34,32,0.58))]" />
            <div className="absolute inset-x-5 bottom-5 rounded-[1.5rem] border border-white/16 bg-[rgba(16,34,32,0.76)] p-5 text-white backdrop-blur">
              <p className="text-xs font-black uppercase tracking-[0.22em] text-brand">
                About PTTI
              </p>
              <p className="mt-3 text-2xl font-black leading-tight">
                Education that feels ambitious, practical, and genuinely
                supportive.
              </p>
            </div>
          </div>

          <div className="space-y-8">
            <div className="space-y-4">
              <Badge className="rounded-full bg-brand/12 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-brand hover:bg-brand/12">
                Meet The Brand Behind Ask PTTI
              </Badge>
              <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
                The contact page now tells the PTTI story too.
              </h2>
              <p className="max-w-2xl text-base leading-8 text-muted-foreground md:text-lg">
                Instead of making visitors jump to a separate page before they
                trust the brand, this section gives them the context they need:
                who PTTI is, how the team teaches, and what kind of support they
                can expect after reaching out.
              </p>
            </div>

            <div className="grid gap-4">
              {aboutHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="rounded-[1.5rem] border border-brand/10 bg-muted/35 p-5"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/12 text-brand">
                        <Icon className="size-5" />
                      </div>
                      <div className="space-y-2">
                        <p className="text-lg font-black tracking-tight text-night">
                          {item.title}
                        </p>
                        <p className="text-sm leading-7 text-muted-foreground">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {aboutMetrics.map((metric) => (
                <div
                  key={metric.label}
                  className="rounded-[1.5rem] border border-brand/10 bg-night p-5"
                >
                  <p className="text-4xl font-black tracking-tight text-brand">
                    {metric.value}
                  </p>
                  <p className="mt-2 text-sm font-black uppercase tracking-[0.18em] text-white">
                    {metric.label}
                  </p>
                  {metric.detail ? (
                    <p className="mt-2 text-sm leading-6 text-white/62">
                      {metric.detail}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <Badge className="rounded-full bg-brand/12 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-brand hover:bg-brand/12">
            Why Families Choose PTTI
          </Badge>
          <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
            Clear values, clearer communication, stronger learning momentum.
          </h2>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {aboutPillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <Card
                key={pillar.title}
                className="rounded-[1.75rem] border-brand/12 bg-white shadow-[0_18px_40px_rgba(16,34,32,0.06)]"
              >
                <CardContent className="space-y-5 p-6">
                  <div className="flex size-14 items-center justify-center rounded-[1.25rem] bg-brand/12 text-brand">
                    <Icon className="size-6" />
                  </div>
                  <div className="space-y-3">
                    <h3 className="text-2xl font-black tracking-tight text-night">
                      {pillar.title}
                    </h3>
                    <p className="text-sm leading-7 text-muted-foreground">
                      {pillar.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <div className="space-y-3">
          <Badge className="rounded-full bg-brand/12 px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-brand hover:bg-brand/12">
            Helpful Next Steps
          </Badge>
          <h2 className="text-3xl font-black tracking-tight text-night md:text-5xl">
            Extra resources visitors often want after contacting the team.
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {quickLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="group rounded-[1.75rem] border border-brand/12 bg-white p-6 shadow-[0_16px_36px_rgba(16,34,32,0.04)] transition-transform hover:-translate-y-1"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.22em] text-brand">
                Original PTTI Link
              </p>
              <p className="mt-4 text-2xl font-black tracking-tight text-night">
                {link.label}
              </p>
              <p className="mt-3 text-sm leading-7 text-muted-foreground">
                Open the published resource in a new tab.
              </p>
              <div className="mt-6 inline-flex items-center gap-2 text-sm font-black text-night">
                Visit link
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </div>
            </a>
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-[2rem] bg-night px-6 py-12 shadow-[0_28px_64px_rgba(16,34,32,0.18)] md:px-10 lg:px-14">
          <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
            <div className="space-y-5">
              <Badge className="rounded-full bg-brand px-4 py-1.5 text-[10px] font-black uppercase tracking-[0.24em] text-night hover:bg-brand">
                Prefer To Explore First?
              </Badge>
              <h2 className="text-3xl font-black tracking-tight text-white md:text-5xl">
                Learn about OTC, try a free trial, then come back ready to ask
                anything.
              </h2>
              <p className="max-w-3xl text-base leading-8 text-white/72 md:text-lg">
                This keeps Ask PTTI useful for high-intent visitors while still
                supporting students and parents who want more context before
                they commit.
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row lg:justify-end">
              <Link href="/apa-itu-otc" className={pillButtonClass("brand")}>
                Apa Itu OTC?
              </Link>
              <Link
                href="/free-trial"
                className={cn(
                  pillButtonClass("light-outline"),
                  "border-white/16 text-white",
                )}
              >
                Free Trial
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
