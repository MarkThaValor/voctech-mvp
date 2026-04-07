"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Play, Pause, Volume2, Waves } from "lucide-react";
import { useState, useEffect, useRef } from "react";

export function FocusPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [mounted, setMounted] = useState(false);
  
  // Audio state
  const audioCtx = useRef<AudioContext | null>(null);
  const oscillator1 = useRef<OscillatorNode | null>(null);
  const oscillator2 = useRef<OscillatorNode | null>(null);
  const gainNode = useRef<GainNode | null>(null);

  useEffect(() => {
    setMounted(true);
    return () => stopAudio();
  }, []);

  const initAudio = () => {
    if (!audioCtx.current) {
      audioCtx.current = new (window.AudioContext || (window as any).webkitAudioContext)();
      
      // We'll create a subtle Alpha/Beta frequency (Binaural Beat)
      // Left ear: 200Hz, Right ear: 210Hz (Frequency difference = 10Hz Alpha/Beta focus)
      
      gainNode.current = audioCtx.current.createGain();
      gainNode.current.gain.setValueAtTime(0, audioCtx.current.currentTime);
      gainNode.current.connect(audioCtx.current.destination);

      oscillator1.current = audioCtx.current.createOscillator();
      oscillator1.current.type = "sine";
      oscillator1.current.frequency.setValueAtTime(200, audioCtx.current.currentTime);
      
      oscillator2.current = audioCtx.current.createOscillator();
      oscillator2.current.type = "sine";
      oscillator2.current.frequency.setValueAtTime(210, audioCtx.current.currentTime);

      const panner1 = audioCtx.current.createStereoPanner();
      panner1.pan.setValueAtTime(-1, audioCtx.current.currentTime);
      
      const panner2 = audioCtx.current.createStereoPanner();
      panner2.pan.setValueAtTime(1, audioCtx.current.currentTime);

      oscillator1.current.connect(panner1);
      panner1.connect(gainNode.current);
      
      oscillator2.current.connect(panner2);
      panner2.connect(gainNode.current);

      oscillator1.current.start();
      oscillator2.current.start();
    }
  };

  const togglePlay = () => {
    if (!isPlaying) {
      initAudio();
      audioCtx.current?.resume();
      gainNode.current?.gain.linearRampToValueAtTime(0.08, audioCtx.current!.currentTime + 1);
      setIsPlaying(true);
    } else {
      gainNode.current?.gain.linearRampToValueAtTime(0, audioCtx.current!.currentTime + 0.5);
      setTimeout(() => {
        audioCtx.current?.suspend();
        setIsPlaying(false);
      }, 500);
    }
  };

  const stopAudio = () => {
    oscillator1.current?.stop();
    oscillator2.current?.stop();
    audioCtx.current?.close();
  };

  if (!mounted) return null;

  return (
    <motion.div
      initial={{ x: 100, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      className="fixed bottom-24 right-4 md:bottom-8 md:right-32 z-50"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-3 p-2 pr-4 rounded-full bg-background/50 backdrop-blur-2xl border border-accent/20 shadow-xl shadow-accent/5">
        <button
          onClick={togglePlay}
          className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
            isPlaying ? "bg-accent text-white" : "bg-foreground text-background"
          }`}
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 ml-0.5" />}
        </button>

        <div className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-70">Focus Frequency</span>
            {isPlaying && (
              <motion.div 
                className="flex gap-0.5 items-end h-2"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
              >
                {[1, 2, 3, 4].map((i) => (
                  <motion.div
                    key={i}
                    className="w-0.5 bg-accent"
                    animate={{ height: ["20%", "100%", "20%"] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                  />
                ))}
              </motion.div>
            )}
          </div>
          <span className="text-[9px] font-medium opacity-40">
            {isPlaying ? "Deep Focus | Alpha 10Hz" : "Stationary Focus Off"}
          </span>
        </div>

        <AnimatePresence>
          {isHovered && (
            <motion.div
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: "auto", opacity: 1 }}
              exit={{ width: 0, opacity: 0 }}
              className="flex items-center gap-2 overflow-hidden border-l border-border/50 ml-2 pl-3"
            >
              <Volume2 className="w-3.5 h-3.5 opacity-40" />
              <Waves className="w-3.5 h-3.5 opacity-40" />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}
