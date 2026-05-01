import React from 'react';
import { Play, MoreHorizontal, Heart, Share2, Music2 } from 'lucide-react';
import { Song } from '../types';
import { motion } from 'motion/react';

interface SongCardProps {
  song: Song;
  onPlay: (song: Song) => void;
  isActive: boolean;
}

export default function SongCard({ song, onPlay, isActive }: SongCardProps) {
  return (
    <motion.div 
      id={`song-${song.id}`}
      whileHover={{ y: -4 }}
      className={`group relative bg-[#151515] p-4 rounded-3xl border border-[#222] hover:border-[#333] transition-all duration-300 ${isActive ? 'bg-[#1a1a1a] border-brand/20' : ''}`}
    >
      <div className="relative aspect-square rounded-2xl overflow-hidden mb-4 shadow-xl">
        <img 
          src={song.coverUrl} 
          alt={song.title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-3">
          <button 
            onClick={() => onPlay(song)}
            className="w-14 h-14 bg-brand text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 active:scale-95 transition-transform"
          >
            <Play className="w-6 h-6 fill-current ml-1" />
          </button>
        </div>
        {isActive && (
          <div className="absolute bottom-3 right-3 w-8 h-8 bg-brand rounded-lg flex items-center justify-center animate-pulse shadow-lg">
            <Music2 className="w-5 h-5 text-white" />
          </div>
        )}
      </div>

      <div>
        <div className="flex justify-between items-start mb-1">
          <h3 className="text-white font-bold text-base truncate pr-2 group-hover:text-brand transition-colors">
            {song.title}
          </h3>
          <button className="text-gray-500 hover:text-white transition-colors">
            <MoreHorizontal className="w-5 h-5" />
          </button>
        </div>
        <p className="text-gray-400 text-sm mb-3">{song.artist}</p>
        
        <div className="flex items-center justify-between border-t border-[#222] pt-3">
          <span className="px-2.5 py-1 bg-[#222] text-[10px] rounded-full text-gray-300 font-medium tracking-wide uppercase">
            {song.genre}
          </span>
          <div className="flex items-center gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
            <button className="text-gray-500 hover:text-pink-500 transition-colors">
              <Heart className="w-4 h-4" />
            </button>
            <button className="text-gray-500 hover:text-white transition-colors">
              <Share2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
