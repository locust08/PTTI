import Image from "next/image";
import Link from "next/link";

import { quickLinks, siteConfig, socialLinks } from "@/lib/ptti-data";

export function SiteFooter() {
  return (
    <footer className="border-t border-brand/10 bg-night py-16 text-white">
      <div className="mx-auto grid w-full max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-[1.1fr_0.9fr_0.8fr] lg:px-8">
        <div className="space-y-5">
          <Image
            src={siteConfig.footerLogoUrl}
            alt={siteConfig.name}
            width={190}
            height={66}
            unoptimized
            className="h-12 w-auto object-contain"
          />
          <p className="max-w-md text-sm leading-7 text-white/70">
            {siteConfig.description}
          </p>
          <div className="flex flex-wrap gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="rounded-full border border-white/12 px-4 py-2 text-sm font-semibold text-white/80 transition-colors hover:border-brand hover:bg-brand hover:text-night"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-5 text-base font-bold">Quick Links</h3>
          <div className="grid gap-3 text-sm text-white/70">
            {quickLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                target="_blank"
                rel="noreferrer"
                className="transition-colors hover:text-brand"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-5">
          <h3 className="text-base font-bold">Ask PTTI</h3>
          <div className="space-y-3 text-sm text-white/70">
            <p>Whatsapp: {siteConfig.whatsappLabel}</p>
            <p>Phone: {siteConfig.phone}</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={siteConfig.whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full bg-brand px-5 py-3 text-sm font-bold text-night transition-colors hover:bg-brand/90"
            >
              {siteConfig.whatsappLabel}
            </a>
            <Link
              href="/ask-ptti"
              className="inline-flex items-center rounded-full border border-white/14 px-5 py-3 text-sm font-bold text-white transition-colors hover:border-brand hover:text-brand"
            >
              Contact Page
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto mt-12 flex w-full max-w-7xl flex-col gap-3 border-t border-white/10 px-4 pt-6 text-sm text-white/60 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
        <p>Copyright 2026 PTTI GROUP SDN BHD</p>
        <p>{siteConfig.phone}</p>
      </div>
    </footer>
  );
}
