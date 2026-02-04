"use client";

import Link from "next/link";
import { Menu, Newspaper } from "lucide-react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetClose,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { slugify } from "@/lib/utils";

const baseNavLinks = [
  { href: "/", label: "Home" },
];

const otherNavLinks = [
    { href: "/about", label: "About Us" },
    { href: "/contact", label: "Contact Us" },
]

export function Header({ categories = [] }: { categories?: string[] }) {
  const categoryLinks = categories.map(category => ({
    href: `/categories/${slugify(category)}`,
    label: category,
  }));
  
  const navLinks = [
    ...baseNavLinks,
    ...categoryLinks,
    ...otherNavLinks
  ];

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center">
        <div className="mr-6 flex items-center">
          <Link href="/" className="flex items-center gap-2">
            <Newspaper className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold text-primary">
              The Aperture
            </span>
          </Link>
        </div>
        <nav className="hidden items-center space-x-6 text-sm font-medium md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-accent-foreground text-foreground/80 hover:text-foreground"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="flex flex-1 items-center justify-end space-x-4">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="md:hidden">
                <Menu className="h-5 w-5" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <SheetTitle className="sr-only">Menu</SheetTitle>
              <SheetDescription className="sr-only">A list of navigation links for the site.</SheetDescription>
              <nav className="flex flex-col space-y-4 pt-6">
                <Link href="/" className="flex items-center gap-2 mb-4">
                    <Newspaper className="h-6 w-6 text-primary" />
                    <span className="font-headline text-xl font-bold text-primary">
                    The Aperture
                    </span>
                </Link>
                {navLinks.map((link) => (
                  <SheetClose asChild key={link.href}>
                    <Link
                      href={link.href}
                      className="rounded-md p-2 font-medium transition-colors hover:bg-accent hover:text-accent-foreground"
                    >
                      {link.label}
                    </Link>
                  </SheetClose>
                ))}
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
