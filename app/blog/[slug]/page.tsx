import Container from "@/components/containers";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CalendarDays } from "lucide-react";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import { getSingleBlog } from "@/util/mdx_clean";

export const metadata: Metadata = {
  title: "Article | Kanishk Jain",
  description: "Technical writing by Kanishk Jain on AI engineering and software development.",
};

type PageParams = Promise<{ slug: string }>;

export default async function SingleBlogPage({ params }: { params: PageParams }) {
  const { slug } = await params;
  if (!slug) notFound();

  let content: string;
  let frontmatter: Record<string, unknown> = {};
  try {
    const post = await getSingleBlog(slug);
    content = post.content;
    frontmatter = post.data || {};
  } catch {
    notFound();
  }

  const title = typeof frontmatter.title === "string" ? frontmatter.title : slug;
  const description = typeof frontmatter.description === "string" ? frontmatter.description : undefined;
  const date = typeof frontmatter.date === "string" ? frontmatter.date : undefined;
  const image = typeof frontmatter.image === "string" ? frontmatter.image : undefined;
  const tags = Array.isArray(frontmatter.tags) ? frontmatter.tags.filter((tag): tag is string => typeof tag === "string") : [];

  return (
    <Container className="relative mx-auto min-h-screen px-5 pb-16 pt-24 font-custom2 tracking-tight sm:px-8 md:px-10 md:pt-28">
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />

      <article className="relative mx-auto max-w-3xl">
        <Link href="/blog" className="mb-8 inline-flex items-center gap-2 text-xs uppercase tracking-[0.16em] text-neutral-500 transition hover:text-neutral-900 dark:hover:text-neutral-100">
          <ArrowLeft size={13} /> All writing
        </Link>

        <header className="mt-5 border-b border-[var(--pattern-fg)] pb-7">
          <div className="mb-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[11px] uppercase tracking-[0.16em] text-neutral-400">
            {date && <span className="inline-flex items-center gap-2"><CalendarDays size={13} /> {date}</span>}
            <span>Technical notes</span>
          </div>
          <h1 className="break-words font-custom text-4xl font-bold leading-[1.08] tracking-tight text-neutral-900 sm:text-5xl md:text-6xl dark:text-neutral-50">{title}</h1>
          {description && <p className="mt-5 max-w-2xl text-base leading-7 text-neutral-600 dark:text-neutral-400">{description}</p>}
          {tags.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {tags.map((tag) => <span key={tag} className="rounded-md border border-neutral-200 px-2.5 py-1 text-[10px] uppercase tracking-wider text-neutral-500 dark:border-neutral-800 dark:text-neutral-400">{tag}</span>)}
            </div>
          )}
        </header>

        {image && (
          <div className="my-8 overflow-hidden rounded-xl border border-neutral-200 bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900">
            <Image src={image.startsWith("/public") ? image.replace("/public", "") : image} alt={title} width={1200} height={600} className="h-auto w-full object-cover" unoptimized />
          </div>
        )}

        <div className="prose prose-neutral mx-auto max-w-none break-words font-custom2 text-[15px] leading-7 tracking-normal dark:prose-invert prose-headings:font-custom prose-headings:font-bold prose-headings:tracking-tight prose-h2:mt-10 prose-h2:text-3xl prose-h3:text-2xl prose-a:underline-offset-4 prose-pre:border prose-pre:border-neutral-200 prose-pre:bg-neutral-100 prose-pre:text-neutral-900 dark:prose-pre:border-neutral-800 dark:prose-pre:bg-neutral-900 dark:prose-pre:text-neutral-100">
          <MDXRemote source={content} />
        </div>

        <footer className="mt-12 border-t border-[var(--pattern-fg)] pt-6">
          <Link href="/blog" className="inline-flex items-center gap-2 text-sm text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white">
            <ArrowLeft size={14} /> Back to all articles
          </Link>
        </footer>
      </article>
    </Container>
  );
}
