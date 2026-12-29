import { motion } from 'framer-motion';
import { BentoItem } from '../components/Animations';

const HIGHLIGHTS = [
  '100% Merit Scholarship — Year 1, JKLU',
  '75% Merit Scholarship — Year 2, JKLU',
  '50% Merit Scholarship — Years 3 & 4, JKLU',
  'HackJKLU 3.0 — JK Lakshmipat University',
  'LNMHacks — LNMIIT'
];

export default function AchievementsSection() {
  return (
    <BentoItem animationType="scaleUp" className="sm:col-span-2 md:col-span-2 lg:col-span-3 bg-neo-pink text-paper-bg">
      <h3 className="font-serif font-bold text-lg md:text-xl uppercase mb-4">Highlights & Hackathons</h3>
      <div className="space-y-3 text-xs md:text-sm font-black">
        {HIGHLIGHTS.map((item, i) => (
          <motion.div key={item} whileHover={{ scale: 1.025, rotate: i % 2 === 0 ? 0.5 : -0.5 }}
            className="bg-paper-bg text-paper-ink p-2 neo-border cursor-default">
            {item}
          </motion.div>
        ))}
      </div>
      <p className="mt-4 text-xs font-serif italic">Event Coordinator, Nakshatra Astronomy Club (Sep 2023 – Apr 2024): organized stargazing sessions, telescope workshops, and astronomy talks.</p>
    </BentoItem>
  );
}
