import { BookOpen, Scale } from 'lucide-react';
import { BentoItem } from '../components/Animations';

export default function CompetitiveSection() {
  return (
    <BentoItem title="Ongoing Research" animationType="rotateIn" className="sm:col-span-2 md:col-span-2 lg:col-span-3">
      <div className="flex items-center gap-3 mb-3">
        <div className="p-2 rounded-full bg-[#eee9df] text-[#78684c]"><Scale size={18} /></div>
        <p className="font-mono text-[10px] uppercase tracking-widest text-[#77736b]">AI · Justice · Accountability</p>
      </div>
      <h3 className="font-serif text-xl md:text-2xl leading-tight mb-3">AI in India&apos;s Criminal Justice System: Bias, Failures, and Accountability</h3>
      <p className="text-sm leading-relaxed text-[#625e56] mb-4">With Tanveer Kanderiya · JK Lakshmipat University, Jaipur</p>
      <div className="flex items-start gap-2 text-sm leading-relaxed">
        <BookOpen size={16} className="shrink-0 mt-1 text-[#8b806b]" />
        <p>Examining documented case studies across Indian jurisdictions, with a focus on bias, reliability, fairness, transparency, and responsible AI deployment in high-stakes decision-making.</p>
      </div>
    </BentoItem>
  );
}
