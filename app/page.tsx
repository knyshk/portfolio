"use client";
import Container from "@/components/containers";
import Projects from "@/components/projects";
import { Github, Linkedin, Mail, FileText } from "lucide-react";
import Timeline from "@/components/timeline";
import GithubGraph from "@/components/githubgraph";
import Skills from "@/components/skills";
import GetInTouch from "@/components/get-in-touch";
import Link from "next/link";

export default function Home(){
 const socials=[{name:"GitHub",icon:Github,url:"https://github.com/knyshk"},{name:"LinkedIn",icon:Linkedin,url:"https://linkedin.com/in/kanishk-jain-ai"},{name:"Email",icon:Mail,url:"mailto:kanishk.jain0510@gmail.com"},{name:"Resume",icon:FileText,url:"/Kanishk_Jain_Resume.pdf"}];
 return <div className="relative flex min-h-screen justify-center overflow-hidden font-sans"><Container className="min-h-screen px-8 pt-24 md:px-20 md:pt-28 md:pb-10 mx-auto">
  <div className="absolute right-0 top-0 h-full w-6 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-80 dark:opacity-12"/>
  <div className="absolute left-0 top-0 h-full w-6 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-80 dark:opacity-12"/>
  <div className="flex w-full flex-wrap items-center justify-between gap-4"><h1 className="font-custom text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50"><span className="link--elara">Kanishk Jain</span></h1><div className="flex items-center gap-4">{socials.map(s=><Link key={s.name} href={s.url} target={s.url.startsWith("http")?"_blank":undefined} rel="noreferrer" aria-label={s.name} className="text-neutral-900 opacity-70 transition hover:opacity-100 dark:text-neutral-50"><s.icon size={19}/></Link>)}</div></div>
  <div className="mt-2 space-y-1 font-custom2 text-sm leading-6 text-neutral-700 dark:text-neutral-300"><p>Computer Science & Artificial Intelligence undergraduate at JK Lakshmipat University.</p><p>Building multi-agent AI systems, RAG pipelines and full-stack software.</p><p>Interested in AI engineering, backend systems and products that solve real problems.</p></div>
  <div className="my-6 border-t border-[var(--pattern-fg)]"/>
  <Projects/>
  <div className="my-4 border-t border-[var(--pattern-fg)]"/>
  <Timeline/>
  <section className="mt-7"><div className="mb-3 border-t border-[var(--pattern-fg)]"/><h2 className="py-2 font-custom text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50"><span className="link--elara">Education</span></h2><div className="mb-4 border-t border-[var(--pattern-fg)]"/><div className="space-y-4 text-sm"><div><div className="font-semibold text-neutral-900 dark:text-neutral-100">B.Tech, Computer Science & Artificial Intelligence</div><div className="text-neutral-600 dark:text-neutral-400">JK Lakshmipat University · Aug 2023 to Present · CGPA 7.51</div><p className="mt-1 text-neutral-600 dark:text-neutral-400">Merit scholarships: 100% in Year 1, 75% in Year 2, and 50% in Years 3 and 4.</p></div><div><div className="font-semibold text-neutral-900 dark:text-neutral-100">Semester Exchange, Computer Science & Engineering</div><div className="text-neutral-600 dark:text-neutral-400">IIT Jammu · Jan 2025 to May 2025</div><p className="mt-1 text-neutral-600 dark:text-neutral-400">Coursework: Design & Analysis of Algorithms, Principles of Programming Languages, Computer Networks.</p></div></div></section>
  <GithubGraph/>
  <Skills/>
  <section className="mt-8"><div className="mb-3 border-t border-[var(--pattern-fg)]"/><h2 className="py-2 font-custom text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50"><span className="link--elara">Research & beyond</span></h2><div className="mb-4 border-t border-[var(--pattern-fg)]"/><div className="space-y-3 text-sm text-neutral-700 dark:text-neutral-300"><p><strong className="text-neutral-900 dark:text-neutral-100">Research:</strong> “AI in India’s Criminal Justice System: Bias, Failures, and Accountability” with Tanveer Kanderiya, JKLU.</p><p><strong className="text-neutral-900 dark:text-neutral-100">Certifications:</strong> NPTEL Software Testing (Elite, Top 2%), NPTEL EDA for Data Science with R (Elite), Python Programming (University of Michigan), C for Everyone (UC Santa Cruz), Introduction to Web Development (IBM), AI Vicharana Shala (IIT Ropar).</p><p><strong className="text-neutral-900 dark:text-neutral-100">Community:</strong> HackJKLU 3.0, LNMHacks; Event Coordinator at Nakshatra Astronomy Club.</p></div></section>
  <GetInTouch/>
 </Container></div>
}