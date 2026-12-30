"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/containers";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ThemeToggleButton } from "@/components/ui/skiper-ui/skiper26";
import { CommandMenu } from "@/components/command-menu";

const mobileSections = [
  { title: "Projects", href: "#projects" },
  { title: "Experience", href: "#experience" },
  { title: "Skills", href: "#expertise" },
  { title: "Education", href: "#education" },
  { title: "Contact", href: "#contact" },
];

const Navbar = () => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 20));

  useEffect(() => {
    const updateViewport = () => setIsDesktop(window.innerWidth >= 768);
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  return (
    <Container>
      <motion.nav
        initial={false}
        animate={{
          boxShadow: scrolled ? "var(--shadow-input)" : "none",
          width: isDesktop ? (scrolled ? "40rem" : "48rem") : "calc(100% - 1rem)",
          top: scrolled ? 8 : 0,
          borderRadius: "2.5rem",
        }}
        transition={{ type: "spring", stiffness: 100, damping: 20 }}
        className="fixed inset-x-0 z-50 mx-auto flex items-center justify-between gap-3 bg-neutral-50/90 px-2 py-2 font-custom tracking-wide text-neutral-900 backdrop-blur-lg transition-colors duration-300 dark:bg-neutral-950/85 dark:text-neutral-50 sm:px-3"
      >
        <Link href="/" aria-label="Kanishk Jain home" className="ml-1 block h-8 w-8 shrink-0 overflow-hidden rounded-full border border-neutral-300 bg-white transition hover:opacity-75 dark:border-neutral-700 dark:bg-neutral-900">
          <Image src="/profile.webp" alt="Kanishk Jain" width={32} height={32} priority className="h-full w-full object-cover" />
        </Link>

        <div className="min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] md:hidden">
          <div className="flex min-w-max items-center justify-center gap-3 px-1">
            {mobileSections.map((item) => (
              <a key={item.href} href={item.href} className="whitespace-nowrap py-2 text-[10px] uppercase tracking-wider text-neutral-600 transition hover:text-neutral-950 dark:text-neutral-300 dark:hover:text-white">
                {item.title}
              </a>
            ))}
          </div>
        </div>

        <div className="ml-auto flex shrink-0 items-center gap-2">
          <ThemeToggleButton variant="circle" start="top-right" />
          <div className="hidden sm:block"><CommandMenu /></div>
        </div>
      </motion.nav>
    </Container>
  );
};

export default Navbar;
