import { ArticleCard, CtaBanner, FeaturedStory, PillRow } from "@/components/site/sections";
import { blogArticles, blogCategories, pageImages } from "@/lib/site-data";

export default function BlogNewsPage() {
  return (
    <div className="space-y-20 pb-24">
      <section className="mx-auto w-full max-w-7xl space-y-8 px-4 pt-10 sm:px-6 lg:px-8">
        <FeaturedStory
          title="Mastering SPM 2024: The Ultimate Guide for Success"
          description="Our top tutors have compiled a practical breakdown of exam formats, revision priorities, and the high-probability topics students should prepare for now."
          image={pageImages.blogHero}
        />
        <PillRow items={blogCategories} />
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-6 px-4 sm:px-6 md:grid-cols-2 lg:grid-cols-3 lg:px-8">
        {blogArticles.map((article) => (
          <ArticleCard key={article.title} article={article} />
        ))}
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <CtaBanner
          title="Stay ahead in your exams"
          description="Follow the latest study tactics, tutor insights, and school-year updates that matter to ambitious Malaysian students."
          primaryHref="/courses"
          primaryLabel="Join a Course"
          secondaryHref="/contact-us"
          secondaryLabel="Ask a Question"
        />
      </section>
    </div>
  );
}
