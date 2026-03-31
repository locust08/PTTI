import Image from "next/image";
import { Award } from "lucide-react";

import {
  CtaBanner,
  IconCardGrid,
  MetricGrid,
  PageHero,
  SectionHeading,
} from "@/components/site/sections";
import { aboutMetrics, aboutPillars, impactCards, pageImages } from "@/lib/site-data";

export default function AboutUsPage() {
  return (
    <div className="space-y-24 pb-24">
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <PageHero
          eyebrow="Established 2016"
          title="Empowering Students to Achieve Excellence"
          description="From a humble single classroom to one of Malaysia's best-known tuition brands, PTTI has always focused on accessible teaching and measurable student growth."
          image={pageImages.aboutHero}
        />
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_0.95fr] lg:px-8">
        <div className="space-y-8">
          <SectionHeading
            eyebrow="Our Origin"
            title="The PTTI Story"
            description="PTTI was founded with a mission to provide high-quality, accessible education that helps students excel in their examinations. Over the years, we have grown into a community of learners guided by Malaysia's most inspiring tutors."
          />
          <MetricGrid metrics={aboutMetrics} />
        </div>
        <div className="relative min-h-[420px] overflow-hidden rounded-[2rem] shadow-[0_28px_60px_rgba(16,34,32,0.12)]">
          <Image
            src={pageImages.aboutStory}
            alt="Students collaborating"
            fill
            unoptimized
            sizes="(min-width: 1024px) 45vw, 100vw"
            className="object-cover"
          />
          <div className="absolute bottom-6 left-6 rounded-[1.75rem] bg-brand px-6 py-5 text-night shadow-xl">
            <Award className="mb-3 size-8" />
            <p className="text-lg font-black leading-tight">
              Award-Winning
              <br />
              Education
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Mission & Vision"
          title="Built on clarity, trust, and academic ambition"
        />
        <IconCardGrid items={aboutPillars} />
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Impact"
          title="Making a real difference in education"
          description="These content blocks are adapted from the Stitch About Us screen to preserve the visual hierarchy while making the codebase reusable."
        />
        <IconCardGrid items={impactCards} />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <CtaBanner
          title="Ready to join our success story?"
          description="Browse the programmes, connect with our team, and see how PTTI can support the next stage of your learning journey."
          primaryHref="/courses"
          primaryLabel="Explore Courses"
          secondaryHref="/contact-us"
          secondaryLabel="Talk to PTTI"
        />
      </section>
    </div>
  );
}
