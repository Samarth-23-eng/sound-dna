"use client";

import { motion } from "framer-motion";

interface VibeBarProps {
  label: string;
  value: number;
  index: number;
}

export default function VibeBar({ label, value, index }: VibeBarProps) {
  return (
    <div className="flex items-center gap-4 py-2">
      <span className="text-xs font-bold uppercase tracking-widest text-gray-400 w-24 text-right">{label}</span>
      <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden relative">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${value}%` }}
          transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
          className="h-full bg-gradient-to-r from-primary via-secondary to-accent"
        />
      </div>
    </div>
  );
}
