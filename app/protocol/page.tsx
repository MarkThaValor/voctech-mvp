"use client";

import { motion } from "framer-motion";
import { InteractiveGrid } from "@/components/InteractiveGrid";
import { Brain, Zap, Target, Clock, Cpu, Monitor, Compass, ArrowRight } from "lucide-react";

const steps = [
  {
    icon: Zap,
    day: "Phase 1: Bio-Security",
    title: "Neurochemical Reset",
    content: "The first 24 hours focus on breaking the dopamine-loop cycle. By intentionally removing 'super-stimuli' (short-form video, infinite scroll), we allow the basal ganglia to recalibrate. This is the foundation of the focus code.",
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    icon: Target,
    day: "Phase 2: Environment",
    title: "Attention Architecture",
    content: "We move from biological reset to environment mastery. This involves 'frictional design'—making distractions harder to access while decreasing the cognitive load of essential tasks.",
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    icon: Clock,
    day: "Phase 3: Chrono-Sync",
    title: "Biological Rhythm",
    content: "Mastering focus is about timing, not just effort. Phase 3 aligns your hardest 'Deep Work' sessions with your core body temperature peaks and cortisol spikes.",
    color: "text-rose-500",
    bg: "bg-rose-500/10"
  }
];

export default function ProtocolPage() {
  return (
    <div className="relative min-h-screen pt-32 pb-20">
      <div className="fixed inset-0 z-0">
        <InteractiveGrid />
      </div>

      <main className="relative z-10 max-w-5xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-20"
        >
          <span className="text-accent font-bold tracking-widest uppercase text-sm mb-4 block">The Master Protocol</span>
          <h1 className="text-5xl md:text-7xl font-display font-black mb-8">Neuro-Rewiring <br /> Framework.</h1>
          <p className="text-xl text-muted max-w-2xl leading-relaxed">
            The Voctech Protocol is not a set of tips; it's a structural realignment of your brain's operating system. 
            Built on documented neuroplasticity research.
          </p>
        </motion.div>

        <div className="space-y-32">
          {steps.map((step, idx) => (
            <motion.section 
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className={`flex flex-col md:flex-row gap-12 items-center ${idx % 2 !== 0 ? 'md:flex-row-reverse' : ''}`}
            >
              <div className="flex-1">
                <div className={`w-16 h-16 rounded-2xl ${step.bg} flex items-center justify-center ${step.color} mb-8`}>
                  <step.icon className="w-8 h-8" />
                </div>
                <span className="text-sm font-bold opacity-50 uppercase tracking-widest mb-4 block">{step.day}</span>
                <h2 className="text-4xl font-display font-bold mb-6">{step.title}</h2>
                <p className="text-lg text-muted leading-relaxed mb-8">
                  {step.content}
                </p>
                <button className="flex items-center gap-2 font-bold text-accent hover:gap-4 transition-all">
                  Deep Dive Research <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="flex-1 w-full aspect-square rounded-[3rem] bg-foreground/5 border border-border overflow-hidden relative group">
                 <div className="absolute inset-0 bg-gradient-to-br from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <step.icon className={`w-32 h-32 opacity-10 group-hover:scale-110 group-hover:opacity-20 transition-all duration-700 ${step.color}`} />
                 </div>
              </div>
            </motion.section>
          ))}
        </div>
      </main>
    </div>
  );
}
