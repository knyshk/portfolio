import { BentoItem, SpotlightCard } from '../components/Animations';

export default function AboutSection() {
  return (
    <BentoItem id="about" title="About Me" animationType="slideLeft" delay={0.3} className="sm:col-span-2 md:col-span-4 lg:col-span-3">
      <div className="space-y-4 font-serif text-base md:text-lg leading-relaxed">
        <p className="first-letter:text-5xl first-letter:font-black first-letter:mr-3 first-letter:float-left first-letter:leading-none">
          I&apos;m a final-year Computer Science and Artificial Intelligence undergraduate at <span className="font-bold underline decoration-neo-blue decoration-4 underline-offset-4">JK Lakshmipat University</span>, with a semester exchange at <span className="font-bold underline decoration-neo-pink decoration-4 underline-offset-4">IIT Jammu</span>.
        </p>
        <p>
          My work sits at the intersection of <span className="font-bold">applied AI and software engineering</span>: multi-agent orchestration, retrieval-augmented generation, LLM-integrated applications, computer vision, and production-minded full-stack development.
        </p>
        <p>
          I enjoy taking a system from its architecture and data model through API design, model integration, interface development, testing, and deployment.
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
          <SpotlightCard className="p-4 bg-neo-yellow/30">
            <h4 className="font-bold uppercase text-[10px] md:text-xs opacity-60 mb-2">Current Focus</h4>
            <ul className="text-xs md:text-sm space-y-1 font-bold">
              <li>• Multi-agent systems</li>
              <li>• RAG and LLM applications</li>
              <li>• Backend and system design</li>
            </ul>
          </SpotlightCard>
          <SpotlightCard className="p-4 bg-neo-pink/30">
            <h4 className="font-bold uppercase text-[10px] md:text-xs opacity-60 mb-2">Beyond Code</h4>
            <ul className="text-xs md:text-sm space-y-1 font-bold">
              <li>• Astronomy and stargazing</li>
              <li>• Photography and chess</li>
              <li>• Basketball and science fiction</li>
            </ul>
          </SpotlightCard>
        </div>
      </div>
    </BentoItem>
  );
}
