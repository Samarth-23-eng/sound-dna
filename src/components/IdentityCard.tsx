"use client";

import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface IdentityCardProps {
  identity: string;
  tagline: string;
  summary: string;
}

export default function IdentityCard({ identity, tagline, summary }: IdentityCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="glass-panel p-8 rounded-3xl relative overflow-hidden border-t-primary/30"
    >
      <div className="absolute top-0 right-0 p-4 opacity-20 text-primary">
        <Sparkles size={48} />
      </div>
      <div className="relative z-10">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-primary mb-2 block">Your Sonic Identity</span>
        <h2 className="text-4xl md:text-6xl font-bold mb-3 tracking-tight leading-none">{identity}</h2>
        <p className="text-lg italic text-gray-300 mb-6 opacity-80 font-light">"{tagline}"</p>
        <div className="h-px w-12 bg-primary mb-6" />
        <p className="text-gray-400 leading-relaxed max-w-2xl text-lg font-light">
          {summary}
        </p>
      </div>
    </motion.div>
  );
}
