import Image from "next/image";
import { MessageCircle } from "lucide-react";

import {
  ContactForm,
  PageHero,
  SocialPills,
} from "@/components/site/sections";
import { contactItems, pageImages, siteConfig, socialLinks } from "@/lib/site-data";

export default function ContactUsPage() {
  return (
    <div className="space-y-20 pb-24">
      <section className="mx-auto w-full max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        <PageHero
          title="Contact Our Team"
          description="We're here to support your educational journey, from course selection to enrolment questions and general support."
          image={pageImages.contactHero}
        />
      </section>

      <section className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:px-8">
        <div className="space-y-8">
          <ContactForm />
          <div className="rounded-[2rem] border-2 border-[#25D366]/20 bg-[#25D366]/5 p-8">
            <div className="flex flex-col gap-6 md:flex-row md:items-center">
              <div className="flex size-20 items-center justify-center rounded-[1.5rem] bg-[#25D366] text-white shadow-lg">
                <MessageCircle className="size-10" />
              </div>
              <div className="space-y-4">
                <h2 className="text-3xl font-black tracking-tight text-night">
                  Instant Support via WhatsApp
                </h2>
                <p className="max-w-2xl text-base leading-8 text-muted-foreground">
                  Connect with our consultants directly for enrollment questions,
                  schedule details, or general support.
                </p>
                <a
                  href={siteConfig.whatsappUrl}
                  target="_blank"
                  className="inline-flex items-center gap-3 rounded-2xl bg-[#25D366] px-8 py-4 font-bold text-white shadow-[0_20px_40px_rgba(37,211,102,0.2)] transition-transform hover:scale-[1.01]"
                  rel="noreferrer"
                >
                  Chat &amp; Register via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>

        <aside className="space-y-8">
          <div className="rounded-[2rem] border border-brand/10 bg-white p-8">
            <h2 className="text-3xl font-black tracking-tight text-night">
              Contact Information
            </h2>
            <div className="mt-8 grid gap-6">
              {contactItems.map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-brand/12 text-brand">
                      <Icon className="size-5" />
                    </div>
                    <div className="space-y-2">
                      <p className="font-black text-night">{item.title}</p>
                      {item.lines.map((line) => (
                        <p key={line} className="text-sm leading-7 text-muted-foreground">
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <a
            href="https://maps.google.com/?q=Menara%20PTTI%20Bangsar%20South"
            target="_blank"
            rel="noreferrer"
            className="relative block min-h-[260px] overflow-hidden rounded-[2rem] border border-brand/15"
          >
            <Image
              src={pageImages.contactMap}
              alt="PTTI Kuala Lumpur location"
              fill
              unoptimized
              sizes="(min-width: 1024px) 35vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 flex items-center justify-center bg-brand/10">
              <div className="rounded-full border border-brand/40 bg-white/90 px-5 py-2 text-xs font-black uppercase tracking-[0.2em] text-night shadow-lg">
                View on Google Maps
              </div>
            </div>
          </a>

          <div className="rounded-[2rem] border border-brand/10 bg-white p-8">
            <h3 className="text-xl font-black tracking-tight text-night">
              Follow Our Socials
            </h3>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              Stay connected with updates, free tips, and student stories.
            </p>
            <div className="mt-6">
              <SocialPills items={socialLinks} />
            </div>
          </div>
        </aside>
      </section>
    </div>
  );
}
