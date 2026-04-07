"use client";

import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { Home, Zap, Book, Box, Newspaper } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";

const navItems = [
  { icon: Home, label: "Home", href: "/" },
  { icon: Zap, label: "Protocol", href: "/protocol" },
  { icon: Book, label: "Research", href: "/research" },
  { icon: Box, label: "Resources", href: "/resources" },
  { icon: Newspaper, label: "Blog", href: "/blog" },
];

export function MobileNav() {
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const [hidden, setHidden] = useState(false);
  const [active, setActive] = useState(true);

  // Auto-hide after 3 seconds of inactivity
  useEffect(() => {
    let timeout: NodeJS.Timeout;

    const handleInteraction = () => {
      setActive(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        setActive(false);
      }, 3000);
    };

    const events = ["touchstart", "touchmove", "mousedown", "scroll", "keydown"];
    events.forEach((event) => window.addEventListener(event, handleInteraction));

    handleInteraction(); // Initialize timer

    return () => {
      events.forEach((event) => window.removeEventListener(event, handleInteraction));
      clearTimeout(timeout);
    };
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) {
      setHidden(true);
    } else {
      setHidden(false);
    }
  });

  return (
    <motion.div
      variants={{
        visible: { y: 0, opacity: 1 },
        hidden: { y: "120%", opacity: 0 },
      }}
      animate={hidden || !active ? "hidden" : "visible"}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-2xl border-t border-border/50 px-2 sm:px-4 pb-6 pt-2"
    >
      <div className="flex justify-between items-center max-w-sm mx-auto">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="relative flex flex-col items-center gap-1 p-1.5 min-w-[56px] sm:min-w-[64px]"
            >
              {isActive && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute inset-0 bg-accent/10 rounded-xl"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <item.icon
                className={`w-4 h-4 sm:w-5 h-5 transition-colors ${isActive ? 'text-accent' : 'text-muted'}`}
              />
              <span className={`text-[8px] sm:text-[10px] font-bold uppercase tracking-widest ${isActive ? 'text-accent' : 'text-muted'}`}>
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </motion.div>
  );
}

