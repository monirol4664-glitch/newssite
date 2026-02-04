import { fetchArticles } from "@/lib/actions";
import { slugify } from "@/lib/utils";
import type { ArticleWithSlug } from "@/lib/types";
import { ArticleCard } from "@/components/ArticleCard";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pagination } from "@/components/Pagination";

const ARTICLES_PER_PAGE = 10;

export default async function Home({ searchParams }: { searchParams?: { page?: string } }) {
  const articlesData = await fetchArticles();
  const articles: ArticleWithSlug[] = articlesData.map((article) => ({
    ...article,
    slug: slugify(article.Title),
  })).reverse(); // Show newest articles first

  // Pagination logic
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = Math.ceil(articles.length / ARTICLES_PER_PAGE);
  const offset = (currentPage - 1) * ARTICLES_PER_PAGE;
  const currentArticles = articles.slice(offset, offset + ARTICLES_PER_PAGE);

  return (
    <main className="flex-1">
      <section className="w-full py-12 md:py-24 lg:py-32 bg-primary text-primary-foreground">
        <div className="container px-4 md:px-6">
          <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
            <div className="flex flex-col justify-center space-y-4">
              <div className="space-y-2">
                <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none">
                  Stories That Matter, Told by You
                </h1>
                <p className="max-w-[600px] text-primary-foreground/80 md:text-xl">
                  The Aperture is a community-driven news platform. Discover insightful articles or share your own perspective with the world.
                </p>
              </div>
            </div>
            {articles[0] && (
                <Link href={`/articles/${articles[0].slug}`} className="group block overflow-hidden rounded-xl">
                    <img
                        src={articles[0].Image_URL}
                        alt={`Featured article: ${articles[0].Title}`}
                        width={550}
                        height={310}
                        className="mx-auto aspect-video object-cover object-center sm:w-full lg:order-last transition-transform duration-300 group-hover:scale-105"
                    />
                </Link>
            )}
          </div>
        </div>
      </section>
      
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="flex flex-col items-start space-y-4">
            <h2 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Latest Articles</h2>
            <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
              Explore the latest stories from our community of writers.
            </p>
          </div>
          {articles.length > 0 ? (
            <>
              <div className="grid gap-8 pt-12 sm:grid-cols-2 lg:grid-cols-3">
                {currentArticles.map((article) => (
                  <ArticleCard key={article.slug} article={article} />
                ))}
              </div>
              <Pagination currentPage={currentPage} totalPages={totalPages} basePath="/" />
            </>
          ) : (
            <div className="mt-12 text-center text-muted-foreground border-2 border-dashed border-border rounded-lg p-12">
              <h3 className="text-xl font-semibold text-foreground">No articles yet</h3>
              <p className="mt-2">No articles found. Check back later or be the first to submit one!</p>
            </div>
          )}
          <div className="w-full flex justify-center mt-12">
            <Button asChild size="lg">
              <Link href="/submit">Submit an Article</Link>
            </Button>
          </div>
        </div>
      </section>
    </main>
  );
}
