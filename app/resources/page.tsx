"use client";

import { motion } from "framer-motion";
import { InteractiveGrid } from "@/components/InteractiveGrid";
import { Download, BookOpen, Headphones, Layout, PlayCircle } from "lucide-react";
import MagneticButton from "@/components/MagneticButton";

const resources = [
  {
    title: "The 24-Hour Reset Guide",
    type: "PDF (2.4MB)",
    icon: Download,
    description: "The complete checklist for your phase 1 reset. Offline-optimized.",
    cta: "Download Guide"
  },
  {
    title: "Focus Habit Tracker",
    type: "Notion Template",
    icon: Layout,
    description: "Track your biological peaks and trough cycles for the full 7 days.",
    cta: "Get Template"
  },
  {
    title: "Neuro-Sync Soundscapes",
    type: "Audio (FLAC)",
    icon: Headphones,
    description: "Binaural and ambient soundscapes designed for high-focus deep work.",
    cta: "Listen Now"
  },
  {
    title: "Mastery Video Series",
    type: "Video Pack",
    icon: PlayCircle,
    description: "Visual walkthroughs of the physical setups for the Deep Work state.",
    cta: "Watch Series"
  }
];

export default function ResourcesPage() {
  return (
    <div className="relative min-h-screen pt-32 pb-20">
      <div className="fixed inset-0 z-0">
        <InteractiveGrid />
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-6">
        <header className="text-center mb-24">
           <motion.h1 
             initial={{ opacity: 0, scale: 0.9 }}
             animate={{ opacity: 1, scale: 1 }}
             className="text-6xl md:text-8xl font-display font-black tracking-tighter mb-8"
           >
              THE <br /> TOOLKIT.
           </motion.h1>
           <p className="text-xl text-muted max-w-xl mx-auto font-medium">
              Everything you need to successfully execute the 7-Day Focus Code in your own environment.
           </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-32">
          {resources.map((res, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="p-10 rounded-[2.5rem] bg-background/50 backdrop-blur-md border border-border/50 hover:bg-background/80 transition-all flex flex-col justify-between"
            >
               <div>
                  <div className="w-14 h-14 rounded-2xl bg-foreground text-background flex items-center justify-center mb-8">
                     <res.icon className="w-6 h-6" />
                  </div>
                  <span className="text-xs font-bold text-accent tracking-[.2em] uppercase mb-4 block">{res.type}</span>
                  <h3 className="text-3xl font-display font-bold mb-6">{res.title}</h3>
                  <p className="text-muted text-lg leading-relaxed mb-10">
                     {res.description}
                  </p>
               </div>
               <MagneticButton>
                  <button className="h-14 w-full rounded-2xl bg-accent text-white font-bold hover:brightness-110 transition-all">
                     {res.cta}
                  </button>
               </MagneticButton>
            </motion.div>
          ))}
        </div>

        <section className="text-center p-20 rounded-[4rem] border-2 border-dashed border-border opacity-60">
           <BookOpen className="w-12 h-12 mx-auto mb-8 text-muted" />
           <h2 className="text-3xl font-display font-bold mb-4 italic">More coming soon.</h2>
           <p className="max-w-md mx-auto">
              We are constantly refining the toolkit based on user data. Sign up for updates to get new assets as they drop.
           </p>
        </section>
      </main>
    </div>
  );
}
