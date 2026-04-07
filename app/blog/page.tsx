"use client";

import { motion, AnimatePresence } from "framer-motion";
import { InteractiveGrid } from "@/components/InteractiveGrid";
import { ArrowUpRight, Search, ChefHat, Eye, ChevronLeft, ChevronRight } from "lucide-react";
import Link from "next/link";
import { BLOG_POSTS } from "@/constants/blog";
import { useState, useEffect } from "react";

export default function BlogPage() {
  const [activeSlide, setActiveSlide] = useState(0);
  const featuredPosts = BLOG_POSTS.slice(0, 3);

  const nextSlide = () => setActiveSlide((prev) => (prev + 1) % featuredPosts.length);
  const prevSlide = () => setActiveSlide((prev) => (prev - 1 + featuredPosts.length) % featuredPosts.length);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="relative min-h-screen pt-32 pb-40">
      <div className="fixed inset-0 z-0">
        <InteractiveGrid />
      </div>

      <main className="relative z-10 max-w-7xl mx-auto px-6">
        <header className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-12 border-b border-border/10 pb-12">
           <div className="max-w-2xl">
              <motion.span 
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                className="text-xs font-bold tracking-[0.3em] uppercase text-accent mb-4 block"
              >
                Archive & Insights
              </motion.span>
              <motion.h1 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-[clamp(3.5rem,10vw,7.5rem)] font-display font-black tracking-tighter leading-[0.85] uppercase"
              >
                The <br /> Journal.
              </motion.h1>
           </div>
           
           <motion.div 
             initial={{ opacity: 0, y: 10 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{ delay: 0.2 }}
             className="relative flex-shrink-0 w-full lg:w-96"
           >
              <div className="flex items-center gap-4 p-4 bg-foreground/5 backdrop-blur-xl border border-border/50 rounded-2xl group focus-within:border-accent/50 transition-all">
                <Search className="w-5 h-5 text-muted group-focus-within:text-accent transition-colors" />
                <input 
                  type="text" 
                  placeholder="Exploration neuroscience..."
                  className="bg-transparent border-none focus:ring-0 text-sm font-medium w-full placeholder:text-muted/50"
                />
              </div>
           </motion.div>
        </header>

        {/* Hero Slider */}
        <section className="relative mb-32 h-[500px] md:h-[600px] w-full overflow-hidden rounded-[3rem] border border-border bg-foreground/5">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeSlide}
              initial={{ opacity: 0, x: 100 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -100 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              className="absolute inset-0 p-8 md:p-20 flex flex-col justify-end overflow-hidden"
            >
              {/* Background Glow */}
              <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-0" />
              <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 blur-[100px] pointer-events-none" />

              <div className="relative z-10 max-w-3xl">
                <motion.span 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                  className="text-accent font-bold tracking-[0.2em] uppercase text-xs mb-4 block"
                >
                  Featured Research — {featuredPosts[activeSlide].date}
                </motion.span>
                <motion.h2 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-4xl md:text-6xl font-display font-black mb-6 leading-[1.1]"
                >
                  {featuredPosts[activeSlide].title}
                </motion.h2>
                <motion.p 
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg md:text-xl text-muted mb-10 max-w-xl"
                >
                  {featuredPosts[activeSlide].excerpt}
                </motion.p>
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                >
                  <Link 
                    href={`/blog/${featuredPosts[activeSlide].slug}`}
                    className="group h-14 px-8 rounded-full bg-foreground text-background font-bold inline-flex items-center gap-2 hover:scale-105 transition-transform"
                  >
                    Read Detailed Article
                    <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Slider Controls */}
          <div className="absolute bottom-8 right-8 z-20 flex items-center gap-4">
            <div className="flex gap-2 mr-4">
               {featuredPosts.map((_, i) => (
                 <div 
                   key={i} 
                   className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === i ? 'w-8 bg-accent' : 'w-2 bg-muted'}`}
                 />
               ))}
            </div>
            <button 
              onClick={(e) => { e.preventDefault(); prevSlide(); }}
              className="w-12 h-12 rounded-full border border-border bg-background/50 backdrop-blur-md flex items-center justify-center hover:bg-foreground hover:text-background transition-all"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button 
              onClick={(e) => { e.preventDefault(); nextSlide(); }}
              className="w-12 h-12 rounded-full border border-border bg-background/50 backdrop-blur-md flex items-center justify-center hover:bg-foreground hover:text-background transition-all"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </section>

        {/* All Posts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
           {BLOG_POSTS.map((post, idx) => (
             <motion.div 
               key={idx}
               initial={{ opacity: 0, y: 20 }}
               whileInView={{ opacity: 1, y: 0 }}
               viewport={{ once: true }}
               className="group"
             >
                <Link href={`/blog/${post.slug}`} className="block h-full p-8 rounded-[2.5rem] bg-background/40 backdrop-blur-md border border-border/50 hover:border-accent/40 transition-all hover:shadow-2xl hover:shadow-accent/5">
                   <div className="flex justify-between items-start mb-10">
                      <div className="px-3 py-1 rounded-full bg-accent/10 text-accent text-[10px] font-bold uppercase tracking-widest border border-accent/20">
                         {post.category}
                      </div>
                      <span className="text-[10px] font-bold uppercase opacity-50 tracking-widest">{post.readingTime}</span>
                   </div>
                   <h3 className="text-2xl md:text-3xl font-display font-bold mb-6 group-hover:text-accent transition-colors leading-[1.2]">
                      {post.title}
                   </h3>
                   <p className="text-muted leading-relaxed mb-10 text-sm md:text-base">
                      {post.excerpt}
                   </p>
                   <div className="flex items-center justify-between text-xs font-bold tracking-widest uppercase group-hover:text-accent transition-colors pt-6 border-t border-border/10">
                      View Insights
                      <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   </div>
                </Link>
             </motion.div>
           ))}
        </div>
      </main>
    </div>
  );
}

