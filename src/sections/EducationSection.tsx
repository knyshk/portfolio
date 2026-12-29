import { BentoItem } from '../components/Animations';

export default function EducationSection() {
  return (
    <BentoItem id="education" title="Education" animationType="slideLeft" className="sm:col-span-2 md:col-span-2 lg:col-span-3">
      <div className="space-y-6">
        <div className="group">
          <h4 className="font-serif font-bold text-base md:text-lg uppercase group-hover:text-neo-blue transition-colors">B.Tech in Computer Science & AI</h4>
          <p className="font-mono text-[10px] md:text-xs font-bold opacity-60">JK Lakshmipat University | Aug 2023 – Present</p>
          <p className="text-xs md:text-sm font-black text-neo-blue mt-1">CGPA: 7.51</p>
          <p className="text-xs md:text-sm mt-1 font-serif">Merit Scholarship: 100% (Year 1), 75% (Year 2), 50% (Years 3 & 4)</p>
        </div>
        <div className="border-t-2 border-paper-ink pt-4 group">
          <h4 className="font-serif font-bold text-base md:text-lg uppercase group-hover:text-neo-pink transition-colors">Visiting Student — B.Tech CSE</h4>
          <p className="font-mono text-[10px] md:text-xs font-bold opacity-60">IIT Jammu | Jan 2025 – May 2025</p>
          <p className="text-xs md:text-sm mt-1 italic font-serif font-bold">Semester exchange · Design & Analysis of Algorithms · Principles of Programming Languages · Computer Networks</p>
        </div>
        <div className="border-t-2 border-paper-ink/20 pt-4 text-xs md:text-sm font-serif">
          <p><strong>Class XII:</strong> 85.2% (2022)</p>
          <p><strong>Class X:</strong> 88.8% (2020)</p>
        </div>
      </div>
    </BentoItem>
  );
}
