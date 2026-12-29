import { Github, ExternalLink } from 'lucide-react';

export default function GitHubActivitySection() {
  return (
    <section className="scroll-mt-24" aria-labelledby="github-activity-heading">
      <div className="flex items-center justify-between border-b border-[var(--line)] pb-3 mb-4">
        <h2 id="github-activity-heading" className="reference-heading">GitHub activity</h2>
        <a href="https://github.com/knyshk" target="_blank" rel="noreferrer" aria-label="Open GitHub profile" className="text-[var(--muted)] hover:text-[var(--ink)]"><ExternalLink size={16}/></a>
      </div>
      <a href="https://github.com/knyshk" target="_blank" rel="noreferrer" className="block rounded-lg border border-[var(--line)] p-3 hover:border-neutral-500 transition-colors">
        <img src="https://ghchart.rshah.org/888888/knyshk" alt="GitHub contribution activity for Kanishk Jain" loading="lazy" className="w-full opacity-80 dark:invert dark:opacity-70"/>
      </a>
      <p className="mt-2 text-xs text-[var(--muted)] flex items-center gap-2"><Github size={13}/> Contribution history from GitHub</p>
    </section>
  );
}
