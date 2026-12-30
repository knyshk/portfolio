"use client";

import { useState, type FormEvent } from "react";
import { Github, Linkedin, Mail, Phone, Send } from "lucide-react";

const contactLinks = [
  { label: "kanishk.jain0510@gmail.com", href: "mailto:kanishk.jain0510@gmail.com", icon: Mail },
  { label: "+91 7877807017", href: "tel:+917877807017", icon: Phone },
  { label: "GitHub", href: "https://github.com/knyshk", icon: Github },
  { label: "LinkedIn", href: "https://linkedin.com/in/kanishk-jain-ai", icon: Linkedin },
];

export default function GetInTouch() {
  const [formStatus, setFormStatus] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormStatus("Sending...");

    const form = event.currentTarget;
    const formData = new FormData(form);
    const body = new URLSearchParams();

    formData.forEach((value, key) => {
      if (typeof value === "string") body.append(key, value);
    });

    try {
      const response = await fetch("/__forms.html", {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: body.toString(),
      });

      if (!response.ok) throw new Error("Submission failed");

      setFormStatus("Message submitted successfully.");
      form.reset();
    } catch {
      setFormStatus("Unable to send your message. Please try again.");
    }
  }

  return (
    <section id="contact" className="relative z-10 mb-12 mt-10 scroll-mt-24">
      <div className="mb-3 border-t border-[var(--pattern-fg)]" />
      <h2 className="py-2 font-custom text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50">
        <span className="link--elara">Get in touch</span>
      </h2>
      <div className="mb-4 border-t border-[var(--pattern-fg)]" />
      <p className="mb-5 max-w-2xl text-sm leading-6 text-neutral-600 dark:text-neutral-400">
        Have a project, opportunity or question? Send a message using the form below.
      </p>

      <div className="mb-7 flex flex-wrap gap-x-6 gap-y-3 text-sm">
        {contactLinks.map(({ label, href, icon: Icon }) => (
          <a key={href} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="inline-flex items-center gap-2 text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white">
            <Icon size={15} /> {label}
          </a>
        ))}
      </div>

      <form
        name="portfolio-enquiry"
        onSubmit={handleSubmit}
        className="grid max-w-2xl gap-4"
      >
        <input type="hidden" name="form-name" value="portfolio-enquiry" />
        <div className="hidden">
          <label>Leave this field empty: <input name="bot-field" /></label>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <label className="grid gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
            Your name
            <input name="name" type="text" required maxLength={100} autoComplete="name" placeholder="Name" className="h-11 rounded-lg border border-neutral-300 bg-transparent px-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-600 dark:border-neutral-700 dark:text-neutral-100 dark:focus:border-neutral-300" />
          </label>
          <label className="grid gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
            Your email
            <input name="email" type="email" required maxLength={254} autoComplete="email" placeholder="you@example.com" className="h-11 rounded-lg border border-neutral-300 bg-transparent px-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-600 dark:border-neutral-700 dark:text-neutral-100 dark:focus:border-neutral-300" />
          </label>
        </div>
        <label className="grid gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
          Subject
          <input name="subject" type="text" required maxLength={150} placeholder="What is this about?" className="h-11 rounded-lg border border-neutral-300 bg-transparent px-3 text-sm text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-600 dark:border-neutral-700 dark:text-neutral-100 dark:focus:border-neutral-300" />
        </label>
        <label className="grid gap-1.5 text-xs font-medium text-neutral-600 dark:text-neutral-400">
          Message
          <textarea name="message" required minLength={10} maxLength={5000} rows={6} placeholder="Write your message..." className="resize-y rounded-lg border border-neutral-300 bg-transparent px-3 py-3 text-sm leading-6 text-neutral-900 outline-none transition placeholder:text-neutral-400 focus:border-neutral-600 dark:border-neutral-700 dark:text-neutral-100 dark:focus:border-neutral-300" />
        </label>
        <button type="submit" disabled={formStatus === "Sending..."} className="inline-flex h-11 w-fit items-center gap-2 rounded-lg bg-neutral-900 px-5 text-sm font-medium text-white transition hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-neutral-100 dark:text-neutral-950 dark:hover:bg-white">
          {formStatus === "Sending..." ? "Sending..." : "Send message"} <Send size={15} />
        </button>
        <p aria-live="polite" className="text-xs leading-5 text-neutral-500 dark:text-neutral-500">
          {formStatus || "Enquiries are submitted securely through the website hosting provider. Email notifications must be enabled in the site form settings."}
        </p>
      </form>
    </section>
  );
}
