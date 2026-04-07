"use client";

import { motion } from "framer-motion";
import { MessageCircle, Code2 } from "lucide-react";
import { useState } from "react";

export function BuilderBadge() {
  const [isHovered, setIsHovered] = useState(false);

  // You can update this with your actual WhatsApp number, including the country code (e.g., 1234567890)
  const whatsappNumber = "+2348141625004";
  const whatsappLink = `https://wa.me/${whatsappNumber}`;

  return (
    <div className="fixed top-24 md:top-28 left-1/2 -translate-x-1/2 z-[40] group">
      <motion.a
        href={whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative flex items-center justify-center p-[1px] rounded-full cursor-pointer shadow-2xl shadow-black/50"
      >
        {/* Circular Gradient Animation Background (The "Sparkle" Border) */}
        <div
          className="absolute insetContainer overflow-hidden rounded-full w-full h-full -z-10"
          style={{ width: 'calc(100% + 2px)', height: 'calc(100% + 2px)' }}
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[200%] h-[200%] opacity-70 group-hover:opacity-100 transition-opacity"
            style={{
              background: "conic-gradient(from 0deg, transparent 0%, var(--accent) 30%, transparent 50%, var(--primary) 70%, transparent 100%)"
            }}
          />
        </div>

        {/* Inner Content */}
        <div className="relative flex items-center gap-3 pl-2 pr-4 py-1.5 rounded-full bg-background/90 backdrop-blur-2xl border border-white/5 group-hover:bg-background transition-colors duration-300">

          {/* Avatar / Icon */}
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent/20 to-primary/20 border border-white/10 flex items-center justify-center">
            <Code2 className="w-4 h-4 text-accent drop-shadow-[0_0_8px_rgba(6,182,212,0.5)]" />
          </div>

          {/* Text Info */}
          <div className="flex flex-col justify-center">
            <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-muted-foreground opacity-60">
              Built By
            </span>
            <span className="text-xs font-display font-bold text-foreground whitespace-nowrap">
              Mark Okechukwu
            </span>
          </div>

          <div className="w-px h-6 bg-border mx-1" />

          {/* WhatsApp Action */}
          <motion.div
            animate={{ scale: isHovered ? 1.05 : 1 }}
            className="flex items-center gap-1.5 text-emerald-400 group-hover:text-emerald-300 transition-colors"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-wider hidden sm:block">Connect</span>
          </motion.div>
        </div>
      </motion.a>
    </div>
  );
}
