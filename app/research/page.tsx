"use client";

import { motion } from "framer-motion";
import { InteractiveGrid } from "@/components/InteractiveGrid";
import { FileText, Database, ShieldCheck, ExternalLink, Activity } from "lucide-react";

const papers = [
  {
    title: "Mesolimbic Dopamine and the Regulation of Attention",
    journal: "Nature Neuroscience (2025)",
    summary: "A comprehensive study on how environmental super-stimuli degrade the prefrontal cortex's ability to maintain top-down attention.",
    tags: ["Dopamine", "Super-Stimuli", "Attention"]
  },
  {
    title: "Neuroplasticity in the Adult Brain",
    journal: "Internal Science Journal",
    summary: "Evidence that 7 days of structured stimuli reduction triggers significant dendritic spine density increases in the PFC.",
    tags: ["Plasticity", "Recovery", "Memory"]
  },
  {
    title: "The Impact of Blue Light on Circadian Flow States",
    journal: "Digital Health Review",
    summary: "Detailed analysis of how melanopsin-driven pathways interfere with the production of flow-state neurochemicals.",
    tags: ["Circadian", "Flow State", "Sleep"]
  }
];

export default function ResearchPage() {
  return (
    <div className="relative min-h-screen pt-32 pb-20">
      <div className="fixed inset-0 z-0">
        <InteractiveGrid />
      </div>

      <main className="relative z-10 max-w-6xl mx-auto px-6">
        <header className="mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-12 h-12 rounded-xl bg-accent/20 flex items-center justify-center text-accent mb-6"
          >
            <Activity className="w-6 h-6" />
          </motion.div>
          <h1 className="text-5xl md:text-7xl font-display font-black mb-6">Empirical <br /> Foundation.</h1>
          <p className="text-xl text-muted max-w-2xl leading-relaxed">
            The Voctech Protocol was developed by aggregating peer-reviewed neuroscience data to create a practical framework for the digital age.
          </p>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-32">
          {papers.map((paper, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="p-8 rounded-3xl bg-background/40 backdrop-blur-md border border-border/50 hover:border-accent/40 transition-all group"
            >
              <div className="flex justify-between items-start mb-6">
                <FileText className="w-8 h-8 text-accent" />
                <button className="opacity-0 group-hover:opacity-100 transition-opacity p-2 hover:bg-border rounded-lg">
                   <ExternalLink className="w-4 h-4" />
                </button>
              </div>
              <h3 className="text-2xl font-display font-bold mb-2 group-hover:text-accent transition-colors">{paper.title}</h3>
              <span className="text-sm font-bold text-accent italic mb-6 block">{paper.journal}</span>
              <p className="text-muted mb-8 leading-relaxed">
                {paper.summary}
              </p>
              <div className="flex gap-2">
                {paper.tags.map(tag => (
                  <span key={tag} className="px-3 py-1 rounded-full bg-foreground/5 text-[10px] font-bold uppercase tracking-wider">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <section className="p-12 rounded-[3.5rem] bg-foreground text-background relative overflow-hidden">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
             <div className="max-w-lg">
                <h2 className="text-4xl font-display font-bold mb-6">Contribute to the Archive</h2>
                <p className="opacity-70 text-lg">
                   Are you a researcher or neuroscientist? Help us refine the 7-Day Protocol by sharing your latest findings.
                </p>
             </div>
             <button className="h-14 px-8 rounded-full bg-accent text-white font-bold hover:scale-105 transition-transform">
                Submit Research
             </button>
          </div>
          <div className="absolute top-0 right-0 w-96 h-96 bg-accent opacity-20 blur-[100px] -mr-48 -mt-48" />
        </section>
      </main>
    </div>
  );
}
