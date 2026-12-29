# Kanishk Jain Portfolio

Personal portfolio migrated to the Next.js stack used by the supplied reference project.

## Stack

- Next.js 16 App Router
- React 19.2 and TypeScript
- Tailwind CSS 4
- Framer Motion
- next-themes for light and dark themes
- MDX and gray-matter for file-based blog posts
- Lucide React and React Icons
- Vercel Analytics and Speed Insights

The reference design's existing visual assets are currently loaded from the public image paths in the supplied template repository. They can be copied into this repository's `public/` directory later to remove that external asset dependency.

## Local development

Requirements: Node.js 22 and pnpm 10.

```bash
pnpm install
pnpm dev
```

Open http://localhost:3000.

Production build:

```bash
pnpm build
pnpm start
```

## Blog

Blog posts are MDX files in `data/`. Add a new `.mdx` file with frontmatter fields `slug`, `title`, `description`, `date`, `image` and optional `tags`. The blog index reads the MDX files at runtime.

The previous Express service in `server/` is retained as a separate legacy API for existing blog/contact data. The migrated Next.js frontend currently uses the reference ZIP's MDX blog implementation and does not depend on that API for displaying posts.

## Deployment

The frontend is configured for Netlify with the Next.js runtime plugin. Connect this repository to Netlify, use the `main` branch, and let Netlify detect the Next.js app. Build command: `pnpm build`.

The separate Express API can continue running on Railway. Its secrets are listed in `.env.example` and must be configured in Railway, not committed to Git.

## Profile

- GitHub: https://github.com/knyshk
- LinkedIn: https://linkedin.com/in/kanishk-jain-ai
- Email: kanishk.jain0510@gmail.com
