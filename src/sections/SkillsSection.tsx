import { BentoItem, Magnet } from '../components/Animations';
import { SKILLS } from '../data/portfolioData';

const groups = [
  { title: 'Languages', values: SKILLS.languages },
  { title: 'Frameworks & Libraries', values: SKILLS.frameworks },
  { title: 'AI / ML & Engineering', values: SKILLS.concepts },
  { title: 'Cloud, Data & Tools', values: SKILLS.tools },
];

export default function SkillsSection() {
  return (
    <BentoItem id="skills" title="Technical Skills" animationType="scaleUp" delay={0.4}
      className="sm:col-span-2 md:col-span-4 lg:col-span-6">
      <div className="space-y-5">
        {groups.map((group) => (
          <div key={group.title}>
            <h4 className="font-mono text-[10px] md:text-xs uppercase tracking-[.16em] font-semibold mb-3 text-[#827b6f]">{group.title}</h4>
            <div className="flex flex-wrap gap-2">
              {group.values.map((skill) => (
                <Magnet key={skill} strength={0.035}>
                  <span className="inline-flex items-center border border-[#dedbd4] bg-[#fdfcf9] text-[#48453f] px-2.5 py-1.5 text-xs font-medium hover:border-[#bcae91] hover:bg-[#f2eee5] transition-colors cursor-default">
                    {skill}
                  </span>
                </Magnet>
              ))}
            </div>
          </div>
        ))}
      </div>
    </BentoItem>
  );
}
