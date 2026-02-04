import Link from "next/link";
import type { ArticleWithSlug } from "@/lib/types";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface ArticleCardProps {
  article: ArticleWithSlug;
}

export function ArticleCard({ article }: ArticleCardProps) {
  const contentSnippet = article.Content.length > 100 
    ? article.Content.substring(0, 100) + "..." 
    : article.Content;

  return (
    <Link href={`/articles/${article.slug}`} className="group">
      <Card className="h-full overflow-hidden transition-all group-hover:shadow-xl group-hover:border-primary/50">
        <CardHeader className="p-0">
          <div className="aspect-video overflow-hidden">
             <img
              src={article.Image_URL}
              alt={article.Title}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>
          <div className="p-6 pb-2">
            <Badge variant="secondary" className="mb-2">{article.Category}</Badge>
            <CardTitle className="font-headline text-xl leading-snug">
              {article.Title}
            </CardTitle>
          </div>
        </CardHeader>
        <CardContent className="p-6 pt-0">
          <CardDescription>{contentSnippet}</CardDescription>
          <div className="mt-4 text-xs text-muted-foreground">
            By {article.Author} on {article.Date}
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
