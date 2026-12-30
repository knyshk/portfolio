"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/containers";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { ThemeToggleButton } from "@/components/ui/skiper-ui/skiper26";
import { CommandMenu } from "@/components/command-menu";
import { ChevronDown, X } from "lucide-react";

const mobileSections = [
  { title: "Home", href: "#top" },
  { title: "Projects", href: "#projects" },
  { title: "Experience", href: "#experience" },
  { title: "Technical expertise", href: "#expertise" },
  { title: "Education", href: "#education" },
  { title: "Research", href: "#research" },
  { title: "GitHub activity", href: "#activity" },
  { title: "Get in touch", href: "#contact" },
];

const Navbar = () => {
  const { scrollY } = useScroll();
  const [scrolled, setScrolled] = useState(false);
  const [isDesktop, setIsDesktop] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => setScrolled(latest > 20));

  useEffect(() => {
    const updateViewport = () => {
      const desktop = window.innerWidth >= 768;
      setIsDesktop(desktop);
      if (desktop) setMobileMenuOpen(false);
    };
    updateViewport();
    window.addEventListener("resize", updateViewport);
    return () => window.removeEventListener("resize", updateViewport);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", closeOnEscape);
    return () => window.removeEventListener("keydown", closeOnEscape);
  }, [mobileMenuOpen]);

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

        <div className="ml-auto flex shrink-0 items-center gap-1.5">
          <ThemeToggleButton variant="circle" start="top-right" />

          {!isDesktop && (
            <div className="relative">
              <button
                type="button"
                aria-label={mobileMenuOpen ? "Close section navigation" : "Open section navigation"}
                aria-expanded={mobileMenuOpen}
                aria-controls="mobile-section-menu"
                onClick={() => setMobileMenuOpen((open) => !open)}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-neutral-200 px-2.5 text-neutral-700 transition hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-200 dark:hover:bg-neutral-900"
              >
                {mobileMenuOpen ? <X size={15} /> : <ChevronDown size={15} />}
                <span className="text-[10px] uppercase tracking-wider">Sections</span>
              </button>

              {mobileMenuOpen && (
                <div
                  id="mobile-section-menu"
                  className="absolute right-0 top-[calc(100%+10px)] z-[70] w-52 overflow-hidden rounded-xl border border-neutral-200 bg-white/95 p-1.5 shadow-xl shadow-black/10 backdrop-blur-xl dark:border-neutral-800 dark:bg-neutral-950/95"
                >
                  {mobileSections.map((item) => (
                    <a
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      className="block rounded-lg px-3 py-2.5 text-xs text-neutral-700 transition hover:bg-neutral-100 hover:text-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900 dark:hover:text-white"
                    >
                      {item.title}
                    </a>
                  ))}
                </div>
              )}
            </div>
          )}

          <div className="hidden sm:block"><CommandMenu /></div>
        </div>
      </motion.nav>
    </Container>
  );
};

export default Navbar;
