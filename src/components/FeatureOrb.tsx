"use client";

import { motion } from "framer-motion";

interface FeatureOrbProps {
  label: string;
  value: number;
  index: number;
}

export default function FeatureOrb({ label, value, index }: FeatureOrbProps) {
  const radius = 40;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-2 group">
      <div className="relative w-24 h-24 flex items-center justify-center">
        <svg className="w-full h-full rotate-[-90deg]">
          <circle 
            cx="48" cy="48" r={radius} 
            className="stroke-white/5 fill-none" 
            strokeWidth="8" 
          />
          <motion.circle 
            cx="48" cy="48" r={radius} 
            className="stroke-primary fill-none" 
            strokeWidth="8" 
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset: offset }}
            transition={{ duration: 1.5, delay: index * 0.1, ease: "easeOut" }}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-lg font-bold">{value}%</span>
        </div>
      </div>
      <span className="text-[10px] font-bold uppercase tracking-tighter text-gray-500 group-hover:text-white transition-colors">
        {label}
      </span>
    </div>
  );
}
