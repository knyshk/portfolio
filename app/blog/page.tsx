import Container from "@/components/containers";
import { getAllBlogs } from "@/util/mdx_clean";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "Blog | Kanishk Jain",
  description: "Notes on AI engineering, multi-agent systems, RAG and software development.",
};

export default async function BlogIndex() {
  const posts = await getAllBlogs();

  return (
    <Container className="relative mx-auto min-h-screen px-5 pt-24 sm:px-8 md:px-10 md:pt-28 md:pb-10">
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
      <div className="mx-auto max-w-4xl">
        <div className="mb-3">
          <h1 className="font-custom text-3xl font-bold tracking-tight text-neutral-900 dark:text-neutral-50"><span className="link--elara">Writing</span></h1>
          <p className="mt-2 max-w-xl font-custom2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">Project notes and practical explorations in AI engineering, retrieval systems and software development.</p>
        </div>
        <div className="mt-8 flex flex-col gap-4">
          {posts.length === 0 ? <p className="text-sm text-neutral-500">No posts published yet.</p> : posts.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group relative rounded-xl border border-neutral-200 p-4 transition hover:border-neutral-400 hover:bg-white sm:p-5 dark:border-neutral-800 dark:hover:border-neutral-700 dark:hover:bg-neutral-900/40">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                <div className="min-w-0 flex-1">
                  <h2 className="break-words font-custom text-xl font-bold text-neutral-900 transition group-hover:text-neutral-600 dark:text-neutral-100 dark:group-hover:text-neutral-300">{post.title ?? post.slug}</h2>
                  {post.description && <p className="mt-2 max-w-2xl font-custom2 text-sm leading-relaxed text-neutral-600 dark:text-neutral-400">{post.description}</p>}
                </div>
                <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end">
                  {post.date && <time className="whitespace-nowrap font-custom2 text-xs uppercase tracking-widest text-neutral-400">{new Date(post.date).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}</time>}
                  <ArrowRight size={15} className="text-neutral-400" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </Container>
  );
}
