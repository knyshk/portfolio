import { ChevronDown, BriefcaseBusiness } from 'lucide-react';

export default function ExperienceSection() {
  return (
    <section id="experience" className="scroll-mt-24">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-3 mb-4">
        <h2 className="reference-heading">Experience</h2>
        <BriefcaseBusiness size={17} className="text-[var(--muted)]"/>
      </div>
      <details className="group reference-card p-4 sm:p-5" open>
        <summary className="list-none cursor-pointer flex items-center gap-4">
          <div className="w-11 h-11 shrink-0 rounded-lg border border-[var(--line)] bg-neutral-50 dark:bg-neutral-900 flex items-center justify-center font-serif text-lg">W</div>
          <div className="flex-1 min-w-0">
            <h3 className="font-serif text-lg">Full Stack Development Intern</h3>
            <p className="text-sm text-[var(--muted)]">WebClan Solutions</p>
            <p className="font-mono text-[10px] uppercase tracking-wider text-[var(--muted)] mt-1">May 2025 – July 2025</p>
          </div>
          <ChevronDown size={17} className="text-[var(--muted)] transition-transform group-open:rotate-180"/>
        </summary>
        <div className="ml-[3.75rem] mt-4 border-l border-[var(--line)] pl-4 text-sm leading-relaxed text-[var(--muted)] space-y-2">
          <p>Developed and deployed a production MERN stack application with ownership across frontend, backend, database design, and deployment, delivering core business workflows within a two-month timeline.</p>
          <p>Built RESTful API endpoints, responsive React.js UI components, and optimized MongoDB queries to improve data retrieval performance against live product deadlines.</p>
        </div>
      </details>
    </section>
  );
}
