"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

const asset = (name: string) => `https://raw.githubusercontent.com/AshutoshX11/Portfoliov1/main/public/${name}`;

const projects = [
  { title: "AGORA", subtitle: "Collaborative multi-agent orchestration with measured trust", image: asset("Screenshot%202026-02-07%20233440.png"), description: "A multi-agent workspace that coordinates research, drafting, charting and fact-checking through dependency-aware task graphs. Includes reputation-based routing, source-aware conflict resolution, human approval, execution replay, WebSocket collaboration and MCP integration.", tech: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "WebSockets", "MCP", "Docker"] },
  { title: "Newscope", subtitle: "RAG-powered news analysis", image: asset("Screenshot%202026-02-07%20234301.png"), description: "A news analysis pipeline that ingests articles from 10+ RSS feeds, indexes 500+ articles in ChromaDB and supports agent-assisted retrieval with interchangeable GPT and Gemini providers.", tech: ["Python", "LangChain", "RAG", "ChromaDB", "Gemini", "OpenAI", "Streamlit"] },
  { title: "Vision", subtitle: "Real-time scene explainer for visually impaired users", image: asset("Screenshot%202026-02-07%20233831.png"), description: "A computer vision application combining YOLOv8 object detection, CLAHE-enhanced EasyOCR, Gemini 2.0 Flash and distance estimation to describe nearby scenes, with voice-command support.", tech: ["Python", "Flask", "YOLOv8", "EasyOCR", "Gemini", "CUDA"] },
  { title: "SVD Image Steganography", subtitle: "Image-based message encoding and extraction", image: asset("Screenshot%202026-02-07%20234011.png"), description: "A steganography implementation that embeds UTF-8 text into an image's blue channel using singular value decomposition and supports non-blind extraction with no perceptible image degradation.", tech: ["Python", "NumPy", "SVD", "Pillow", "Matplotlib"] },
];

export default function Projects({ showAll = false }: { showAll?: boolean }) {
  const items = showAll ? projects : projects.slice(0, 4);
  return <section className="mt-8">
    <p className="inline-block border border-dashed border-neutral-300 bg-neutral-100 px-4 py-2 text-sm text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300 font-custom2">Selected work across AI systems, full-stack engineering and computer vision.</p>
    <div className="grid grid-cols-1 gap-6 py-8 md:grid-cols-2">
      {items.map((project, index) => <motion.article key={project.title} initial={{opacity:0,y:18}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.45,delay:index*.08}} className="group rounded-xl border border-neutral-200 bg-white p-3 transition-all duration-300 hover:border-neutral-400 hover:shadow-xl hover:shadow-neutral-500/5 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-600">
        <div className="overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
          <div className="relative h-52 w-full overflow-hidden">
            <Image src={project.image} alt={`${project.title} project preview from the supplied portfolio reference`} fill unoptimized className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
          </div>
        </div>
        <div className="px-1 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div><h3 className="font-custom text-xl font-bold tracking-wide text-neutral-900 dark:text-neutral-100">{project.title}</h3><p className="mt-0.5 text-xs uppercase tracking-wider text-neutral-500 dark:text-neutral-400">{project.subtitle}</p></div>
            <a href="https://github.com/knyshk" target="_blank" rel="noreferrer" aria-label={`GitHub profile for ${project.title}`} className="mt-1 text-neutral-500 transition hover:text-neutral-950 dark:hover:text-white"><Github size={17}/></a>
          </div>
          <p className="mt-3 min-h-[88px] text-sm leading-6 text-neutral-600 dark:text-neutral-400">{project.description}</p>
          <div className="mt-3 flex flex-wrap gap-1.5">{project.tech.map(tag=><span key={tag} className="rounded-md border border-neutral-200 px-2 py-1 text-[10px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">{tag}</span>)}</div>
        </div>
      </motion.article>)}
    </div>
  </section>;
}