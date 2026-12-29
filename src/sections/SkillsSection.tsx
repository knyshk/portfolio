import { SKILLS } from '../data/portfolioData';

const groups = [
  { title: 'Programming languages', values: SKILLS.languages },
  { title: 'Frameworks & libraries', values: SKILLS.frameworks },
  { title: 'AI / ML concepts', values: SKILLS.concepts },
  { title: 'Cloud, databases & tools', values: SKILLS.tools },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="scroll-mt-24">
      <div className="border-b border-[var(--line)] pb-3 mb-4"><h2 className="reference-heading">Skills</h2></div>
      <p className="text-sm text-[var(--muted)] mb-5">Technologies and engineering foundations used across my projects.</p>
      <div className="space-y-5">
        {groups.map(group => <div key={group.title}>
          <h3 className="text-xs font-semibold mb-2 text-[var(--muted)]">{group.title}</h3>
          <div className="flex flex-wrap gap-2">{group.values.map(skill => <span key={skill} className="inline-flex items-center rounded-md border border-[var(--line)] bg-neutral-50 dark:bg-neutral-900 px-2.5 py-1.5 text-xs text-[var(--ink)] hover:border-neutral-500 transition-colors">{skill}</span>)}</div>
        </div>)}
      </div>
    </section>
  );
}
