import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Download } from 'lucide-react';
import cvPdf from '../assets/Kanishk_Jain___CV.pdf';

export default function MastheadSection() {
  return (
    <header className="mb-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <motion.h1 initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          className="font-serif text-3xl md:text-4xl font-normal tracking-tight">
          <span className="relative inline-block after:absolute after:left-0 after:bottom-0 after:h-px after:w-full after:bg-current after:scale-x-0 hover:after:scale-x-100 after:origin-left after:transition-transform">Kanishk Jain</span>
        </motion.h1>
        <div className="flex items-center gap-4 text-[var(--muted)]">
          <a aria-label="GitHub" href="https://github.com/knyshk" target="_blank" rel="noreferrer" className="hover:text-[var(--ink)] transition-colors"><Github size={19}/></a>
          <a aria-label="LinkedIn" href="https://www.linkedin.com/in/kanishk-jain-ai/" target="_blank" rel="noreferrer" className="hover:text-[var(--ink)] transition-colors"><Linkedin size={19}/></a>
          <a aria-label="Email" href="mailto:kanishk.jain0510@gmail.com" className="hover:text-[var(--ink)] transition-colors"><Mail size={19}/></a>
          <a aria-label="Download resume" href={cvPdf} download="Kanishk_Jain_Resume.pdf" className="hover:text-[var(--ink)] transition-colors"><Download size={18}/></a>
        </div>
      </div>
      <div className="mt-3 space-y-1 text-sm leading-relaxed text-[var(--muted)]">
        <p><span className="text-[var(--ink)] font-medium">Computer Science & AI undergraduate</span> at JK Lakshmipat University, with a semester exchange at IIT Jammu.</p>
        <p>Building multi-agent AI systems, RAG pipelines, LLM-integrated applications, and full-stack software.</p>
        <p>Interested in AI engineering, backend systems, and turning complex ideas into useful products.</p>
      </div>
      <div className="my-6 border-t border-[var(--line)]" />
    </header>
  );
}
