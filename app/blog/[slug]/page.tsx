"use client";

import { motion } from "framer-motion";
import { InteractiveGrid } from "@/components/InteractiveGrid";
import { ArrowLeft, Clock, Share2, Bookmark, AlertCircle } from "lucide-react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { BLOG_POSTS } from "@/constants/blog";

export default function BlogPost() {
  const { slug } = useParams();
  const post = BLOG_POSTS.find(p => p.slug === slug);

  if (!post) {
    return (
      <div className="relative min-h-screen flex items-center justify-center pt-32 pb-20">
         <div className="fixed inset-0 z-0"><InteractiveGrid /></div>
         <div className="relative z-10 text-center">
            <AlertCircle className="w-16 h-16 mx-auto mb-6 text-accent" />
            <h1 className="text-4xl font-display font-black mb-4">Post Not Found</h1>
            <p className="text-muted mb-8">The article you looking for doesn't exist or has been moved.</p>
            <Link href="/blog" className="h-12 px-8 rounded-full bg-foreground text-background font-bold inline-flex items-center">
               Back to Journal
            </Link>
         </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen pt-32 pb-20">
      <div className="fixed inset-0 z-0">
        <InteractiveGrid />
      </div>

      <main className="relative z-10 max-w-3xl mx-auto px-6">
        <Link 
          href="/blog" 
          className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-muted hover:text-accent mb-12 group transition-colors"
        >
          <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          Back to Journal
        </Link>

        <motion.article
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <header className="mb-16">
            <div className="flex items-center gap-4 mb-8">
               <span className="px-3 py-1 rounded-full bg-accent text-white text-[10px] font-bold uppercase tracking-wider">
                  {post.category}
               </span>
               <div className="flex items-center gap-2 text-xs font-bold text-muted uppercase tracking-widest">
                  <Clock className="w-3 h-3" />
                  {post.readingTime}
               </div>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-black leading-tight mb-8">
               {post.title}
            </h1>
            <div className="flex items-center justify-between pb-8 border-b border-border">
               <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-foreground" />
                  <div>
                     <p className="text-sm font-bold">Voctech Editor</p>
                     <p className="text-xs text-muted font-medium">{post.date}</p>
                  </div>
               </div>
               <div className="flex gap-4">
                  <button className="p-2 hover:bg-border rounded-lg transition-colors"><Share2 className="w-4 h-4" /></button>
                  <button className="p-2 hover:bg-border rounded-lg transition-colors"><Bookmark className="w-4 h-4" /></button>
               </div>
            </div>
          </header>

          <div className="prose prose-lg dark:prose-invert prose-p:text-muted prose-headings:font-display prose-headings:font-bold prose-p:leading-relaxed max-w-none">
            <p className="text-xl font-medium text-foreground mb-8">
              {post.excerpt}
            </p>
            
            <h2 className="text-3xl mt-12 mb-6">Scientific Context</h2>
            <p className="mb-8 font-serif leading-loose italic opacity-80">
               Exploring the neural pathways and cognitive mechanisms behind {post.title.toLowerCase()}.
            </p>

            <div className="my-12 p-8 rounded-[2rem] bg-foreground/[0.03] border border-border">
               <p className="mb-0 italic leading-relaxed text-muted">
                  {post.content}
               </p>
            </div>

            <p className="mb-8">
              Every detail matters when we discuss neuro-rewiring. Understanding the relationship between stimuli and behavioral output allows for a more intentional design of the day.
            </p>

            <blockquote className="border-l-4 border-accent pl-8 py-4 my-12 italic text-2xl font-display text-accent bg-accent/5 rounded-r-2xl">
              "Systematic attention is the root of systematic success."
            </blockquote>
          </div>
        </motion.article>

        <section className="mt-32 p-12 rounded-[3.5rem] bg-accent/10 border border-accent/20 text-center">
           <h3 className="text-2xl font-display font-bold mb-4">Start the Reset Today</h3>
           <p className="text-muted mb-8 max-w-lg mx-auto">
              Ready to apply this science to your own life? The 7-Day Protocol was built specifically for this transition.
           </p>
           <Link href="/protocol">
              <button className="h-14 px-8 rounded-full bg-accent text-white font-bold hover:scale-105 transition-transform">
                 View the Protocol
              </button>
           </Link>
        </section>
      </main>
    </div>
  );
}

