export interface Project {
  name: string;
  desc: string;
  tech: string[];
  link: string;
  color: string;
}

export interface Skills {
  languages: string[];
  frameworks: string[];
  tools: string[];
  concepts: string[];
}

export const NAV_ITEMS = ['About', 'Skills', 'Projects', 'Experience', 'Education', 'Blog', 'Contact'];

export const PROJECTS: Project[] = [
  {
    name: 'AGORA — Multi-Agent Orchestration',
    desc: 'A collaborative multi-agent workspace that decomposes requests into dependency-aware task graphs, coordinates specialist agents, and adds measured trust through reputation-based routing, source-aware conflict resolution, human approval, execution replay, MCP integration, and hash-chained audit logs.',
    tech: ['Python', 'FastAPI', 'React', 'PostgreSQL', 'Redis', 'WebSockets', 'MCP', 'Docker'],
    link: 'https://github.com/knyshk/AGORA',
    color: 'bg-neo-yellow'
  },
  {
    name: 'Newscope — RAG News Analysis',
    desc: 'An end-to-end news intelligence platform that ingests 10+ RSS feeds, indexes 500+ articles in ChromaDB, and answers questions with LangChain agents in under 3 seconds. GPT and Gemini are interchangeable backends.',
    tech: ['Python', 'LangChain', 'RAG', 'ChromaDB', 'OpenAI', 'Gemini', 'Streamlit'],
    link: 'https://github.com/knyshk/newscope',
    color: 'bg-neo-blue'
  },
  {
    name: 'Vision — Real-Time Scene Explainer',
    desc: 'An accessibility assistant combining YOLOv8 object detection, CLAHE-enhanced EasyOCR text recognition, and Gemini 2.0 Flash narration. Includes pinhole-model distance estimation and a hands-free voice command interface.',
    tech: ['Python', 'Flask', 'YOLOv8', 'EasyOCR', 'Gemini API', 'CUDA'],
    link: 'https://github.com/knyshk?tab=repositories',
    color: 'bg-neo-pink'
  },
  {
    name: 'SVD-Based Image Steganography',
    desc: 'A deterministic system that embeds UTF-8 text in an image blue channel by modifying selected singular values, with structured non-blind extraction. Tested for zero perceptible image degradation.',
    tech: ['Python', 'NumPy', 'SVD', 'Pillow', 'Matplotlib'],
    link: 'https://github.com/knyshk/SVD-Based-Image-Steganography',
    color: 'bg-neo-green'
  }
];

export const SKILLS: Skills = {
  languages: ['Python', 'R', 'JavaScript', 'TypeScript', 'C/C++', 'SQL', 'Kotlin'],
  frameworks: ['TensorFlow', 'PyTorch', 'Keras', 'Scikit-learn', 'OpenCV', 'MediaPipe', 'LangChain', 'LangGraph', 'Streamlit', 'Flask', 'FastAPI', 'Django', 'React', 'Node.js', 'Express', 'Tailwind CSS'],
  tools: ['PostgreSQL', 'MongoDB', 'Redis', 'Supabase', 'ChromaDB', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Jupyter', 'Google Colab', 'n8n', 'CUDA', 'Docker', 'Git', 'GitHub', 'Linux', 'AWS EC2', 'S3', 'Lambda', 'VPC'],
  concepts: ['Multi-Agent Systems', 'LLMs', 'RAG', 'Generative AI', 'Machine Learning', 'Deep Learning', 'NLP', 'Computer Vision', 'Reinforcement Learning', 'Prompt Engineering', 'Feature Engineering', 'Model Evaluation', 'DSA', 'System Design', 'Software Testing', 'REST APIs', 'Database Design', 'CI/CD', 'Operating Systems', 'Computer Networks']
};
