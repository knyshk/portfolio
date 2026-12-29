"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Github } from "lucide-react";

const asset = (name: string) => `https://raw.githubusercontent.com/AshutoshX11/Portfoliov1/main/public/${name}`;

type Project = { title: string; subtitle: string; image: string; href?: string; description: string; tech: string[] };

const projects: Project[] = [
  {
    title: "AGORA",
    subtitle: "Collaborative multi-agent orchestration with measured trust",
    image: asset("Screenshot%202026-02-07%20233440.png"),
    href: "https://github.com/knyshk/AGORA",
    description: "A multi-agent workspace coordinating research, drafting, charting and fact-checking through dependency-aware task graphs. Includes reputation-based routing, source-aware conflict resolution, human approval, execution replay, WebSocket collaboration and MCP integration.",
    tech: ["Python", "FastAPI", "React", "PostgreSQL", "Redis", "WebSockets", "MCP", "Docker"],
  },
  {
    title: "Newscope",
    subtitle: "RAG-powered news analysis",
    image: asset("Screenshot%202026-02-07%20234301.png"),
    href: "https://github.com/knyshk/newscope",
    description: "A news analysis pipeline ingesting articles from 10+ RSS feeds, indexing 500+ articles in ChromaDB and supporting agent-assisted retrieval with interchangeable GPT and Gemini providers.",
    tech: ["Python", "LangChain", "RAG", "ChromaDB", "Gemini", "OpenAI", "Streamlit"],
  },
  {
    title: "Vision",
    subtitle: "Real-time scene explainer for visually impaired users",
    image: asset("Screenshot%202026-02-07%20233831.png"),
    description: "A computer vision application combining YOLOv8 object detection, CLAHE-enhanced EasyOCR, Gemini 2.0 Flash and distance estimation to describe nearby scenes, with voice-command support.",
    tech: ["Python", "Flask", "YOLOv8", "EasyOCR", "Gemini", "CUDA"],
  },
  {
    title: "SVD Image Steganography",
    subtitle: "Image-based message encoding and extraction",
    image: asset("Screenshot%202026-02-07%20234011.png"),
    href: "https://github.com/knyshk/SVD-Based-Image-Steganography",
    description: "A steganography implementation embedding UTF-8 text into an image’s blue channel using singular value decomposition, with non-blind extraction and no perceptible image degradation in testing.",
    tech: ["Python", "NumPy", "SVD", "Pillow", "Matplotlib"],
  },
];

export default function Projects({ showAll = false }: { showAll?: boolean }) {
  const items = showAll ? projects : projects.slice(0, 4);

  return (
    <section className="mt-5" aria-label="Selected projects">
      <div className="grid grid-cols-1 gap-4 py-4 sm:grid-cols-2 sm:gap-5">
        {items.map((project, index) => (
          <motion.article
            key={project.title}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: index * 0.06 }}
            className="group flex h-full flex-col rounded-xl border border-neutral-200 bg-white p-3 transition-all duration-300 hover:border-neutral-400 hover:shadow-lg hover:shadow-neutral-500/5 dark:border-neutral-800 dark:bg-black dark:hover:border-neutral-600"
          >
            <div className="overflow-hidden rounded-lg border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
              <div className="relative h-44 w-full overflow-hidden sm:h-48">
                <Image src={project.image} alt={`${project.title} project preview`} fill unoptimized sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px" className="object-cover transition-transform duration-500 group-hover:scale-[1.03]" />
              </div>
            </div>
            <div className="flex flex-1 flex-col px-1 pt-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="font-custom text-xl font-bold tracking-wide text-neutral-900 dark:text-neutral-100">{project.title}</h3>
                  <p className="mt-1 text-[11px] uppercase tracking-wider text-neutral-500 dark:text-neutral-400">{project.subtitle}</p>
                </div>
                {project.href && (
                  <a
                    href={project.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.title} GitHub repository`}
                    title="View GitHub repository"
                    className="mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-600 transition hover:border-neutral-400 hover:bg-neutral-100 hover:text-neutral-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-500 dark:border-neutral-800 dark:text-neutral-300 dark:hover:border-neutral-600 dark:hover:bg-neutral-900 dark:hover:text-white"
                  >
                    <Github size={17} />
                  </a>
                )}
              </div>
              <p className="mt-3 flex-1 text-sm leading-6 text-neutral-600 dark:text-neutral-400">{project.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {project.tech.map((tag) => <span key={tag} className="rounded-md border border-neutral-200 px-2 py-1 text-[10px] text-neutral-600 dark:border-neutral-800 dark:text-neutral-400">{tag}</span>)}
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
