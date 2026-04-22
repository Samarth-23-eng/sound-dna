"use client";

import { motion } from "framer-motion";

interface MusicTwinProps {
  name: string;
  similarity: number;
  avatar: string;
  index: number;
}

export default function MusicTwin({ name, similarity, avatar, index }: MusicTwinProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-panel p-4 rounded-2xl flex items-center gap-4 group hover:border-accent/50 transition-colors"
    >
      <div className="w-12 h-12 rounded-full bg-gradient-to-br from-accent via-secondary to-primary flex items-center justify-center font-bold text-white shadow-lg shadow-accent/20">
        {avatar}
      </div>
      <div className="flex-1">
        <p className="font-bold text-sm">{name}</p>
        <p className="text-xs text-gray-500">{similarity}% Match</p>
      </div>
      <div className="text-xs font-bold text-accent opacity-0 group-hover:opacity-100 transition-opacity">
        Connect
      </div>
    </motion.div>
  );
}
