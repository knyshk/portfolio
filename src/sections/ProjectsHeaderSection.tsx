import { Reveal } from '../components/Animations';

export default function ProjectsHeaderSection() {
  return (
    <div id="projects" className="sm:col-span-2 md:col-span-4 lg:col-span-6 pt-2 pb-1">
      <Reveal width="100%" className="flex items-center justify-between gap-4">
        <div>
          <h2 className="reference-heading">Projects</h2>
          <p className="text-xs text-[var(--muted)] mt-1">Selected engineering work and experiments</p>
        </div>
        <span className="font-mono text-[10px] text-[var(--muted)]">01 / 04</span>
      </Reveal>
      <div className="my-4 border-t border-[var(--line)]" />
    </div>
  );
}
