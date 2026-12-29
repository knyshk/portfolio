import { motion } from 'framer-motion';
import { Github, Linkedin, Mail } from 'lucide-react';
import portrait1 from '../assets/portrait1.png';

export default function MastheadSection() {
  return (
    <header className="mb-8">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-2 mb-3">
        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#77736b]">
          Portfolio · 2026 edition
        </p>
        <p className="font-mono text-[10px] sm:text-xs uppercase tracking-[0.18em] text-[#77736b]">
          Alwar, Rajasthan, India
        </p>
      </div>
      <div className="newspaper-divider !my-0" />
      <div className="py-7 flex flex-col sm:flex-row items-center sm:items-center justify-between gap-7">
        <div className="w-full flex-1 text-center sm:text-left">
          <motion.h1 initial={{ x: -24, opacity: 0 }} animate={{ x: 0, opacity: 1 }}
            transition={{ duration: .55 }}
            className="font-serif font-normal text-6xl sm:text-7xl md:text-8xl lg:text-[7.5rem] leading-[.83] tracking-[-.055em]">
            Kanishk <span className="italic text-[#8a8173]">Jain</span>
          </motion.h1>
          <p className="mt-5 font-sans text-sm md:text-base tracking-wide text-[#605d56]">
            Computer Science & Artificial Intelligence · Full Stack Development
          </p>
          <div className="flex items-center justify-center sm:justify-start gap-4 mt-5 text-[#706c63]">
            <a aria-label="GitHub" href="https://github.com/knyshk" target="_blank" rel="noreferrer" className="hover:text-paper-ink transition-colors"><Github size={18} /></a>
            <a aria-label="LinkedIn" href="https://linkedin.com/in/kanishk-jain-ai" target="_blank" rel="noreferrer" className="hover:text-paper-ink transition-colors"><Linkedin size={18} /></a>
            <a aria-label="Email" href="mailto:kanishk.jain0510@gmail.com" className="hover:text-paper-ink transition-colors"><Mail size={18} /></a>
          </div>
        </div>
        <motion.div initial={{ opacity: 0, scale: .96 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: .12, duration: .5 }} className="relative shrink-0">
          <img src={portrait1} alt="Kanishk Jain" className="w-32 h-32 sm:w-36 sm:h-36 md:w-44 md:h-44 object-cover rounded-full grayscale-[18%]" />
          <span className="absolute -bottom-1 -right-1 bg-paper-bg border border-[#dedbd4] rounded-full px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider text-[#77736b]">CS + AI</span>
        </motion.div>
      </div>
      <div className="flex items-center gap-3 mb-3">
        <div className="h-px flex-1 bg-[#c9c5bb]" />
        <p className="font-serif italic text-base sm:text-lg text-center text-[#5c584f]">Building intelligent systems, from model to product.</p>
        <div className="h-px flex-1 bg-[#c9c5bb]" />
      </div>
      <div className="newspaper-divider !my-0" />
    </header>
  );
}
