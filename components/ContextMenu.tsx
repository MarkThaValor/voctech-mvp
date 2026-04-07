"use client";

import { motion, AnimatePresence } from "framer-motion";
import {
  Home,
  Zap,
  Book,
  Newspaper,
  RefreshCw,
  Moon,
  Sun,
  MousePointer2,
  ChevronRight,
  Copy,
  ClipboardPaste
} from "lucide-react";
import { useState, useEffect, useCallback, useRef } from "react";
import { useTheme } from "next-themes";
import Link from "next/link";
import { useRouter } from "next/navigation";

const MENU_WIDTH = 220;
const MENU_HEIGHT = 450; // Increased height for more items

export function ContextMenu() {
  const [visible, setVisible] = useState(false);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);
  const [canCopy, setCanCopy] = useState(false);
  const [isEditable, setIsEditable] = useState(false);
  const [targetElement, setTargetElement] = useState<HTMLElement | null>(null);
  const { theme, setTheme } = useTheme();
  const router = useRouter();
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const checkDesktop = () => {
      setIsDesktop(window.matchMedia("(pointer: fine)").matches);
    };
    checkDesktop();
    window.addEventListener("resize", checkDesktop);
    return () => window.removeEventListener("resize", checkDesktop);
  }, []);

  const handleContextMenu = useCallback((e: MouseEvent) => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    e.preventDefault();

    // Check for selection
    const selection = window.getSelection()?.toString();
    setCanCopy(!!selection);

    // Check for editable target
    const target = e.target as HTMLElement;
    const isInput = target.tagName === "INPUT" || target.tagName === "TEXTAREA" || target.isContentEditable;
    setIsEditable(isInput);
    setTargetElement(target);

    let x = e.clientX;
    let y = e.clientY;

    // Boundary detection
    if (x + MENU_WIDTH > window.innerWidth) {
      x = window.innerWidth - MENU_WIDTH - 10;
    }
    if (y + MENU_HEIGHT > window.innerHeight) {
      y = window.innerHeight - MENU_HEIGHT - 10;
    }

    setPosition({ x, y });
    setVisible(true);
  }, []);

  const closeMenu = useCallback(() => {
    setVisible(false);
  }, []);

  useEffect(() => {
    window.addEventListener("contextmenu", handleContextMenu);
    window.addEventListener("click", closeMenu);
    window.addEventListener("scroll", closeMenu);

    return () => {
      window.removeEventListener("contextmenu", handleContextMenu);
      window.removeEventListener("click", closeMenu);
      window.removeEventListener("scroll", closeMenu);
    };
  }, [handleContextMenu, closeMenu]);

  if (!isDesktop) return null;

  const menuItems = [
    { icon: Home, label: "Home", href: "/" },
    { icon: Zap, label: "Protocol", href: "/protocol" },
    { icon: Book, label: "Research", href: "/research" },
    { icon: Newspaper, label: "Blog", href: "/blog" },
  ];

  const handleAction = async (type: string) => {
    if (type === "refresh") {
      router.refresh();
    } else if (type === "theme") {
      setTheme(theme === "dark" ? "light" : "dark");
    } else if (type === "copy") {
      const selection = window.getSelection()?.toString();
      if (selection) {
        await navigator.clipboard.writeText(selection);
      }
    } else if (type === "paste") {
      try {
        const text = await navigator.clipboard.readText();
        if (targetElement) {
          if (targetElement instanceof HTMLInputElement || targetElement instanceof HTMLTextAreaElement) {
            const start = targetElement.selectionStart || 0;
            const end = targetElement.selectionEnd || 0;
            const val = targetElement.value;
            targetElement.value = val.substring(0, start) + text + val.substring(end);
          } else if (targetElement.isContentEditable) {
            document.execCommand("insertText", false, text);
          }
        }
      } catch (err) {
        console.error("Failed to read clipboard:", err);
      }
    }
    closeMenu();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={menuRef}
          initial={{ opacity: 0, scale: 0.95, y: -10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -10 }}
          transition={{ duration: 0.15, ease: "easeOut" }}
          style={{
            top: position.y,
            left: position.x,
            width: MENU_WIDTH
          }}
          className="fixed z-[999] p-1.5 rounded-[1.5rem] bg-background/70 backdrop-blur-2xl border border-white/10 shadow-2xl shadow-black/40 overflow-hidden"
        >
          {/* Subtle Glow Effect */}
          <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />

          <div className="flex flex-col gap-0.5">
            {/* Clipboard Actions */}
            {(canCopy || isEditable) && (
              <>
                <div className="px-3 py-2 mb-1 flex items-center justify-between opacity-40">
                  <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Actions</span>
                </div>
                {canCopy && (
                  <button
                    onClick={() => handleAction("copy")}
                    className="group flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                        <Copy className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium">Copy</span>
                    </div>
                  </button>
                )}
                {isEditable && (
                  <button
                    onClick={() => handleAction("paste")}
                    className="group flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                        <ClipboardPaste className="w-4 h-4" />
                      </div>
                      <span className="text-sm font-medium">Paste</span>
                    </div>
                  </button>
                )}
                <div className="h-px bg-white/5 my-1.5 mx-2" />
              </>
            )}

            <div className="px-3 py-2 mb-1 flex items-center justify-between opacity-40">
              <span className="text-[10px] font-bold uppercase tracking-[0.2em]">Navigation</span>
              <MousePointer2 className="w-3 h-3" />
            </div>

            {menuItems.map((item, idx) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
                className="group flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors"
                style={{ transitionDelay: `${idx * 20}ms` }}
              >
                <div className="flex items-center gap-3">
                  <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                    <item.icon className="w-4 h-4" />
                  </div>
                  <span className="text-sm font-medium">{item.label}</span>
                </div>
                <ChevronRight className="w-3.5 h-3.5 opacity-0 group-hover:opacity-40 -translate-x-2 group-hover:translate-x-0 transition-all" />
              </Link>
            ))}

            <div className="h-px bg-white/5 my-1.5 mx-2" />

            <button
              onClick={() => handleAction("theme")}
              className="group flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                  {theme === "dark" ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
                </div>
                <span className="text-sm font-medium">Switch to {theme === "dark" ? "Light" : "Dark"}</span>
              </div>
            </button>

            <button
              onClick={() => handleAction("refresh")}
              className="group flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-white/5 transition-colors"
            >
              <div className="flex items-center gap-3">
                <div className="p-1.5 rounded-lg bg-white/5 group-hover:bg-accent/20 group-hover:text-accent transition-colors">
                  <RefreshCw className="w-4 h-4" />
                </div>
                <span className="text-sm font-medium">Refresh Page</span>
              </div>
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
