"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Zap } from "lucide-react";

export default function LandingPage() {
  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden px-4">
      {/* Ambient Background Blobs */}
      <div className="ambient-blob w-[500px] h-[500px] bg-primary top-[-10%] left-[-10%]" />
      <div className="ambient-blob w-[600px] h-[600px] bg-secondary bottom-[-10%] right-[-10%]" />
      <div className="ambient-blob w-[400px] h-[400px] bg-accent top-[20%] right-[-5%]" />

      <div className="z-10 text-center max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 className="text-7xl md:text-9xl font-bold tracking-tighter mb-6 bg-gradient-to-b from-white to-gray-400 bg-clip-text text-transparent">
            SoundDNA
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-xl md:text-2xl text-gray-400 mb-12 max-w-2xl mx-auto leading-relaxed"
        >
          Your music taste is more than just a playlist. It is a sonic signature.
          Uncover the deep architectural patterns of your listening habits.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="flex flex-col items-center gap-6"
        >
          <Link 
            href="/analyze" 
            className="group relative px-8 py-4 bg-primary text-white font-bold rounded-full text-lg transition-all hover:scale-105 active:scale-95 overflow-hidden"
          >
            <span className="relative z-10 flex items-center gap-2">
              Start Analyzing <Zap size={20} fill="currentColor" />
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-primary via-secondary to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </Link>
          
          <p className="text-sm text-gray-500 font-medium tracking-wide uppercase">
            AI-Powered Sonic Profiling
          </p>
        </motion.div>
      </div>
    </main>
  );
}
