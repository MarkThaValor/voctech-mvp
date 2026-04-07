"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Brain } from "lucide-react";
import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";
import { useState } from "react";

export function Navbar() {
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.nav
      variants={{
        visible: { y: 0 },
        hidden: { y: "-100%" },
      }}
      animate={hidden ? "hidden" : "visible"}
      transition={{ duration: 0.35, ease: "easeInOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-6 md:px-12 bg-background/50 backdrop-blur-xl border-b border-border/50"
    >
      <Link href="/" className="flex items-center gap-2 group">
        <motion.div
          whileHover={{ rotate: 15, scale: 1.1 }}
          className="w-8 h-8 rounded-lg bg-foreground flex items-center justify-center transition-colors group-hover:bg-accent"
        >
          <Brain className="w-5 h-5 text-background" />
        </motion.div>
        <div className="flex items-center gap-0.5 overflow-hidden">
          {"VOCTECH".split("").map((letter, i) => (
            <motion.span
              key={i}
              initial={{ y: 0 }}
              whileHover={{ y: -5, color: "var(--accent)" }}
              transition={{ type: "spring", stiffness: 300, damping: 10 }}
              className="text-xl font-display font-bold tracking-tighter inline-block"
            >
              {letter}
            </motion.span>
          ))}
        </div>
      </Link>

      <div className="flex items-center gap-8">
        <div className="hidden md:flex items-center gap-8 text-sm font-medium">
          <Link href="/protocol" className="opacity-70 hover:opacity-100 hover:text-accent transition-all">Protocol</Link>
          <Link href="/research" className="opacity-70 hover:opacity-100 hover:text-accent transition-all">Research</Link>
          <Link href="/resources" className="opacity-70 hover:opacity-100 hover:text-accent transition-all">Resources</Link>
          <Link href="/blog" className="opacity-70 hover:opacity-100 hover:text-accent transition-all">Blog</Link>
        </div>
        <ThemeToggle />
      </div>
    </motion.nav>
  );
}

