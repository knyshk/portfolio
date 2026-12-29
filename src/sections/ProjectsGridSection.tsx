import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { Project } from '../data/portfolioData';
import { cn } from '../lib/utils';

interface ProjectsGridSectionProps { projects: Project[]; }

const previews: Record<string, string[]> = {
  AGORA: ['TASK GRAPH', 'AGENT ROUTING', 'AUDIT TRAIL'],
  Newscope: ['RSS INGESTION', 'VECTOR SEARCH', 'RAG RESPONSE'],
  Vision: ['OBJECT DETECTION', 'OCR PIPELINE', 'SCENE NARRATION'],
  SVD: ['UTF-8 PAYLOAD', 'SINGULAR VALUES', 'IMAGE OUTPUT'],
};

export default function ProjectsGridSection({ projects }: ProjectsGridSectionProps) {
  return (
    <>
      {projects.map((project, i) => {
        const title = project.name.startsWith('AGORA') ? 'AGORA' : project.name.startsWith('Newscope') ? 'Newscope' : project.name.startsWith('Vision') ? 'Vision' : 'SVD';
        return (
          <article key={project.name} className={cn('reference-card p-4 flex flex-col gap-4 group')}>
            <div className="relative h-36 overflow-hidden rounded-lg border border-[var(--line)] bg-[#f5f5f5] dark:bg-[#151515] p-4 flex flex-col justify-between">
              <div className="flex justify-between items-center">
                <span className="font-mono text-[9px] tracking-[.16em] text-neutral-500">KANISHK / PROJECT_{String(i+1).padStart(2,'0')}</span>
                <span className="w-2 h-2 rounded-full bg-neutral-500" />
              </div>
              <div className="grid grid-cols-3 gap-2">
                {(previews[title] || []).map((item, j) => (
                  <div key={item} className="min-h-12 border border-neutral-300 dark:border-neutral-700 bg-white/80 dark:bg-black/50 rounded p-2 flex items-end">
                    <span className="font-mono text-[8px] leading-tight text-neutral-600 dark:text-neutral-300">{item}</span>
                  </div>
                ))}
              </div>
              <div className="absolute -right-6 -bottom-12 w-32 h-32 rounded-full border border-neutral-300 dark:border-neutral-700 group-hover:scale-125 transition-transform duration-500" />
            </div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="font-mono text-[9px] uppercase tracking-[.16em] text-[var(--muted)] mb-1">0{i+1} / Selected work</p>
                <h3 className="font-serif text-xl leading-tight">{project.name}</h3>
              </div>
              <a href={project.link} target="_blank" rel="noreferrer" aria-label={'Open '+project.name} className="p-2 border border-[var(--line)] rounded-md hover:bg-[var(--ink)] hover:text-[var(--surface)] transition-colors"><ArrowUpRight size={17}/></a>
            </div>
            <p className="text-sm leading-relaxed text-[var(--muted)]">{project.desc}</p>
            <div className="flex flex-wrap gap-1.5 mt-auto">
              {project.tech.map(t => <span key={t} className="rounded-full border border-[var(--line)] px-2 py-1 text-[10px] text-[var(--muted)]">{t}</span>)}
            </div>
            <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs font-medium border-t border-[var(--line)] pt-3 hover:opacity-60 transition-opacity"><Github size={14}/> Source code <ExternalLink size={12}/></a>
          </article>
        );
      })}
    </>
  );
}
