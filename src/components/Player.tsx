import React, { useState } from 'react';
import { Play, Pause, SkipBack, SkipForward, Repeat, Shuffle, Volume2, Maximize2, ListMusic } from 'lucide-react';
import { Song } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface PlayerProps {
  currentSong: Song | null;
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
}

export default function Player({ currentSong, isPlaying, setIsPlaying }: PlayerProps) {
  const [volume, setVolume] = useState(80);
  const [progress, setProgress] = useState(30);

  if (!currentSong) return null;

  return (
    <motion.div 
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 h-[100px] bg-[#0b0b0bb3] backdrop-blur-xl border-t border-[#222] px-6 flex items-center justify-between z-50"
    >
      {/* Song Info */}
      <div className="flex items-center gap-4 w-[30%]">
        <div className="w-16 h-16 rounded-xl overflow-hidden shadow-2xl relative group">
          <img src={currentSong.coverUrl} alt={currentSong.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center cursor-pointer">
            <Maximize2 className="w-4 h-4 text-white" />
          </div>
        </div>
        <div className="overflow-hidden">
          <h4 className="text-white font-semibold text-sm truncate hover:underline cursor-pointer">{currentSong.title}</h4>
          <p className="text-gray-400 text-xs truncate hover:text-white cursor-pointer transition-colors">{currentSong.artist}</p>
        </div>
      </div>

      {/* Controls */}
      <div className="flex flex-col items-center gap-3 w-[40%] max-w-[600px]">
        <div className="flex items-center gap-6">
          <button className="text-gray-400 hover:text-white transition-colors"><Shuffle className="w-4 h-4" /></button>
          <button className="text-gray-400 hover:text-white transition-colors"><SkipBack className="w-5 h-5 fill-current" /></button>
          <button 
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-black hover:scale-105 transition-transform shadow-lg"
          >
            {isPlaying ? <Pause className="w-5 h-5 fill-current" /> : <Play className="w-5 h-5 fill-current ml-0.5" />}
          </button>
          <button className="text-gray-400 hover:text-white transition-colors"><SkipForward className="w-5 h-5 fill-current" /></button>
          <button className="text-gray-400 hover:text-white transition-colors"><Repeat className="w-4 h-4" /></button>
        </div>
        
        <div className="flex items-center gap-3 w-full">
          <span className="text-[10px] text-gray-400 font-mono w-8 text-right">0:45</span>
          <div className="flex-1 h-1 bg-[#222] rounded-full relative group cursor-pointer">
            <div 
              className="absolute h-full bg-brand rounded-full group-hover:bg-brand-light transition-colors"
              style={{ width: `${progress}%` }}
            />
            <div 
              className="absolute w-3 h-3 bg-white rounded-full -mt-1 opacity-0 group-hover:opacity-100 transition-opacity shadow-md"
              style={{ left: `${progress}%`, marginLeft: '-6px' }}
            />
          </div>
          <span className="text-[10px] text-gray-400 font-mono w-8">3:12</span>
        </div>
      </div>

      {/* Volume & Extras */}
      <div className="flex items-center gap-4 justify-end w-[30%]">
        <button className="text-gray-400 hover:text-white transition-colors"><ListMusic className="w-5 h-5" /></button>
        <div className="flex items-center gap-2 group w-32">
          <Volume2 className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors" />
          <div className="flex-1 h-1 bg-[#222] rounded-full relative overflow-hidden">
            <div 
              className="absolute h-full bg-gray-400 group-hover:bg-brand transition-colors"
              style={{ width: `${volume}%` }}
            />
          </div>
        </div>
        <button className="text-gray-400 hover:text-white transition-colors"><Maximize2 className="w-4 h-4" /></button>
      </div>
    </motion.div>
  );
}
