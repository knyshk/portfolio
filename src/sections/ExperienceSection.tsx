import { motion } from 'framer-motion';
import { BentoItem } from '../components/Animations';

export default function ExperienceSection() {
  return (
    <BentoItem id="experience" title="Experience" animationType="slideRight" className="sm:col-span-2 md:col-span-2 lg:col-span-3">
      <div className="relative pl-6 border-l-4 border-neo-blue">
        <motion.div initial={{ scale: 0 }} whileInView={{ scale: 1 }}
          className="absolute -left-[10px] top-0 w-4 h-4 rounded-full bg-neo-blue neo-border" />
        <h4 className="font-serif font-bold text-base md:text-lg uppercase">Full Stack Development Intern</h4>
        <p className="font-mono text-[10px] md:text-xs font-bold opacity-60">WebClan Solutions | May 2025 – July 2025</p>
        <ul className="mt-3 space-y-2 text-xs md:text-sm font-serif leading-relaxed">
          <li>• Developed and deployed a production MERN application end-to-end, owning frontend, backend, database design, and deployment within a two-month delivery window.</li>
          <li>• Built REST API endpoints and responsive React components, and optimized MongoDB queries for live product workflows.</li>
        </ul>
      </div>
    </BentoItem>
  );
}
