import Container from "@/components/containers";
import type { Metadata } from "next";
import Image from "next/image";
import { MDXRemote } from "next-mdx-remote/rsc";
import { notFound } from "next/navigation";
import { getSingleBlog } from "@/util/mdx_clean";

export const metadata: Metadata = {
  title: "Blog | Kanishk Jain",
  description: "Notes on AI engineering and software development.",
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
  const date = typeof frontmatter.date === "string" ? frontmatter.date : undefined;
  const image = typeof frontmatter.image === "string" ? frontmatter.image : undefined;

  return (
    <Container className="relative mx-auto min-h-screen px-5 pt-24 font-custom2 tracking-tight sm:px-8 md:px-10 md:pt-28 md:pb-10">
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
      <article className="relative mx-auto max-w-3xl">
        <h1 className="break-words font-custom text-3xl font-bold text-neutral-900 sm:text-4xl md:text-5xl dark:text-neutral-50">{title}</h1>
        {date && <p className="mt-3 text-left text-xs uppercase tracking-widest text-neutral-500 sm:text-right">{date}</p>}
        {image && (
          <div className="mx-auto my-6 max-w-3xl overflow-hidden rounded-xl">
            <Image src={image.startsWith("/public") ? image.replace("/public", "") : image} alt={title} width={1200} height={600} className="h-auto w-full object-cover" />
          </div>
        )}
        <div className="prose mx-auto max-w-none break-words font-custom2 tracking-normal dark:prose-invert">
          <MDXRemote source={content} />
        </div>
      </article>
    </Container>
  );
}
