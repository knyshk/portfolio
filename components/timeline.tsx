"use client";
import { useState } from "react";
import { ChevronDown, BriefcaseBusiness } from "lucide-react";

export default function Timeline() {
  const [open, setOpen] = useState(true);
  return <section id="experience" className="mt-4">
    <h2 className="pb-2 font-custom text-3xl font-bold tracking-tight text-neutral-950 dark:text-neutral-50"><span className="link--elara">Experience</span></h2>
    <div className="mb-4 border-t border-[var(--pattern-fg)]"/>
    <article className="rounded-xl border border-neutral-200 p-4 dark:border-neutral-800">
      <button onClick={()=>setOpen(!open)} className="flex w-full items-center justify-between gap-4 text-left">
        <span className="flex items-center gap-3"><span className="rounded-lg border border-neutral-200 p-2 dark:border-neutral-800"><BriefcaseBusiness size={18}/></span><span><span className="block font-custom text-lg font-semibold text-neutral-900 dark:text-neutral-100">Full Stack Development Intern</span><span className="block text-sm text-neutral-600 dark:text-neutral-400">WebClan Solutions · May 2025 to July 2025</span></span></span>
        <ChevronDown size={18} className={open?"rotate-180 transition-transform":"transition-transform"}/>
      </button>
      {open&&<div className="pt-4 text-sm leading-6 text-neutral-700 dark:text-neutral-300"><ul className="list-disc space-y-2 pl-5"><li>Owned end-to-end development of a production MERN application within a two-month internship.</li><li>Designed and implemented REST APIs and integrated them with React interfaces.</li><li>Optimized MongoDB operations and contributed across the application lifecycle.</li></ul><div className="mt-4 flex flex-wrap gap-2">{["MongoDB","Express.js","React","Node.js","REST APIs"].map(x=><span key={x} className="rounded-md border border-neutral-200 px-2 py-1 text-xs dark:border-neutral-800">{x}</span>)}</div></div>}
    </article>
  </section>;
}