"use client";

import { motion } from "framer-motion";
import { X, Music } from "lucide-react";

interface SongCardProps {
  song: { title: string; artist: string };
  onRemove: () => void;
}

export default function SongCard({ song, onRemove }: SongCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="glass-panel p-4 rounded-2xl flex items-center justify-between group hover:border-primary/50 transition-colors"
    >
      <div className="flex items-center gap-4">
        <div className="p-3 bg-white/5 rounded-xl text-primary group-hover:bg-primary group-hover:text-white transition-colors">
          <Music size={20} />
        </div>
        <div>
          <h4 className="font-bold text-white leading-tight">{song.title}</h4>
          <p className="text-sm text-gray-400">{song.artist}</p>
        </div>
      </div>
      <button 
        onClick={onRemove}
        className="p-2 text-gray-500 hover:text-primary transition-colors rounded-full hover:bg-white/5"
      >
        <X size={18} />
      </button>
    </motion.div>
  );
}
