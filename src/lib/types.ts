export interface Article {
  Date: string;
  Title: string;
  Author: string;
  Category: string;
  Image_URL: string;
  Content: string;
}

export interface ArticleWithSlug extends Article {
  slug: string;
}
