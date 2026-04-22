"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { RefreshCw, Share2 } from "lucide-react";
import { DUMMY_PROFILE } from "@/lib/dummyData";
import IdentityCard from "@/components/IdentityCard";
import GenreBar from "@/components/GenreBar";
import VibeBar from "@/components/VibeBar";
import FeatureOrb from "@/components/FeatureOrb";
import MusicTwin from "@/components/MusicTwin";

type Profile = typeof DUMMY_PROFILE;

function getProfile(): Profile {
  if (typeof window === 'undefined') return DUMMY_PROFILE;
  
  try {
    const stored = localStorage.getItem('sounddna_result');
    console.log('Stored result:', stored);
    if (stored) {
      const json = JSON.parse(stored);
      console.log('Parsed JSON:', JSON.stringify(json, null, 2));
      if (json.profile) {
        return {
          ...DUMMY_PROFILE,
          identity: json.profile.identity,
          tagline: json.profile.tagline,
          summary: json.profile.summary,
          genres: json.profile.genres || DUMMY_PROFILE.genres,
          vibes: json.profile.vibes || DUMMY_PROFILE.vibes,
        };
      }
    }
  } catch (e) {
    console.error('Failed to load profile:', e);
  }
  return DUMMY_PROFILE;
}

export default function ResultsPage() {
  const [profile, setProfile] = useState<Profile | null>(null);

  useEffect(() => {
    const p = getProfile();
    setProfile(p);
  }, []);

  if (!profile) {
    return (
      <main className="relative min-h-screen w-full flex flex-col items-center justify-center py-20 px-4">
        <div className="z-10 text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-primary border-t-transparent mx-auto mb-4" />
          <p className="text-gray-400">Loading profile...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center py-20 px-4 overflow-hidden">
      <div className="ambient-blob w-[500px] h-[500px] bg-primary/10 top-[-10%] left-[-10%]" />
      <div className="ambient-blob w-[600px] h-[600px] bg-secondary/10 bottom-[-10%] right-[-10%]" />

      <div className="z-10 w-full max-w-5xl space-y-12">
        <IdentityCard 
          identity={profile.identity} 
          tagline={profile.tagline} 
          summary={profile.summary} 
        />

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Genres Section */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="lg:col-span-1 glass-panel p-8 rounded-3xl"
          >
            <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-gray-400">Genre DNA</h3>
            <div className="space-y-8">
              {profile.genres.map((genre, i) => (
                <GenreBar key={genre.name} index={i} {...genre} />
              ))}
            </div>
          </motion.div>

          {/* Vibes & Features Section */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="lg:col-span-2 space-y-8"
          >
            <div className="glass-panel p-8 rounded-3xl">
              <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-gray-400">Vibe Analysis</h3>
              <div className="space-y-4">
                {profile.vibes.map((vibe, i) => (
                  <VibeBar key={vibe.label} index={i} {...vibe} />
                ))}
              </div>
            </div>

            <div className="glass-panel p-8 rounded-3xl">
              <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-gray-400">Audio Metrics</h3>
              <div className="flex flex-wrap justify-around gap-8">
                <FeatureOrb label="Energy" value={profile.audioFeatures?.energy || DUMMY_PROFILE.audioFeatures.energy} index={0} />
                <FeatureOrb label="Valence" value={profile.audioFeatures?.valence || DUMMY_PROFILE.audioFeatures.valence} index={1} />
                <FeatureOrb label="Dance" value={profile.audioFeatures?.danceability || DUMMY_PROFILE.audioFeatures.danceability} index={2} />
                <FeatureOrb label="Tempo" value={profile.audioFeatures?.tempo || DUMMY_PROFILE.audioFeatures.tempo} index={3} />
                <FeatureOrb label="Acoustic" value={profile.audioFeatures?.acousticness || DUMMY_PROFILE.audioFeatures.acousticness} index={4} />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Twins Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-panel p-8 rounded-3xl"
        >
          <h3 className="text-lg font-bold mb-8 uppercase tracking-widest text-gray-400">Sonic Twins</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {DUMMY_PROFILE.musicTwins.map((twin, i) => (
              <MusicTwin key={twin.name} index={i} {...twin} />
            ))}
          </div>
        </motion.div>

        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pt-8">
          <button className="flex items-center gap-3 px-8 py-4 rounded-full glass-panel hover:bg-white/10 transition-all text-gray-300 font-bold">
            <Share2 size={20} /> Share Profile
          </button>
          <Link 
            href="/analyze" 
            className="flex items-center gap-3 px-12 py-4 rounded-full bg-primary text-white font-bold hover:scale-105 transition-all shadow-lg shadow-primary/30"
          >
            <RefreshCw size={20} /> Analyze Again
          </Link>
        </div>
      </div>
    </main>
  );
}
