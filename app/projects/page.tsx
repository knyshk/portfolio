import Container from "@/components/containers";
import Projects from "@/components/projects";

export const metadata = {
  title: "Projects | Kanishk Jain",
  description: "Selected AI and software engineering projects by Kanishk Jain.",
};

export default function ProjectsPage() {
  return (
    <Container className="relative mx-auto min-h-screen px-5 pt-24 sm:px-8 md:px-10 md:pt-28 md:pb-10">
      <div aria-hidden="true" className="pointer-events-none absolute right-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
      <div aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-full w-3 border-x border-x-(--pattern-fg) bg-[repeating-linear-gradient(315deg,var(--pattern-fg)_0,var(--pattern-fg)_1px,transparent_0,transparent_50%)] bg-size-[10px_10px] bg-fixed opacity-60 dark:opacity-10 sm:w-6" />
      <h1 className="font-custom text-3xl font-semibold tracking-tight text-neutral-900 dark:text-neutral-50"><span className="link--elara">Projects</span></h1>
      <p className="mt-3 max-w-xl font-custom2 text-sm leading-6 text-neutral-600 dark:text-neutral-400">Selected work across multi-agent AI, retrieval-augmented generation, computer vision and applied algorithms.</p>
      <Projects showAll />
    </Container>
  );
}
