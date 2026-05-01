import React from 'react';
import { Song } from '../types';
import { MOCK_SONGS } from '../constants';
import SongCard from './SongCard';
import { Sparkles, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'motion/react';

interface ExploreProps {
  onPlay: (song: Song) => void;
  currentSongId?: string;
}

export default function Explore({ onPlay, currentSongId }: ExploreProps) {
  const categories = [
    { label: 'Trending', icon: TrendingUp },
    { label: 'New', icon: Clock },
    { label: 'Showcase', icon: Sparkles },
  ];

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  };

  return (
    <div className="flex-1 overflow-y-auto px-10 py-10 custom-scrollbar">
      <header className="mb-12">
        <h2 className="text-4xl font-display font-bold text-white mb-2">Explore</h2>
        <p className="text-gray-400 text-lg">Discover the latest AI-generated masterpieces</p>
      </header>

      <div className="flex gap-4 mb-10 overflow-x-auto pb-4 custom-scrollbar">
        {categories.map((cat) => (
          <button 
            key={cat.label}
            className="flex items-center gap-2 px-6 py-3 bg-[#151515] hover:bg-[#1a1a1a] border border-[#222] rounded-2xl text-gray-300 transition-all font-medium whitespace-nowrap active:scale-95"
          >
            <cat.icon className="w-4 h-4 text-brand" />
            {cat.label}
          </button>
        ))}
      </div>

      <motion.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6"
      >
        {MOCK_SONGS.map((song) => (
          <motion.div key={song.id} variants={item}>
            <SongCard 
              song={song} 
              onPlay={onPlay} 
              isActive={currentSongId === song.id} 
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
