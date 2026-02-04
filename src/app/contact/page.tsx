import { Github, Twitter, Linkedin } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export const metadata = {
  title: 'Contact Us',
  description: 'Get in touch with The Aperture team.',
};

const socialLinks = [
  {
    name: 'Twitter',
    icon: Twitter,
    username: '@YourUsername',
    url: 'https://twitter.com/YourUsername',
  },
  {
    name: 'GitHub',
    icon: Github,
    username: 'your-github',
    url: 'https://github.com/your-github',
  },
  {
    name: 'LinkedIn',
    icon: Linkedin,
    username: 'Your Name',
    url: 'https://linkedin.com/in/your-profile',
  },
];

export default function ContactPage() {
  return (
    <main className="flex-1 py-12 md:py-24">
      <div className="container max-w-2xl px-4 md:px-6">
        <div className="space-y-4 text-center">
          <h1 className="font-headline text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl">
            Get In Touch
          </h1>
          <p className="text-muted-foreground md:text-xl">
            Connect with us on social media. We'd love to hear from you!
          </p>
        </div>
        <div className="mt-12">
          <Card>
            <CardHeader>
              <CardTitle>Our Socials</CardTitle>
              <CardDescription>
                Follow us, message us, or collaborate with us.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {socialLinks.map((social) => (
                <div key={social.name} className="flex items-center justify-between rounded-lg border p-4">
                  <div className="flex items-center gap-4">
                    <social.icon className="h-8 w-8 text-primary" />
                    <div>
                      <h3 className="font-semibold">{social.name}</h3>
                      <p className="text-sm text-muted-foreground">{social.username}</p>
                    </div>
                  </div>
                  <Button asChild variant="outline">
                    <Link href={social.url} target="_blank" rel="noopener noreferrer">
                      Follow
                    </Link>
                  </Button>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
