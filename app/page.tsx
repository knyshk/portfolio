"use client";

import Container from "@/components/containers";
import Projects from "@/components/projects";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import Timeline from "@/components/timeline";
import GithubGraph from "@/components/githubgraph";
import Skills from "@/components/skills";
import GetInTouch from "@/components/get-in-touch";
import Link from "next/link";
import type { ReactNode } from "react";

const socials = [
  { name: "GitHub", icon: Github, url: "https://github.com/knyshk" },
  { name: "LinkedIn", icon: Linkedin, url: "https://linkedin.com/in/kanishk-jain-ai" },
  { name: "Email", icon: Mail, url: "mailto:kanishk.jain0510@gmail.com" },
  { name: "Resume", icon: FileText, url: "/Kanishk_Jain_Resume.pdf" },
];

function SectionHeading({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="mb-3 border-t border-[var(--pattern-fg)]" />
      <h2 className="py-2 font-custom text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-neutral-50">
        <span className="link--elara">{children}</span>
      </h2>
      <div className="mb-4 border-t border-[var(--pattern-fg)]" />
    </>
  );
}

export default function Home() {
  return (
    <div className="relative flex min-h-screen justify-center overflow-hidden font-sans">
      <Container className="mx-auto min-h-screen px-5 pt-24 sm:px-8 md:px-14 md:pt-28 md:pb-10">
        <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
        <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />

        <header className="relative flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="mb-1 text-xs font-medium uppercase tracking-[0.18em] text-neutral-500 dark:text-neutral-400">AI Engineering · Software Development</p>
            <h1 className="font-custom text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl dark:text-neutral-50">
              <span className="link--elara">Kanishk Jain</span>
            </h1>
          </div>
          <nav aria-label="Social links" className="flex flex-wrap items-center gap-4">
            {socials.map((social) => {
              const Icon = social.icon;
              const external = social.url.startsWith("http");
              return (
                <Link key={social.name} href={social.url} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined} aria-label={social.name} title={social.name} className="inline-flex min-h-9 min-w-9 items-center justify-center rounded-md text-neutral-600 transition hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white">
                  <Icon size={18} />
                </Link>
              );
            })}
          </nav>
        </header>

        <div className="mt-4 max-w-2xl space-y-2 font-custom2 text-sm leading-7 text-neutral-700 dark:text-neutral-300">
          <p>Final-year B.Tech student in Computer Science and Artificial Intelligence at JK Lakshmipat University, with a semester exchange at IIT Jammu.</p>
          <p>I build multi-agent AI systems, RAG applications and full-stack software, with a focus on reliable backend architecture, practical LLM integration and useful products.</p>
        </div>

        <div className="my-7 border-t border-[var(--pattern-fg)]" />

        <section aria-labelledby="featured-work">
          <div className="mb-2 flex flex-wrap items-end justify-between gap-2">
            <div>
              <h2 id="featured-work" className="font-custom text-2xl font-bold tracking-tight text-neutral-900 sm:text-3xl dark:text-neutral-50">Selected projects</h2>
              <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">A selection of applied AI and software engineering work.</p>
            </div>
            <Link href="/projects" className="text-sm underline underline-offset-4 text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white">All projects</Link>
          </div>
          <Projects />
        </section>

        <div className="my-2 border-t border-[var(--pattern-fg)]" />
        <Timeline />

        <section className="mt-8">
          <SectionHeading>Technical expertise</SectionHeading>
          <Skills />
        </section>

        <section className="mt-8">
          <SectionHeading>Education</SectionHeading>
          <div className="space-y-5 text-sm">
            <article>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">B.Tech, Computer Science and Artificial Intelligence</h3>
              <p className="mt-1 text-neutral-600 dark:text-neutral-400">JK Lakshmipat University · Aug 2023 to Present · CGPA 7.51</p>
              <p className="mt-1 leading-6 text-neutral-600 dark:text-neutral-400">Merit scholarships: 100% in Year 1, 75% in Year 2, and 50% in Years 3 and 4.</p>
            </article>
            <article>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Semester Exchange, Computer Science and Engineering</h3>
              <p className="mt-1 text-neutral-600 dark:text-neutral-400">IIT Jammu · Jan 2025 to May 2025</p>
              <p className="mt-1 leading-6 text-neutral-600 dark:text-neutral-400">Coursework: Design and Analysis of Algorithms, Principles of Programming Languages, and Computer Networks.</p>
            </article>
          </div>
        </section>

        <section className="mt-8">
          <SectionHeading>Research, certifications and activities</SectionHeading>
          <div className="space-y-4 text-sm leading-6 text-neutral-700 dark:text-neutral-300">
            <article>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Research</h3>
              <p>“AI in India’s Criminal Justice System: Bias, Failures, and Accountability” · Co-authored with Tanveer Kanderiya at JKLU. Research manuscript examining bias, reliability and accountability in AI-assisted criminal justice.</p>
            </article>
            <article>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Selected certifications</h3>
              <ul className="mt-1 list-disc space-y-1 pl-5">
                <li>Software Testing · NPTEL Elite, 75%, Top 2% · 2026</li>
                <li>Exploratory Data Analysis for Data Science with R · NPTEL Elite, 85% · 2026</li>
                <li>Python Programming · University of Michigan, Coursera</li>
                <li>C for Everyone · UC Santa Cruz, Coursera</li>
                <li>Introduction to Web Development · IBM, Coursera</li>
                <li>AI Vicharana Shala · IIT Ropar AI Bootcamp</li>
              </ul>
            </article>
            <article>
              <h3 className="font-semibold text-neutral-900 dark:text-neutral-100">Leadership and activities</h3>
              <p>Event Coordinator, Nakshatra Astronomy Club at JKLU · Sep 2023 to Apr 2024. Helped organise stargazing sessions, telescope workshops and astronomy talks. Participated in HackJKLU 3.0 and LNMHacks.</p>
            </article>
          </div>
        </section>

        <section className="mt-8">
          <SectionHeading>Selected writing</SectionHeading>
          <p className="mb-4 text-sm leading-6 text-neutral-600 dark:text-neutral-400">Build notes and technical explorations from projects I am working on.</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <Link href="/blog/agora-multi-agent-systems" className="group rounded-xl border border-neutral-200 p-4 transition hover:border-neutral-400 hover:bg-white dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-900/40">
              <p className="text-[10px] uppercase tracking-[0.16em] text-neutral-400">Multi-agent systems · 29 Dec 2026</p>
              <h3 className="mt-2 font-custom text-xl font-bold text-neutral-900 group-hover:text-neutral-600 dark:text-neutral-100 dark:group-hover:text-neutral-300">Designing a Collaborative Multi-Agent Workflow</h3>
              <p className="mt-2 text-xs leading-5 text-neutral-600 dark:text-neutral-400">Architecture notes from building AGORA with dependency-aware task graphs, agent routing and human approval.</p>
            </Link>
            <Link href="/blog/newscope-rag-news-analysis" className="group rounded-xl border border-neutral-200 p-4 transition hover:border-neutral-400 hover:bg-white dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-900/40">
              <p className="text-[10px] uppercase tracking-[0.16em] text-neutral-400">RAG · 29 Dec 2026</p>
              <h3 className="mt-2 font-custom text-xl font-bold text-neutral-900 group-hover:text-neutral-600 dark:text-neutral-100 dark:group-hover:text-neutral-300">Building a News Analysis Pipeline with RAG</h3>
              <p className="mt-2 text-xs leading-5 text-neutral-600 dark:text-neutral-400">How Newscope combines RSS ingestion, vector retrieval and agent-assisted analysis.</p>
            </Link>
          </div>
          <Link href="/blog" className="mt-4 inline-flex items-center text-sm text-neutral-600 underline underline-offset-4 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white">Explore all writing</Link>
        </section>

        <section className="mt-8">
          <SectionHeading>Open source activity</SectionHeading>
          <p className="mb-4 text-sm text-neutral-600 dark:text-neutral-400">A snapshot of public contributions. Project quality and shipped work remain the primary evidence of engineering ability.</p>
          <GithubGraph />
        </section>

        <GetInTouch />
      </Container>
    </div>
  );
}
