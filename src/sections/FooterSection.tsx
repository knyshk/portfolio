import { Magnet } from '../components/Animations';

export default function FooterSection() {
  return (
    <footer className="mt-12 md:mt-16 py-7 border-t border-[#d7d3ca] flex flex-col md:flex-row justify-between items-center gap-4">
      <div className="flex flex-col gap-1">
        <p className="font-mono text-[10px] md:text-xs uppercase tracking-wider text-[#716d64] text-center md:text-left">© {new Date().getFullYear()} Kanishk Jain</p>
        <p className="font-serif italic text-xs text-[#8b867b] text-center md:text-left">Made with curiosity and a little too much coffee.</p>
      </div>
      <div className="flex gap-6">
        <Magnet strength={0.08}><a href="https://github.com/knyshk" target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-[#716d64] hover:text-paper-ink transition-colors">GitHub</a></Magnet>
        <Magnet strength={0.08}><a href="https://linkedin.com/in/kanishk-jain-ai" target="_blank" rel="noreferrer" className="font-mono text-[10px] uppercase tracking-widest text-[#716d64] hover:text-paper-ink transition-colors">LinkedIn</a></Magnet>
        <Magnet strength={0.08}><a href="mailto:kanishk.jain0510@gmail.com" className="font-mono text-[10px] uppercase tracking-widest text-[#716d64] hover:text-paper-ink transition-colors">Email</a></Magnet>
      </div>
    </footer>
  );
}
