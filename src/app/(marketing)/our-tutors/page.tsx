import {
  CtaBanner,
  PillRow,
  SectionHeading,
  TestimonialGrid,
  TutorCard,
} from "@/components/site/sections";
import { tutorFilters, tutorTestimonials, tutors } from "@/lib/site-data";

export default function OurTutorsPage() {
  return (
    <div className="space-y-20 pb-24">
      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 pt-10 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-black tracking-tight text-night md:text-5xl">
            Our Expert Tutors
          </h1>
          <p className="max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
            Learn from industry-leading educators who are passionate about student
            success and academic excellence. Our tutors bring years of experience
            and proven results.
          </p>
        </div>
        <PillRow items={tutorFilters} />
        <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          {tutors.map((tutor, index) => (
            <TutorCard key={tutor.name} tutor={tutor} priority={index === 0} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="What Our Students Say"
          title="Tutors that students genuinely remember"
          center
        />
        <TestimonialGrid items={tutorTestimonials} />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <CtaBanner
          title="Ready to boost your grades?"
          description="Choose a tutor, join a course, and give your study plan the structure it deserves."
          primaryHref="/courses"
          primaryLabel="See Courses"
          secondaryHref="/contact-us"
          secondaryLabel="Talk to PTTI"
        />
      </section>
    </div>
  );
}
