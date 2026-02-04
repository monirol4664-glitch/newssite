import Image from 'next/image';

export const metadata = {
  title: 'About Us',
  description: 'Learn more about The Aperture and our mission to empower community voices.',
};

export default function AboutPage() {
  return (
    <main className="flex-1 py-12 md:py-24 bg-background">
      <div className="container max-w-4xl px-4 md:px-6">
        <div className="space-y-6">
          <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl">
            About The Aperture
          </h1>
          <div className="aspect-video overflow-hidden rounded-xl">
            <Image
              src="https://picsum.photos/seed/about-us/1200/675"
              alt="A diverse group of people collaborating"
              width={1200}
              height={675}
              className="h-full w-full object-cover"
              data-ai-hint="collaboration team"
            />
          </div>
          <div className="text-lg leading-relaxed text-foreground/90 space-y-4 lg:text-xl lg:leading-9">
            <p>
              Welcome to The Aperture, a unique space in the digital world where stories unfold and voices are heard. We were founded on a simple yet powerful belief: that everyone has a story worth sharing and an perspective that can enlighten others. In an era of fast-paced news cycles and fleeting headlines, we aim to be a sanctuary for thoughtful journalism, in-depth analysis, and personal narratives that often go untold.
            </p>
            <p>
              Our platform is built for the community, by the community. We are not just a news site; we are a collective of writers, thinkers, and readers who are passionate about understanding the world in all its complexity. From groundbreaking technology and political discourse to the quiet moments of everyday life, The Aperture is dedicated to capturing the full spectrum of human experience. We invite you to join us, either as a reader or a contributor, in this journey of discovery and connection.
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}
