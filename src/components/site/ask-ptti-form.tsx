"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

function buildWhatsappMessage(formData: FormData) {
  const fullName = String(formData.get("fullName") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const phoneNumber = String(formData.get("phoneNumber") ?? "").trim();
  const subject = String(formData.get("subject") ?? "").trim();
  const message = String(formData.get("message") ?? "").trim();

  return [
    "Hello PTTI, I would like to ask about your tuition services.",
    "",
    `Name: ${fullName}`,
    `Email: ${email || "-"}`,
    `Phone: ${phoneNumber}`,
    `Subject: ${subject}`,
    "",
    "Message:",
    message,
  ].join("\n");
}

export function AskPttiForm({ whatsappUrl }: { whatsappUrl: string }) {
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const form = event.currentTarget;
    const formData = new FormData(form);
    const summary = buildWhatsappMessage(formData);

    let copied = false;

    try {
      await navigator.clipboard.writeText(summary);
      copied = true;
    } catch {
      copied = false;
    }

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");

    setStatusMessage(
      copied
        ? "WhatsApp opened in a new tab and your enquiry was copied, so you can paste it directly. If you do not see the tab, use the WhatsApp links on this page."
        : "We opened WhatsApp in a new tab. If the tab did not appear, use the WhatsApp links on this page and paste your details manually.",
    );

    form.reset();
  }

  return (
    <form className="grid gap-5" onSubmit={handleSubmit}>
      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2.5 text-sm font-semibold text-night">
          <span>Full Name</span>
          <Input
            aria-label="Full Name"
            name="fullName"
            placeholder="John Doe"
            required
            className="h-[3.25rem] rounded-[1rem] border-brand/10 bg-white px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
          />
        </label>
        <label className="grid gap-2.5 text-sm font-semibold text-night">
          <span>Email Address</span>
          <Input
            aria-label="Email Address"
            name="email"
            type="email"
            placeholder="john@example.com"
            className="h-[3.25rem] rounded-[1rem] border-brand/10 bg-white px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
          />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="grid gap-2.5 text-sm font-semibold text-night">
          <span>Phone Number</span>
          <Input
            aria-label="Phone Number"
            name="phoneNumber"
            placeholder="+60 12-345 6789"
            required
            className="h-[3.25rem] rounded-[1rem] border-brand/10 bg-white px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
          />
        </label>
        <label className="grid gap-2.5 text-sm font-semibold text-night">
          <span>Subject</span>
          <select
            aria-label="Subject"
            name="subject"
            className="h-[3.25rem] rounded-[1rem] border border-brand/10 bg-white px-4 text-sm text-night outline-none transition focus:border-ring focus:ring-3 focus:ring-ring/50"
            defaultValue="General Inquiry"
          >
            <option>General Inquiry</option>
            <option>Registration Help</option>
            <option>Class Schedule</option>
            <option>Subject Recommendation</option>
            <option>Technical Support</option>
          </select>
        </label>
      </div>

      <label className="grid gap-2.5 text-sm font-semibold text-night">
        <span>Message</span>
        <Textarea
          aria-label="Message"
          name="message"
          placeholder="How can we help you?"
          required
          className="min-h-40 rounded-[1.4rem] border-brand/10 bg-white px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)]"
        />
      </label>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="submit"
          className="inline-flex h-14 items-center justify-center gap-1.5 rounded-[1rem] bg-brand px-6 text-sm font-black uppercase tracking-[0.16em] text-night shadow-[0_18px_36px_rgba(19,236,218,0.2)] transition-colors hover:bg-brand/90"
        >
          Continue on WhatsApp
          <ArrowRight className="size-4" />
        </button>
        <p className="max-w-sm text-sm leading-6 text-muted-foreground">
          Prefer something faster? Use WhatsApp for quick enrolment and schedule
          questions.
        </p>
      </div>

      {statusMessage ? (
        <p className="rounded-[1rem] border border-brand/12 bg-brand/6 px-4 py-3 text-sm leading-6 text-night/80">
          {statusMessage}
        </p>
      ) : null}
    </form>
  );
}
