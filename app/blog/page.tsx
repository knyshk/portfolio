import Container from "@/components/containers";
import { getAllBlogs } from "@/util/mdx_clean";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BookOpen } from "lucide-react";

export const metadata: Metadata = {
  title: "Writing | Kanishk Jain",
  description: "Technical writing and project notes on AI engineering, multi-agent systems, RAG and software development.",
};

function formatDate(value?: string) {
  if (!value) return "Undated";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default async function BlogIndex() {
  const posts = await getAllBlogs();

  return (
    <Container className="relative mx-auto min-h-screen px-5 pb-12 pt-24 sm:px-8 md:px-10 md:pb-16 md:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />

      <div className="relative mx-auto max-w-4xl">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-neutral-500 transition hover:text-neutral-900 dark:hover:text-neutral-100">
          <ArrowLeft size={13} /> Back to portfolio
        </Link>

        <header className="border-b border-[var(--pattern-fg)] pb-7">
          <p className="mb-3 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-neutral-500 dark:text-neutral-400">
            <BookOpen size={14} /> Field notes and ideas
          </p>
          <h1 className="font-custom text-4xl font-bold tracking-tight text-neutral-900 sm:text-5xl dark:text-neutral-50">
            <span className="link--elara">Writing</span>
          </h1>
          <p className="mt-4 max-w-2xl font-custom2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">
            Technical notes, build logs and lessons from working on AI systems and software products. Focused on the decisions behind the implementation, not just the final screenshots.
          </p>
          <p className="mt-5 text-xs uppercase tracking-widest text-neutral-400">{posts.length} {posts.length === 1 ? "article" : "articles"}</p>
        </header>

        <section aria-label="Articles" className="mt-3 divide-y divide-neutral-200 dark:divide-neutral-800">
          {posts.length === 0 ? (
            <p className="py-10 text-sm text-neutral-500">No articles published yet.</p>
          ) : posts.map((post, index) => (
            <article key={post.slug} className="group py-6 sm:py-7">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <p className="mb-2 text-[11px] uppercase tracking-[0.16em] text-neutral-400">
                    {String(index + 1).padStart(2, "0")} / {formatDate(post.date)}
                  </p>
                  <h2 className="font-custom text-2xl font-bold leading-tight text-neutral-900 transition-colors group-hover:text-neutral-600 sm:text-3xl dark:text-neutral-100 dark:group-hover:text-neutral-300">
                    <Link href={`/blog/${post.slug}`} className="focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-neutral-500">
                      {post.title ?? post.slug}
                    </Link>
                  </h2>
                  {post.description && <p className="mt-3 max-w-2xl font-custom2 text-sm leading-7 text-neutral-600 dark:text-neutral-400">{post.description}</p>}
                  {post.tags && post.tags.length > 0 && (
                    <div className="mt-4 flex flex-wrap gap-2">
                      {post.tags.map((tag) => <span key={tag} className="rounded-md border border-neutral-200 px-2 py-1 text-[10px] uppercase tracking-wider text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">{tag}</span>)}
                    </div>
                  )}
                </div>
                <Link href={`/blog/${post.slug}`} aria-label={`Read ${post.title ?? post.slug}`} className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-neutral-200 text-neutral-500 transition hover:border-neutral-400 hover:text-neutral-950 dark:border-neutral-800 dark:hover:border-neutral-600 dark:hover:text-white">
                  <ArrowUpRight size={16} />
                </Link>
              </div>
            </article>
          ))}
        </section>

        <div className="mt-8 border-t border-[var(--pattern-fg)] pt-5">
          <p className="text-xs leading-6 text-neutral-500 dark:text-neutral-400">Written and maintained by Kanishk Jain. New notes are added as projects evolve.</p>
        </div>
      </div>
    </Container>
  );
}
