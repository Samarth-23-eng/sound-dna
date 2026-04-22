"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Dna } from "lucide-react";

export default function LoadingPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const analyzeSongs = async () => {
      try {
        const songsData = localStorage.getItem('sounddna_songs');
        if (!songsData) {
          router.push('/analyze');
          return;
        }

        const songs = JSON.parse(songsData);
        if (!songs || songs.length < 1) {
          router.push('/analyze');
          return;
        }

        const res = await fetch('http://localhost:5000/api/analyze', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ songs })
        });

        const json = await res.json();
        console.log('API Response:', JSON.stringify(json, null, 2));

        if (json.success) {
          localStorage.setItem('sounddna_result', JSON.stringify(json));
          router.push('/results');
        } else {
          setError(json.error || 'Analysis failed');
        }
      } catch (err) {
        console.error('Analysis error:', err);
        setError('Failed to connect to server');
      } finally {
        setLoading(false);
      }
    };

    analyzeSongs();
  }, [router]);

  if (error) {
    return (
      <main className="relative min-h-screen w-full flex flex-col items-center justify-center py-20 px-4">
        <div className="z-10 text-center">
          <p className="text-red-400 text-xl">{error}</p>
          <button
            onClick={() => router.push('/analyze')}
            className="mt-6 px-8 py-3 rounded-full bg-primary text-white font-bold"
          >
            Go Back
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center justify-center py-20 px-4">
      <div className="ambient-blob w-[400px] h-[400px] bg-primary/20 top-[20%] left-[20%]" />
      <div className="ambient-blob w-[500px] h-[500px] bg-secondary/20 bottom-[20%] right-[20%]" />

      <div className="z-10 text-center space-y-8">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
        >
          <Dna size={80} className="text-primary mx-auto" />
        </motion.div>

        <div className="space-y-4">
          <h1 className="text-4xl font-bold">Analyzing Your DNA</h1>
          <p className="text-gray-400 text-lg">Reading your sonic fingerprint...</p>
        </div>

        <div className="flex justify-center gap-2">
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 rounded-full bg-primary"
              animate={{ opacity: [0.3, 1, 0.3] }}
              transition={{ duration: 1, repeat: Infinity, delay: i * 0.2 }}
            />
          ))}
        </div>
      </div>
    </main>
  );
}