"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Music, Sparkles, Lock, Plus } from "lucide-react";
import Link from "next/link";
import SongCard from "@/components/SongCard";

export default function AnalyzePage() {
  const [songs, setSongs] = useState<{ id: string; title: string; artist: string; albumArt: string }[]>([]);
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<{ id: string; title: string; artist: string; albumArt: string; album: string }[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showDropdown, setShowDropdown] = useState(false);

  const searchSpotify = useCallback(async (searchQuery: string) => {
    if (!searchQuery) {
      setResults([]);
      setShowDropdown(false);
      return;
    }

    setIsLoading(true);
    try {
      const res = await fetch(`http://localhost:5000/api/search?q=${encodeURIComponent(searchQuery)}`);
      const json = await res.json();

      console.log("Search API Response:", json);

      if (json.success && json.data) {
        console.log(`Received ${json.data.length} results`);
        setResults(json.data);
        setShowDropdown(true);
      } else {
        console.warn("API returned success: false or no data", json);
        setResults([]);
        setShowDropdown(false);
      }
    } catch (err) {
      console.error("Search error:", err);
      setResults([]);
      setShowDropdown(false);
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      searchSpotify(query);
    }, 400);
    return () => clearTimeout(timer);
  }, [query, searchSpotify]);

  const addSong = (song: any) => {
    if (songs.some(s => s.id === song.id)) return;
    setSongs([...songs, { id: song.id, title: song.title, artist: song.artist, albumArt: song.albumArt }]);
    setQuery("");
    setResults([]);
    setShowDropdown(false);
  };

  const removeSong = (id: string) => {
    setSongs(songs.filter(s => s.id !== id));
  };

  const canAnalyze = songs.length >= 1;
  const songCount = songs.length;
  const maxSongs = 10;

  const handleAnalyze = () => {
    if (canAnalyze) {
      localStorage.setItem('sounddna_songs', JSON.stringify(songs));
    }
  };

  return (
    <main className="relative min-h-screen w-full flex flex-col items-center py-20 px-4">
      <div className="ambient-blob w-[400px] h-[400px] bg-primary/20 top-[-10%] left-[-10%]" />
      <div className="ambient-blob w-[500px] h-[500px] bg-secondary/20 bottom-[-10%] right-[-10%]" />

      <div className="z-10 w-full max-w-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold mb-4 tracking-tight">Map Your <span className="text-primary">Sonic DNA</span></h1>
          <p className="text-gray-400 text-lg">Search for songs that define your musical identity.</p>
        </motion.div>

        <div className="relative mb-8">
          <div className="glass-panel p-4 rounded-3xl flex items-center gap-3 border-white/10 focus-within:border-primary transition-colors">
            <Search className="text-gray-500 ml-2" size={20} />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search for a song or artist..."
              className="w-full bg-transparent py-3 text-white placeholder:text-gray-600 focus:outline-none text-lg"
            />
            {isLoading && <div className="animate-spin rounded-full h-5 w-5 border-2 border-primary border-t-transparent" />}
          </div>

          <AnimatePresence>
            {showDropdown && results.length > 0 && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute z-50 w-full mt-2 bg-[#0d0d1a] border border-white/10 rounded-2xl overflow-hidden shadow-2xl"
              >
                {results.map((song) => (
                  <button
                    key={song.id}
                    onClick={() => addSong(song)}
                    className="w-full flex items-center gap-4 p-3 hover:bg-primary/10 transition-colors text-left group"
                  >
                    <img src={song.albumArt} alt={song.album} className="w-12 h-12 rounded-lg object-cover" />
                    <div className="flex-1 overflow-hidden">
                      <p className="font-bold text-white truncate">{song.title}</p>
                      <p className="text-sm text-gray-400 truncate">{song.artist} • {song.album}</p>
                    </div>
                    <div className="p-2 text-gray-500 group-hover:text-primary transition-colors">
                      <Plus size={20} />
                    </div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-col gap-3 mb-12">
          <AnimatePresence mode="popLayout">
            {songs.map((song) => (
              <SongCard
                key={song.id}
                song={{ title: song.title, artist: song.artist }}
                onRemove={() => removeSong(song.id)}
              />
            ))}
          </AnimatePresence>
          {songs.length === 0 && (
            <div className="text-center py-12 border-2 border-dashed border-white/10 rounded-3xl text-gray-600">
              <Music className="mx-auto mb-2 opacity-20" size={48} />
              <p>Your collection is empty. Start searching!</p>
            </div>
          )}
        </div>

        <div className="flex justify-center">
<Link
              href="/loading"
              onClick={handleAnalyze}
              className={`group relative px-12 py-5 rounded-full font-bold text-xl transition-all flex items-center gap-3 ${
                canAnalyze
                  ? "bg-primary text-white hover:scale-105 shadow-[0_0_30px_-10px_#ff3cac]"
                  : "bg-gray-800 text-gray-500 cursor-not-allowed opacity-50"
              }`}
            >
            {canAnalyze ? (
              <>
                Analyze My DNA <Sparkles size={20} />
              </>
            ) : (
              <>
                {songCount}/{maxSongs} songs <Lock size={20} />
              </>
            )}
          </Link>
        </div>
      </div>
    </main>
  );
}