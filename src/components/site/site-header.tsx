"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";

import { Button, buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { navItems, siteConfig } from "@/lib/ptti-data";
import { cn } from "@/lib/utils";

function isActive(pathname: string, href: string) {
  if (href === "/") {
    return pathname === "/";
  }

  return pathname.startsWith(href);
}

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-brand/10 bg-white/92 backdrop-blur-xl">
      <div className="mx-auto flex h-[4.5rem] w-full max-w-7xl items-center justify-between gap-6 px-4 sm:px-6 lg:px-8">
        <Link className="shrink-0" href="/">
          <Image
            src={siteConfig.headerLogoUrl}
            alt={siteConfig.name}
            width={164}
            height={56}
            priority
            unoptimized
            className="h-10 w-auto rounded-md object-contain"
          />
        </Link>

        <nav className="hidden flex-1 items-center justify-center gap-7 md:flex">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-bold transition-colors hover:text-brand",
                isActive(pathname, item.href) ? "text-brand" : "text-night/80",
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden shrink-0 items-center gap-3 md:flex">
          <a
            href={siteConfig.loginUrl}
            className={cn(
              buttonVariants({ variant: "ghost" }),
              "h-10 rounded-full bg-brand/10 px-5 text-sm font-bold text-night hover:bg-brand/15",
            )}
          >
            Log in
          </a>
          <a
            href={siteConfig.registerUrl}
            className={cn(
              buttonVariants(),
              "h-10 rounded-full bg-brand px-5 text-sm font-bold text-night shadow-[0_16px_36px_rgba(19,236,218,0.24)] hover:bg-brand/90",
            )}
          >
            Create account
          </a>
        </div>

        <Sheet>
          <SheetTrigger
            render={
              <Button
                variant="ghost"
                size="icon"
                className="rounded-full border border-brand/12 text-night hover:bg-brand/10 md:hidden"
              />
            }
          >
            <Menu className="size-5" />
            <span className="sr-only">Open navigation menu</span>
          </SheetTrigger>
          <SheetContent
            side="right"
            className="w-[88vw] border-brand/10 bg-white sm:max-w-sm"
          >
            <SheetHeader className="text-left">
              <Image
                src={siteConfig.headerLogoUrl}
                alt={siteConfig.name}
                width={150}
                height={48}
                unoptimized
                className="mb-3 h-10 w-auto rounded-md object-contain"
              />
              <SheetTitle className="text-night">{siteConfig.name}</SheetTitle>
              <SheetDescription>{siteConfig.description}</SheetDescription>
            </SheetHeader>
            <div className="mt-8 flex flex-col gap-2">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    buttonVariants({ variant: "ghost" }),
                    "justify-start rounded-2xl px-4 py-6 text-base font-semibold",
                    isActive(pathname, item.href)
                      ? "bg-brand/12 text-brand hover:bg-brand/16 hover:text-brand"
                      : "text-night/80 hover:bg-brand/10 hover:text-night",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
            <div className="mt-8 grid gap-3">
              <a
                href={siteConfig.registerUrl}
                className={cn(
                  buttonVariants(),
                  "rounded-2xl bg-brand py-6 font-bold text-night hover:bg-brand/90",
                )}
              >
                Create account
              </a>
              <a
                href={siteConfig.loginUrl}
                className={cn(
                  buttonVariants({ variant: "outline" }),
                  "rounded-2xl border-brand/20 py-6 text-night hover:bg-brand/10",
                )}
              >
                Log in
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
