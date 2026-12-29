const groups = [
  { title: "AI and machine learning", items: ["Multi-Agent Systems", "LLMs", "RAG", "Generative AI", "Deep Learning", "NLP", "Computer Vision", "Reinforcement Learning", "Prompt Engineering", "LangChain", "LangGraph", "TensorFlow", "PyTorch", "Scikit-learn", "OpenCV"] },
  { title: "Software and web", items: ["Python", "JavaScript", "TypeScript", "C/C++", "SQL", "Kotlin", "React.js", "Node.js", "Express.js", "FastAPI", "Flask", "Django", "REST APIs", "System Design", "DSA", "Software Testing"] },
  { title: "Cloud, data and tools", items: ["AWS", "Docker", "Git", "GitHub", "CI/CD", "Linux", "PostgreSQL", "MongoDB", "Redis", "Supabase", "ChromaDB", "Pandas", "NumPy", "CUDA", "n8n"] },
];

export default function Skills() {
  return (
    <div className="space-y-5">
      {groups.map((group) => (
        <div key={group.title}>
          <h3 className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-neutral-500 dark:text-neutral-400">{group.title}</h3>
          <div className="flex flex-wrap gap-2">
            {group.items.map((item) => (
              <span key={item} className="rounded-md border border-neutral-200 bg-neutral-50 px-2.5 py-1.5 text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">{item}</span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
