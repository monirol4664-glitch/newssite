import { notFound } from "next/navigation";
import { fetchArticles } from "@/lib/actions";
import { slugify } from "@/lib/utils";
import type { Article } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";

type Props = {
  params: { slug: string };
};

export async function generateMetadata({ params }: Props) {
  const { slug } = params;
  const articles = await fetchArticles();
  const article = articles.find((p: Article) => slugify(p.Title) === slug);

  if (!article) {
    return {
      title: "Article Not Found",
    };
  }

  return {
    title: `${article.Title} | The Aperture`,
    description: article.Content.substring(0, 150),
  };
}


export async function generateStaticParams() {
  try {
    const articles = await fetchArticles();
    return articles.map((article) => ({
      slug: slugify(article.Title),
    }));
  } catch (error) {
    console.error("Failed to generate static params:", error)
    return [];
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = params;
  const articles = await fetchArticles();
  const article = articles.find((p: Article) => slugify(p.Title) === slug);

  if (!article) {
    notFound();
  }

  return (
    <main className="flex-1 py-12 md:py-20 bg-background">
      <div className="container px-4 md:px-6">
        <article className="mx-auto max-w-3xl">
          <div className="space-y-4 text-center">
            <Badge>{article.Category}</Badge>
            <h1 className="font-headline text-4xl font-bold tracking-tight lg:text-5xl lg:leading-tight">
              {article.Title}
            </h1>
            <p className="text-muted-foreground">
              Posted by {article.Author} on {article.Date}
            </p>
          </div>
          
          <div className="my-8 md:my-12 aspect-video overflow-hidden rounded-xl">
            <img
              src={article.Image_URL}
              alt={article.Title}
              className="h-full w-full object-cover"
            />
          </div>

          <div 
            className="text-lg leading-relaxed text-foreground/90 space-y-6 lg:text-xl lg:leading-9"
            style={{whiteSpace: 'pre-wrap'}}
          >
            {article.Content}
          </div>
          
          <Separator className="my-12 md:my-16" />

          <div className="text-center">
              <p className="text-sm text-muted-foreground">End of article.</p>
          </div>
        </article>
      </div>
    </main>
  );
}
