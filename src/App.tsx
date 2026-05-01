/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Sidebar from './components/Sidebar';
import Explore from './components/Explore';
import CreatePanel from './components/CreatePanel';
import Player from './components/Player';
import { Song } from './types';
import { MOCK_SONGS } from './constants';
import { AnimatePresence, motion } from 'motion/react';
import { Library, Music, Clock, Info } from 'lucide-react';

export default function App() {
  const [activeTab, setActiveTab] = useState('explore');
  const [currentSong, setCurrentSong] = useState<Song | null>(MOCK_SONGS[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [createdSongs, setCreatedSongs] = useState<Song[]>([]);

  // Function to handle song creation
  const handleSongCreated = (newSong: Song) => {
    setCreatedSongs(prev => [newSong, ...prev]);
    setCurrentSong(newSong);
    setIsPlaying(true);
    setActiveTab('explore'); // Navigate back after creation
  };

  const handlePlaySong = (song: Song) => {
    if (currentSong?.id === song.id) {
      setIsPlaying(!isPlaying);
    } else {
      setCurrentSong(song);
      setIsPlaying(true);
    }
  };

  return (
    <div className="flex h-screen w-full bg-[#0b0b0b] relative overflow-hidden">
      {/* Global Background Glows */}
      <div className="absolute -top-[20%] -left-[10%] w-[60%] h-[60%] bg-brand/5 blur-[150px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-[20%] -right-[10%] w-[50%] h-[50%] bg-blue-500/5 blur-[120px] rounded-full pointer-events-none" />

      {/* Sidebar Navigation */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 relative">
        <AnimatePresence mode="wait">
          {activeTab === 'explore' && (
            <motion.div 
              key="explore"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 overflow-hidden flex flex-col"
            >
              <Explore 
                onPlay={handlePlaySong} 
                currentSongId={currentSong?.id} 
              />
            </motion.div>
          )}

          {activeTab === 'create' && (
            <motion.div 
              key="create"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 overflow-hidden flex flex-col"
            >
              <CreatePanel onSongCreated={handleSongCreated} />
            </motion.div>
          )}

          {activeTab === 'library' && (
            <motion.div 
              key="library"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="flex-1 overflow-y-auto px-10 py-10 custom-scrollbar"
            >
              <header className="mb-10">
                <h2 className="text-4xl font-display font-bold text-white mb-2">My Library</h2>
                <p className="text-gray-400 text-lg">Your collection of AI-generated music</p>
              </header>

              {createdSongs.length === 0 ? (
                <div className="flex flex-col items-center justify-center py-20 text-center">
                  <div className="w-20 h-20 bg-[#151515] rounded-3xl flex items-center justify-center mb-6 border border-[#222]">
                    <Music className="w-10 h-10 text-gray-500" />
                  </div>
                  <h3 className="text-xl font-bold text-white mb-2">Your library is empty</h3>
                  <p className="text-gray-400 max-w-[300px] mb-8">Start creating music with AI to build your personal collection.</p>
                  <button 
                    onClick={() => setActiveTab('create')}
                    className="px-8 py-3 bg-white text-black font-bold rounded-2xl hover:scale-105 transition-transform"
                  >
                    Go Create
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {createdSongs.map((song) => (
                    <div 
                      key={song.id}
                      className="group flex items-center gap-6 p-4 bg-[#151515] border border-[#222] rounded-3xl hover:bg-[#1a1a1a] transition-all cursor-pointer"
                      onClick={() => handlePlaySong(song)}
                    >
                      <div className="w-14 h-14 rounded-xl overflow-hidden shadow-lg relative">
                        <img src={song.coverUrl} className="w-full h-full object-cover" />
                        {currentSong?.id === song.id && isPlaying && (
                          <div className="absolute inset-0 bg-brand/60 flex items-center justify-center">
                            <div className="flex gap-0.5 items-end h-4">
                              <motion.div animate={{ height: [4, 16, 8, 12, 4] }} transition={{ repeat: Infinity, duration: 0.8 }} className="w-1 bg-white" />
                              <motion.div animate={{ height: [8, 4, 16, 4, 8] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-1 bg-white" />
                              <motion.div animate={{ height: [16, 8, 4, 12, 16] }} transition={{ repeat: Infinity, duration: 0.5 }} className="w-1 bg-white" />
                            </div>
                          </div>
                        )}
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-bold">{song.title}</h4>
                        <div className="flex items-center gap-3 text-xs text-gray-400 mt-1 uppercase tracking-wider font-semibold">
                          <span>{song.artist}</span>
                          <span className="w-1 h-1 bg-gray-600 rounded-full" />
                          <span>{song.genre}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 pr-4">
                        <div className="flex items-center gap-2 text-gray-500 text-sm">
                          <Clock className="w-4 h-4" />
                          <span>Just now</span>
                        </div>
                        <div className="px-3 py-1 bg-[#111] rounded-lg border border-[#222] text-[10px] text-gray-500 font-bold uppercase">
                          320kbps
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Player Controls */}
        <Player 
          currentSong={currentSong} 
          isPlaying={isPlaying} 
          setIsPlaying={setIsPlaying} 
        />
      </main>

      {/* Toast Notification for Creation Success */}
      <AnimatePresence>
        {createdSongs.length > 0 && activeTab === 'explore' && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="fixed top-10 right-10 z-[100] bg-brand text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-4"
          >
            <div className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center">
              <Info className="w-6 h-6" />
            </div>
            <div>
              <p className="font-bold">Generation Complete!</p>
              <p className="text-xs text-white/80 italic">"{createdSongs[0].title}" added to library</p>
            </div>
            <button 
              onClick={() => {}} 
              className="ml-4 bg-white/10 p-2 rounded-lg hover:bg-white/20 transition-colors"
            >
              <span className="text-sm font-bold">Details</span>
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
