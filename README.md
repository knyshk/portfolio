# Kanishk Jain · Portfolio

Personal portfolio built with React, Vite, Tailwind CSS, and Framer Motion. It presents my work in AI/ML engineering, multi-agent systems, RAG, computer vision, and full-stack development, alongside a connected blog.

**Live portfolio:** https://knyshk-portfolio.netlify.app  
**GitHub:** https://github.com/knyshk  
**LinkedIn:** https://linkedin.com/in/kanishk-jain-ai

## Sections

- Introduction and profile
- About and technical skills
- Selected projects: AGORA, Newscope, Vision, and SVD-based image steganography
- Full-stack development experience at WebClan Solutions
- Education at JK Lakshmipat University and semester exchange at IIT Jammu
- Certifications, hackathons, and ongoing research
- Contact form and The Kanishk Chronicle blog

## Stack

**Frontend:** React, TypeScript, Vite, Tailwind CSS, Framer Motion, Lenis, React Scroll Parallax  
**Backend:** Node.js, Express, SQLite (better-sqlite3), Nodemailer  
**Blog:** React pages backed by Express API, SQLite persistence, Markdown rendering, uploads, comments, and voting.

## Local development

Requirements: Node.js 20+ and npm.

```bash
npm install
cd server && npm install && cd ..
cp .env.example .env
npm run dev
```

The frontend runs at http://localhost:3000 and the Express API defaults to http://localhost:5000.

## Environment configuration

The portfolio frontend and Express API may be deployed separately.

**Netlify frontend build variable**

- `VITE_API_URL`: the public origin of the deployed Express API, for example `https://your-api-service.example`. Do not include a trailing slash. When omitted, the frontend uses same-origin `/api` routes, which requires a proxy/rewrite to the API.

**Backend service variables**

- `BLOG_ADMIN_PASSWORD`: required, strong private password for blog administration. There is no default password.
- `GMAIL_EMAIL`: Gmail account used by the contact form.
- `GMAIL_APP_PASSWORD`: Gmail app password used by Nodemailer.
- `PORT`: supplied automatically by most hosting platforms.

After changing `VITE_API_URL`, rebuild and redeploy the Netlify site. The API can be checked at `/api/health` on the backend origin.

## Blog and stored media

The blog reads and writes its SQLite database at `server/data/blog.db`. Existing uploaded media is served from `server/uploads` under the public `/uploads` path. Keep both locations on persistent storage in production. Do not deploy the backend on ephemeral storage if you need posts and uploads to survive service restarts or redeployments.

Blog admin login returns a short-lived bearer token. The browser keeps this token in memory only; it does not persist the raw admin password in browser storage.

## Featured work

- **AGORA:** collaborative multi-agent orchestration with dependency-aware task graphs, trust-aware routing, human approval, execution replay, MCP integration, and audit logging.
- **Newscope:** RAG-based news analysis over RSS feeds and a ChromaDB article corpus, with interchangeable GPT and Gemini backends.
- **Vision:** real-time scene explanation combining object detection, OCR, distance estimation, and voice control for accessibility.
- **SVD Image Steganography:** deterministic UTF-8 text embedding and extraction using singular value decomposition.

## Contact

kanishk.jain0510@gmail.com
