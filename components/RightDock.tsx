"use client";

import { useEffect, useState } from "react";

const items = [
  { label: "Home", href: "#top" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Expertise", href: "#expertise" },
  { label: "Education", href: "#education" },
  { label: "Research", href: "#research" },
  { label: "GitHub activity", href: "#activity" },
  { label: "Contact", href: "#contact" },
];

export default function RightDock() {
  const [active, setActive] = useState("top");

  useEffect(() => {
    const sections = items
      .map((item) => document.querySelector(item.href))
      .filter((element): element is Element => Boolean(element));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: [0, 0.15, 0.35, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      className="fixed right-5 top-1/2 z-[60] hidden -translate-y-1/2 flex-col items-end gap-[9px] md:flex"
      aria-label="Section navigation"
    >
      {items.map((item) => {
        const id = item.href.slice(1);
        const selected = active === id;
        return (
          <a
            key={item.href}
            href={item.href}
            aria-label={item.label}
            aria-current={selected ? "location" : undefined}
            title={item.label}
            className="group flex h-3 items-center justify-end gap-3"
          >
            <span
              className={`text-[10px] uppercase tracking-[0.18em] transition-all duration-200 ${selected ? "translate-x-0 opacity-100 text-neutral-900 dark:text-neutral-100" : "translate-x-1 opacity-0 text-neutral-500 group-hover:translate-x-0 group-hover:opacity-100 dark:text-neutral-400"}`}
            >
              {item.label}
            </span>
            <span
              className={`block h-px transition-all duration-300 ${selected ? "w-9 bg-neutral-900 dark:bg-neutral-100" : "w-4 bg-neutral-400/80 group-hover:w-7 group-hover:bg-neutral-700 dark:bg-neutral-500/80 dark:group-hover:bg-neutral-200"}`}
            />
          </a>
        );
      })}
    </aside>
  );
}
