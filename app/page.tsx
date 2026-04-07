"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "framer-motion";
import { 
  Zap, 
  Brain, 
  Shield, 
  Target, 
  Cpu, 
  Sparkles, 
  ArrowRight,
  BookOpen,
  LayoutGrid,
  Clock,
  Compass,
  Monitor
} from "lucide-react";
import MagneticButton from "@/components/MagneticButton";
import { ThemeToggle } from "@/components/ThemeToggle";
import { InteractiveGrid } from "@/components/InteractiveGrid";
import { useRef, useEffect, useState } from "react";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const focusDays = [
  {
    day: "Day 1",
    title: "Reset the Reward Circuit",
    description: "Break the dopamine loops and regain control over your focus triggers.",
    icon: Zap,
    color: "from-blue-500 to-cyan-500"
  },
  {
    day: "Day 2",
    title: "Audit Your Attention",
    description: "Map your digital environment and identify the gravity of distractions.",
    icon: Target,
    color: "from-purple-500 to-indigo-500"
  },
  {
    day: "Day 3",
    title: "Biological Synchrony",
    description: "Align your peak work output with your body's circadian rhythm.",
    icon: Clock,
    color: "from-rose-500 to-orange-500"
  },
  {
    day: "Day 4",
    title: "The Deep Work Stack",
    description: "Implement the protocol for entering flow states on command.",
    icon: Cpu,
    color: "from-emerald-500 to-teal-500"
  },
  {
    day: "Day 5",
    title: "Digital Architecture",
    description: "Design a friction-free workspace that fosters deep thought.",
    icon: Monitor,
    color: "from-amber-500 to-yellow-500"
  },
  {
    day: "Day 6",
    title: "Information Curation",
    description: "Move from infinite scroll to intentional learning and synthesis.",
    icon: Compass,
    color: "from-sky-500 to-blue-500"
  },
  {
    day: "Day 7",
    title: "Mastery Integration",
    description: "Lock in the focus code as a permanent operating system for your life.",
    icon: Brain,
    color: "from-indigo-500 to-purple-500"
  }
];

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [isMobile, setIsMobile] = useState(false);

  // Auto-tilt loop for mobile
  useEffect(() => {
    const checkMobile = () => {
      setIsMobile('ontouchstart' in window || navigator.maxTouchPoints > 0);
    };
    checkMobile();
    
    if (isMobile) {
      let frame: number;
      const animate = (time: number) => {
        // Subtle oscillation: sin wave
        const x = Math.sin(time / 2000) * 150;
        const y = Math.cos(time / 2500) * 150;
        mouseX.set(x);
        mouseY.set(y);
        frame = requestAnimationFrame(animate);
      };
      frame = requestAnimationFrame(animate);
      return () => cancelAnimationFrame(frame);
    }
  }, [isMobile]);

  // Smoothing for 3D tilt
  const springX = useSpring(mouseX, { stiffness: 100, damping: 30 });
  const springY = useSpring(mouseY, { stiffness: 100, damping: 30 });

  const rotateX = useTransform(springY, [-300, 300], [10, -10]);
  const rotateY = useTransform(springX, [-300, 300], [-10, 10]);

  // Parallax layers
  const layer1X = useTransform(springX, [-500, 500], [-20, 20]);
  const layer1Y = useTransform(springY, [-500, 500], [-20, 20]);
  
  const layer2X = useTransform(springX, [-500, 500], [40, -40]);
  const layer2Y = useTransform(springY, [-500, 500], [40, -40]);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    mouseX.set(x);
    mouseY.set(y);
  };

  const scrollRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: scrollRef,
    offset: ["start end", "end end"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <div 
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen selection:bg-accent selection:text-white overflow-x-hidden"
    >
      {/* Background Layer */}
      <div className="fixed inset-0 z-0">
        <InteractiveGrid />
        
        {/* 3D Depth Particles/Orbs */}
        <motion.div 
          style={{ x: layer1X, y: layer1Y, willChange: "transform" }}
          className="absolute top-1/4 -left-20 w-80 h-80 bg-primary/20 rounded-full blur-[80px] md:blur-[120px] pointer-events-none" 
        />
        <motion.div 
          style={{ x: layer2X, y: layer2Y, willChange: "transform" }}
          className="absolute bottom-1/4 -right-20 w-96 h-96 bg-accent/20 rounded-full blur-[100px] md:blur-[150px] pointer-events-none" 
        />
      </div>

      <nav className="relative z-10 flex items-center justify-between px-6 py-8 md:px-12 opacity-0 pointer-events-none">
        {/* Placeholder for layout consistency, invisible since we use global Navbar */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-foreground" />
          <span className="text-xl font-display font-bold tracking-tighter">VOCTECH</span>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 flex flex-col items-center px-6 md:px-12 pt-32 pb-40 text-center max-w-7xl mx-auto perspective-1000">
        <motion.div
           style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
           className="flex flex-col items-center"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="mb-6 inline-flex items-center gap-2 px-3 py-1 rounded-full border border-border bg-background/50 backdrop-blur-sm text-[clamp(10px,2vw,12px)] font-semibold tracking-widest uppercase text-muted"
          >
            <Sparkles className="w-3 h-3 text-accent" />
            The Neuroscience of Attention
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 30, translateZ: 0 }}
            animate={{ opacity: 1, y: 0, translateZ: 50 }}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-[clamp(3.5rem,15vw,8rem)] font-display font-extrabold tracking-tight mb-8 leading-[0.9] md:leading-[1]"
          >
            THE 7-DAY <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
              FOCUS CODE
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20, translateZ: 0 }}
            animate={{ opacity: 1, y: 0, translateZ: 30 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[clamp(1.125rem,4vw,1.5rem)] text-muted max-w-2xl mb-12 font-medium leading-relaxed px-4"
          >
            A brain-based system to regulate your reward loops, reduce sensory overload, and master deep attention.
          </motion.p>
        </motion.div>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8, delay: 0.3 }}
           className="flex flex-col sm:flex-row gap-4"
        >
          <MagneticButton>
            <button className="h-14 px-8 rounded-full bg-foreground text-background font-bold flex items-center gap-2 group hover:scale-105 transition-transform">
              Get the Focus Code
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </MagneticButton>
          
          <button className="h-14 px-8 rounded-full border border-border bg-background/30 backdrop-blur-sm font-bold hover:bg-border/50 transition-colors">
            Free 24-Hour Reset
          </button>
        </motion.div>
      </main>

      {/* 7-Day Grid */}
      <section ref={scrollRef} className="relative z-10 px-6 md:px-12 py-32 bg-foreground/[0.02] border-y border-border overflow-hidden">
        {/* Neural Path Filament */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none opacity-20 hidden lg:block">
          <svg width="100%" height="100%" viewBox="0 0 1000 1000" fill="none" preserveAspectRatio="none">
            <motion.path
              d="M500,0 C600,200 400,300 500,500 C600,700 400,800 500,1000"
              stroke="url(#neural-gradient)"
              strokeWidth="2"
              strokeDasharray="1"
              style={{ pathLength }}
            />
            <defs>
              <linearGradient id="neural-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--primary)" />
                <stop offset="100%" stopColor="var(--accent)" />
              </linearGradient>
            </defs>
          </svg>
        </div>

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6 italic">The Protocol</h2>
              <p className="text-lg text-muted">
                Seven days of structured neuro-rewiring designed to strip away distraction and rebuild your cognitive foundation.
              </p>
            </div>
            <div className="flex gap-4">
               <div className="px-4 py-2 rounded-lg bg-orange-500/10 text-orange-500 text-sm font-bold border border-orange-500/20">
                  Science Backed
               </div>
               <div className="px-4 py-2 rounded-lg bg-blue-500/10 text-blue-500 text-sm font-bold border border-blue-500/20">
                  No Fluff
               </div>
            </div>
          </div>

          <motion.div 
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {focusDays.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeInUp}
                className="group relative p-8 rounded-3xl border border-border bg-background/40 backdrop-blur-lg hover:border-accent/50 transition-all duration-500 hover:shadow-2xl hover:shadow-accent/5"
              >
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center text-white mb-6 group-hover:scale-110 transition-transform duration-500`}>
                  <item.icon className="w-6 h-6" />
                </div>
                <span className="text-xs font-bold tracking-widest uppercase opacity-50 mb-2 block">{item.day}</span>
                <h3 className="text-2xl font-display font-bold mb-4">{item.title}</h3>
                <p className="text-muted leading-relaxed">
                  {item.description}
                </p>
                <div className="absolute top-8 right-8 text-4xl font-display font-black opacity-[0.03] group-hover:opacity-[0.07] transition-opacity">
                  0{idx + 1}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative z-10 px-6 md:px-12 py-40 overflow-hidden">
        <div className="max-w-4xl mx-auto text-center relative">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="p-12 md:p-24 rounded-[3rem] bg-foreground text-background relative overflow-hidden group"
          >
            {/* Background pattern */}
            <div className="absolute inset-0 opacity-10 pointer-events-none">
              <div className="absolute top-0 right-0 w-64 h-64 bg-accent rounded-full blur-[100px]" />
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary rounded-full blur-[100px]" />
            </div>

            <h2 className="text-4xl md:text-6xl font-display font-bold mb-8 relative z-10">
              Ready to reclaim <br /> your focus?
            </h2>
            <p className="text-xl opacity-70 mb-12 max-w-xl mx-auto relative z-10">
              Stop fighting your biology. Start using it. Join thousands already using the Protocol.
            </p>
            <div className="relative z-10 flex flex-col sm:flex-row justify-center gap-4">
              <button className="h-16 px-10 rounded-full bg-background text-foreground font-bold hover:scale-105 transition-transform flex items-center justify-center gap-2">
                Order the Book
                <BookOpen className="w-5 h-5" />
              </button>
              <button className="h-16 px-10 rounded-full border border-background/20 hover:bg-background/10 transition-colors flex items-center justify-center gap-2">
                Join Research Group
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 px-6 md:px-12 py-20 border-t border-border mt-20">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-12">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="flex items-center gap-2">
              <div className="w-6 h-6 rounded bg-foreground flex items-center justify-center">
                <Brain className="w-4 h-4 text-background" />
              </div>
              <span className="text-lg font-display font-bold tracking-tighter uppercase">Voctech</span>
            </div>
            <p className="text-sm text-muted">© 2026 Voctech Ventures. All rights reserved.</p>
          </div>
          
          <div className="flex gap-12">
            <div className="flex flex-col gap-4 items-center md:items-start">
              <h4 className="text-xs font-bold uppercase tracking-widest opacity-50">Social</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-accent transition-colors">Twitter</a>
                <a href="#" className="hover:text-accent transition-colors">LinkedIn</a>
              </div>
            </div>
            <div className="flex flex-col gap-4 items-center md:items-start">
              <h4 className="text-xs font-bold uppercase tracking-widest opacity-50">Legal</h4>
              <div className="flex gap-4">
                <a href="#" className="hover:text-accent transition-colors">Privacy</a>
                <a href="#" className="hover:text-accent transition-colors">Terms</a>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

