import { ArticleForm } from "@/components/ArticleForm";

export const metadata = {
  title: "Submit an Article",
  description: "Share your story with the world. Submit your article to The Aperture for review."
}

export default function SubmitPage() {
  return (
    <main className="flex-1 py-12 md:py-24">
      <div className="container max-w-2xl px-4 md:px-6">
        <div className="space-y-4 text-center">
          <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">Share Your Story</h1>
          <p className="text-muted-foreground md:text-xl">
            We invite you to contribute to The Aperture. Fill out the form below to submit your article for review.
          </p>
        </div>
        <div className="mt-12">
          <ArticleForm />
        </div>
      </div>
    </main>
  );
}
