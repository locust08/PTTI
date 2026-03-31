import {
  CourseCard,
  CtaBanner,
  PillRow,
  SectionHeading,
} from "@/components/site/sections";
import { courseCatalog, courseFilters } from "@/lib/site-data";

export default function CoursesPage() {
  const [featured, ...rest] = courseCatalog;

  return (
    <div className="space-y-20 pb-24">
      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 pt-10 sm:px-6 lg:px-8">
        <div className="space-y-4">
          <h1 className="text-4xl font-black tracking-tight text-night md:text-5xl">
            Our Courses &amp; Subjects
          </h1>
          <p className="max-w-3xl text-base leading-8 text-muted-foreground md:text-lg">
            Specialised online and physical tuition tailored for secondary school
            students from Form 1 to Form 5. Choose the right package to excel in
            your SPM, IGCSE, or PT3 examinations.
          </p>
        </div>
        <PillRow items={courseFilters} />
        <div className="rounded-[2rem] border border-brand/10 bg-white p-4 shadow-none lg:p-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_1fr]">
            <CourseCard {...featured} priority />
            <div className="rounded-[1.75rem] border border-dashed border-brand/15 bg-brand/5 p-8">
              <p className="text-xs font-black uppercase tracking-[0.24em] text-brand">
                Featured Programme
              </p>
              <h2 className="mt-4 text-4xl font-black tracking-tight text-night">
                {featured.title}
              </h2>
              <p className="mt-4 max-w-xl text-base leading-8 text-muted-foreground">
                Full syllabus coverage with expert tips from Malaysia&apos;s top
                tutors. Includes weekly live sessions, exclusive module books,
                and ongoing Q&amp;A support.
              </p>
              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-2xl bg-white p-4">
                  <p className="text-2xl font-black text-brand">1,200+</p>
                  <p className="text-sm font-semibold text-muted-foreground">
                    Students enrolled
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <p className="text-2xl font-black text-brand">Weekly</p>
                  <p className="text-sm font-semibold text-muted-foreground">
                    Live revision clinics
                  </p>
                </div>
                <div className="rounded-2xl bg-white p-4">
                  <p className="text-2xl font-black text-brand">24/7</p>
                  <p className="text-sm font-semibold text-muted-foreground">
                    Support access
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Available Subjects (Form 1 - Form 5)"
          title="Choose your focus area"
        />
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {rest.map((course) => (
            <CourseCard key={course.title} {...course} />
          ))}
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <CtaBanner
          title="Want the full PTTI experience?"
          description="Mix live tutoring, structured revision, exclusive notes, and continuous mentor support in one consistent learning rhythm."
          primaryHref="/contact-us"
          primaryLabel="Speak to an Advisor"
          secondaryHref="/our-tutors"
          secondaryLabel="Meet the Tutors"
        />
      </section>
    </div>
  );
}
