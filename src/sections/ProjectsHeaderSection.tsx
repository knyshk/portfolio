import { Parallax } from 'react-scroll-parallax';
import { Reveal } from '../components/Animations';

export default function ProjectsHeaderSection() {
  return (
    <div id="projects" className="sm:col-span-2 md:col-span-4 lg:col-span-6 pt-9 md:pt-12 pb-4">
      <div className="newspaper-divider" />
      <Parallax speed={-3}>
        <Reveal width="100%" className="flex items-center justify-between py-5 gap-4">
          <div>
            <p className="font-mono text-[10px] uppercase tracking-[.18em] text-[#827b6f] mb-2">Selected work</p>
            <h2 className="font-serif font-normal text-4xl sm:text-5xl md:text-6xl tracking-tight leading-none">
              Projects <span className="italic text-[#8a8173]">and systems</span>
            </h2>
          </div>
          <span className="hidden sm:inline font-mono text-xs text-[#8a8173]">01 / 04</span>
        </Reveal>
      </Parallax>
      <div className="newspaper-divider" />
    </div>
  );
}
