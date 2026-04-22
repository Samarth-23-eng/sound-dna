"use client";

import { motion } from "framer-motion";

interface GenreBarProps {
  name: string;
  pct: number;
  color: string;
  index: number;
}

export default function GenreBar({ name, pct, color, index }: GenreBarProps) {
  return (
    <div className="space-y-2">
      <div className="flex justify-between items-end">
        <span className="text-sm font-medium text-gray-300">{name}</span>
        <span className="text-xs font-bold text-gray-500">{pct}%</span>
      </div>
      <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: `${pct}%` }}
          transition={{ duration: 1, delay: index * 0.1, ease: "easeOut" }}
          className="h-full rounded-full"
          style={{ backgroundColor: color }}
        />
      </div>
    </div>
  );
}
