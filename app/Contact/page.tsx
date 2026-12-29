import Container from "@/components/containers";
import Link from "next/link";
import { Github, Linkedin, Mail } from "lucide-react";

export const metadata = {
  title: "Contact | Kanishk Jain",
  description: "Contact Kanishk Jain for software engineering and AI engineering opportunities.",
};

const contactLinks = [
  { label: "kanishk.jain0510@gmail.com", href: "mailto:kanishk.jain0510@gmail.com", icon: Mail },
  { label: "github.com/knyshk", href: "https://github.com/knyshk", icon: Github },
  { label: "linkedin.com/in/kanishk-jain-ai", href: "https://linkedin.com/in/kanishk-jain-ai", icon: Linkedin },
];

export default function Contact() {
  return (
    <Container className="relative mx-auto min-h-screen px-5 pt-24 sm:px-8 md:px-10 md:pt-28 md:pb-10">
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
      <h1 className="font-custom text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50"><span className="link--elara">Contact</span></h1>
      <p className="mt-3 max-w-lg font-custom2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">For opportunities, collaborations or questions about my projects, reach out through email or connect with me.</p>
      <div className="mt-8 flex max-w-full flex-col gap-4 text-sm">
        {contactLinks.map(({ label, href, icon: Icon }) => (
          <Link key={href} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noreferrer" : undefined} className="flex min-w-0 items-start gap-3 break-words text-neutral-700 transition hover:text-black dark:text-neutral-300 dark:hover:text-white">
            <Icon size={18} className="mt-0.5 shrink-0" />
            <span className="min-w-0 break-all">{label}</span>
          </Link>
        ))}
      </div>
    </Container>
  );
}
