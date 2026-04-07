"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Download, X, Brain, Sparkles } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function InstallPrompt() {
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    const handler = (e: any) => {
      e.preventDefault();
      setDeferredPrompt(e);
      // Logic: Show prompt after 5 seconds of the user being on the site
      const timer = setTimeout(() => setShowPrompt(true), 5000);
      return () => clearTimeout(timer);
    };

    window.addEventListener("beforeinstallprompt", handler);

    return () => {
      window.removeEventListener("beforeinstallprompt", handler);
    };
  }, []);

  const handleInstall = async () => {
    if (!deferredPrompt) return;
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    if (outcome === "accepted") {
      setDeferredPrompt(null);
      setShowPrompt(false);
    }
  };

  return (
    <AnimatePresence>
      {showPrompt && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 100, opacity: 0 }}
          className="fixed bottom-24 left-4 right-4 md:bottom-8 md:left-auto md:right-8 z-[100] max-w-sm"
        >
          <div className="relative overflow-hidden p-6 rounded-[2rem] bg-background/80 backdrop-blur-2xl border border-accent/20 shadow-2xl shadow-accent/10">
            {/* Animated background flare */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/20 rounded-full blur-3xl animate-pulse" />

            <button
              onClick={() => setShowPrompt(false)}
              className="absolute top-4 right-4 p-1 rounded-full hover:bg-foreground/5 text-muted hover:text-foreground transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex gap-4 items-start mb-6">
              <div className="w-12 h-12 rounded-2xl bg-foreground flex items-center justify-center shrink-0">
                <Brain className="w-6 h-6 text-background" />
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h4 className="font-display font-bold text-lg">Voctech App</h4>
                  <Sparkles className="w-3 h-3 text-accent" />
                </div>
                <p className="text-sm text-muted leading-snug">
                  Install the Protocol on your home screen for an offline, app-like experience.
                </p>
              </div>
            </div>

            <MagneticButton className="w-full">
              <button
                onClick={handleInstall}
                className="w-full h-11 text-[10px] sm:text-xs rounded-xl bg-accent text-white font-bold uppercase tracking-[0.2em] flex items-center justify-center gap-2 hover:brightness-110 transition-all shadow-lg shadow-accent/20"
              >
                <Download className="w-3.5 h-3.5" />
                Install Now
              </button>
            </MagneticButton>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
