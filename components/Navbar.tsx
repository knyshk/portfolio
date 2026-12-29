"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/containers";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ThemeToggleButton } from "@/components/ui/skiper-ui/skiper26";
import { CommandMenu } from "@/components/command-menu";

const Navbar = () => {
  const navItems = [
    { title: "Projects", href: "/projects" },
    { title: "Contact", href: "/Contact" },
  ];

  const [hovered, setHovered] = useState<number | null>(null);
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
        className="fixed inset-x-0 z-50 mx-auto flex items-center justify-between bg-neutral-50/90 px-2 py-2 font-custom tracking-wide text-neutral-900 backdrop-blur-lg transition-colors duration-300 dark:bg-neutral-950/85 dark:text-neutral-50 sm:px-3"
      >
        <Link href="/" aria-label="Kanishk Jain home" className="ml-1 block h-8 w-8 shrink-0 overflow-hidden rounded-full border border-neutral-300 bg-white transition hover:opacity-75 dark:border-neutral-700 dark:bg-neutral-900">
          <Image src="/profile.webp" alt="Kanishk Jain" width={32} height={32} priority className="h-full w-full object-cover" />
        </Link>

        <div className="ml-auto flex min-w-0 items-center justify-end gap-0.5 sm:gap-1" onMouseLeave={() => setHovered(null)}>
          {navItems.map((item, idx) => (
            <Link
              className="relative whitespace-nowrap rounded-md px-2 py-2 text-[11px] font-medium text-neutral-600 transition-colors hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-50 sm:px-3 sm:text-sm"
              href={item.href}
              key={item.href}
              onMouseEnter={() => setHovered(idx)}
            >
              {hovered === idx && <motion.span layoutId="nav-item-pill" className="absolute inset-0 -z-10 rounded-md bg-neutral-300/25 dark:bg-neutral-800/50" transition={{ type: "spring", stiffness: 350, damping: 30 }} />}
              {item.title}
            </Link>
          ))}

          <div className="mx-1 h-5 w-px shrink-0 bg-neutral-300/60 dark:bg-neutral-700/60" />
          <div className="relative shrink-0 px-0.5 py-1" onMouseEnter={() => setHovered(3)}>
            {hovered === 3 && <motion.span layoutId="nav-item-pill" className="absolute inset-0 -z-10 rounded-md bg-neutral-300/25 dark:bg-neutral-800/50" transition={{ type: "spring", stiffness: 350, damping: 30 }} />}
            <motion.div animate={{ scale: 1 }} whileHover={{ scale: 1.08 }} transition={{ duration: 0.2, type: "spring", stiffness: 300 }}>
              <ThemeToggleButton variant="circle" start="top-right" />
            </motion.div>
          </div>
          <div className="relative hidden shrink-0 px-1 py-1 sm:block" onMouseEnter={() => setHovered(4)}>
            {hovered === 4 && <motion.span layoutId="nav-item-pill" className="absolute inset-0 -z-10 rounded-md bg-neutral-300/25 dark:bg-neutral-800/50" transition={{ type: "spring", stiffness: 350, damping: 30 }} />}
            <CommandMenu />
          </div>
        </div>
      </motion.nav>
    </Container>
  );
};

export default Navbar;
