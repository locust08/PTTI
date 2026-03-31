import {
  CtaBanner,
  IconCardGrid,
  PageHero,
  SectionHeading,
  StoryHighlight,
  SuccessStoryGrid,
} from "@/components/site/sections";
import {
  pageImages,
  successCategories,
  successHighlights,
  successStories,
} from "@/lib/site-data";

export default function SuccessStoriesPage() {
  return (
    <div className="space-y-20 pb-24">
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <PageHero
          eyebrow="Our Pride"
          title="Student Success Stories"
          description="Secondary school tuition for Form 1 to Form 5 students in Malaysia. Real journeys of transformation and academic excellence from our learning community."
          image={pageImages.successHero}
        />
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Inspiring Journeys"
          title="Stories that turn motivation into evidence"
          center
        />
        <IconCardGrid items={successCategories} columns="sm:grid-cols-2 lg:grid-cols-5" />
      </section>

      <section className="mx-auto w-full max-w-7xl space-y-10 px-4 sm:px-6 lg:px-8">
        <SuccessStoryGrid items={successStories} />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <StoryHighlight
          title="From Failing Add-Maths to Form 5 Top Scorer"
          description="Kevin struggled with foundational Malaysian secondary school concepts for years. Through our personalised intensive programme, he rebuilt the basics, regained confidence, and finished his Form 5 cycle as one of the top scorers in his cohort."
          image={pageImages.successCaseStudy}
          items={successHighlights}
        />
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <CtaBanner
          title="Are you ready to be our next success story?"
          description="Join thousands of Form 1 to Form 5 students in Malaysia who have unlocked their true potential with PTTI."
          primaryHref="/courses"
          primaryLabel="Start Your Free Trial"
          secondaryHref="/contact-us"
          secondaryLabel="Contact Academic Advisor"
        />
      </section>
    </div>
  );
}
