import { fetchArticles } from "@/lib/actions";
import { slugify } from "@/lib/utils";
import type { Article, ArticleWithSlug } from "@/lib/types";
import { ArticleCard } from "@/components/ArticleCard";
import { notFound } from "next/navigation";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { Pagination } from "@/components/Pagination";

const ARTICLES_PER_PAGE = 10;

type Props = {
  params: { slug: string };
  searchParams?: { page?: string };
};

export async function generateMetadata({ params }: Props) {
    const { slug } = params;
    const articles = await fetchArticles();
    const categoryName = articles.find(article => slugify(article.Category) === slug)?.Category;

    if (!categoryName) {
        return {
            title: "Category Not Found",
        };
    }

    return {
        title: `Category: ${categoryName}`,
        description: `Articles in the ${categoryName} category.`,
    };
}


export async function generateStaticParams() {
  try {
    const articles = await fetchArticles();
    const categories = [...new Set(articles.map((article: Article) => article.Category))];
    return categories.map((category) => ({
      slug: slugify(category),
    }));
  } catch (error) {
    console.error("Failed to generate static params for categories:", error)
    return [];
  }
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = params;
  const articlesData = await fetchArticles();
  
  const categoryName = articlesData.find(article => slugify(article.Category) === slug)?.Category;

  if (!categoryName) {
    notFound();
  }
  
  const filteredArticles: ArticleWithSlug[] = articlesData
    .filter(article => slugify(article.Category) === slug)
    .map((article) => ({
      ...article,
      slug: slugify(article.Title),
    })).reverse(); // Show newest first

  // Pagination logic
  const currentPage = Number(searchParams?.page) || 1;
  const totalPages = Math.ceil(filteredArticles.length / ARTICLES_PER_PAGE);
  const offset = (currentPage - 1) * ARTICLES_PER_PAGE;
  const currentArticles = filteredArticles.slice(offset, offset + ARTICLES_PER_PAGE);


  return (
    <main className="flex-1 py-12 md:py-24 lg:py-32">
      <div className="container px-4 md:px-6">
        <div className="flex flex-col items-start space-y-4 mb-12">
          <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Category: {categoryName}
          </h1>
          <p className="max-w-[900px] text-muted-foreground md:text-xl/relaxed lg:text-base/relaxed xl:text-xl/relaxed">
            Exploring stories from our community in the &quot;{categoryName}&quot; category.
          </p>
        </div>
        {filteredArticles.length > 0 ? (
          <>
            <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {currentArticles.map((article) => (
                <ArticleCard key={article.slug} article={article} />
              ))}
            </div>
            <Pagination currentPage={currentPage} totalPages={totalPages} basePath={`/categories/${slug}`} />
          </>
        ) : (
          <div className="text-center text-muted-foreground border-2 border-dashed border-border rounded-lg p-12">
            <h3 className="text-xl font-semibold text-foreground">No articles in this category yet</h3>
            <p className="mt-2">Why not be the first to contribute?</p>
             <Button asChild size="lg" className="mt-6">
              <Link href="/submit">Submit an Article</Link>
            </Button>
          </div>
        )}
      </div>
    </main>
  );
}
