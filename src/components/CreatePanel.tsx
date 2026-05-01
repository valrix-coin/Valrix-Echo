import React, { useState } from 'react';
import { Wand2, Music4, Mic2, Settings2, Trash2, CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { interpretMusicPrompt } from '../services/geminiService';
import { Song } from '../types';

interface CreatePanelProps {
  onSongCreated: (song: Song) => void;
}

export default function CreatePanel({ onSongCreated }: CreatePanelProps) {
  const [prompt, setPrompt] = useState('');
  const [isCustom, setIsCustom] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationSteps, setGenerationSteps] = useState<string[]>([]);

  const handleCreate = async () => {
    if (!prompt.trim() || isGenerating) return;

    setIsGenerating(true);
    setGenerationSteps(['Interpreting prompt...', 'Conceptualizing melodies...', 'Synthesizing stems...']);
    
    try {
      const result = await interpretMusicPrompt(prompt);
      
      // Simulate generation delay
      await new Promise(r => setTimeout(r, 4000));

      const newSong: Song = {
        id: Math.random().toString(36).substr(2, 9),
        title: result.title,
        artist: result.artist,
        genre: result.genre,
        coverUrl: `https://images.unsplash.com/photo-${1600000000000 + Math.floor(Math.random() * 1000000)}?q=80&w=1000&auto=format&fit=crop`,
        duration: 180 + Math.floor(Math.random() * 120),
        prompt: prompt,
        createdAt: new Date().toISOString()
      };

      onSongCreated(newSong);
      setPrompt('');
      setGenerationSteps([]);
    } catch (error) {
      console.error(error);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="flex-1 overflow-y-auto px-10 py-10 custom-scrollbar flex justify-center">
      <div className="w-full max-w-[800px]">
        <header className="mb-10 text-center">
          <h2 className="text-4xl font-display font-bold text-white mb-2">Create</h2>
          <p className="text-gray-400 text-lg">Turn your imagination into sound</p>
        </header>

        <div className="bg-[#111] border border-[#222] rounded-[32px] p-8 shadow-2xl relative overflow-hidden">
          {/* Decorative gradients */}
          <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-brand/5 blur-[100px] -z-10" />
          <div className="absolute bottom-0 left-0 w-[200px] h-[200px] bg-blue-500/5 blur-[80px] -z-10" />

          <div className="flex items-center justify-between mb-8">
            <div className="flex bg-[#1a1a1a] p-1 rounded-2xl border border-[#222]">
              <button 
                onClick={() => setIsCustom(false)}
                className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all ${!isCustom ? 'bg-[#333] text-white shadow-lg' : 'text-gray-400 hover:text-gray-300'}`}
              >
                Simple
              </button>
              <button 
                onClick={() => setIsCustom(true)}
                className={`px-6 py-2 rounded-xl text-sm font-semibold transition-all ${isCustom ? 'bg-[#333] text-white shadow-lg' : 'text-gray-400 hover:text-gray-300'}`}
              >
                Custom
              </button>
            </div>
            <button className="p-2 text-gray-500 hover:text-white transition-colors">
              <Settings2 className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-6">
            <div>
              <label className="block text-xs font-bold text-gray-500 uppercase tracking-widest mb-3 px-1">Song Description</label>
              <div className="relative group">
                <textarea 
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder="e.g. A futuristic synthwave track with heavy bass and celestial soaring vocals in the style of 80s sci-fi..."
                  className="w-full h-40 bg-[#151515] border border-[#222] group-focus-within:border-brand/40 group-hover:border-[#333] rounded-3xl p-6 text-white text-lg resize-none placeholder:text-gray-600 focus:outline-none transition-all custom-scrollbar"
                />
                <button 
                  onClick={() => setPrompt('')}
                  className="absolute bottom-6 right-6 p-2 text-gray-600 hover:text-white transition-colors"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            </div>

            {isCustom && (
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="grid grid-cols-2 gap-4"
              >
                <div className="bg-[#151515] border border-[#222] p-4 rounded-3xl flex items-center gap-3">
                  <Music4 className="w-5 h-5 text-gray-500" />
                  <input placeholder="Style" className="bg-transparent text-sm w-full focus:outline-none" />
                </div>
                <div className="bg-[#151515] border border-[#222] p-4 rounded-3xl flex items-center gap-3">
                  <Mic2 className="w-5 h-5 text-gray-500" />
                  <input placeholder="Lyrics (optional)" className="bg-transparent text-sm w-full focus:outline-none" />
                </div>
              </motion.div>
            )}

            <button 
              onClick={handleCreate}
              disabled={!prompt.trim() || isGenerating}
              className={`w-full py-5 rounded-3xl flex items-center justify-center gap-3 font-bold text-lg transition-all shadow-xl active:scale-95 disabled:opacity-50 disabled:active:scale-100 ${
                isGenerating ? 'bg-gray-800 text-gray-400' : 'bg-brand text-white hover:bg-[#ff4e63] hover:shadow-brand/20'
              }`}
            >
              <Wand2 className={`w-6 h-6 ${isGenerating ? 'animate-spin' : ''}`} />
              {isGenerating ? 'Synthesizing...' : 'Create'}
            </button>
          </div>

          <AnimatePresence>
            {isGenerating && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="mt-8 space-y-3"
              >
                {generationSteps.map((step, i) => (
                  <motion.div 
                    key={step}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: i * 1 }}
                    className="flex items-center gap-3 text-sm text-gray-400"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-brand animate-pulse" />
                    {step}
                  </motion.div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="mt-12">
          <h3 className="text-xl font-bold text-white mb-6 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-green-500" />
            Recent Creations
          </h3>
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-[#151515] border border-[#222] p-4 rounded-2xl group hover:border-brand/20 transition-all cursor-pointer">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-[#222] rounded-xl flex items-center justify-center">
                  <Music4 className="w-6 h-6 text-gray-500" />
                </div>
                <div>
                  <p className="text-white font-medium text-sm">Neon Nights</p>
                  <p className="text-gray-500 text-xs">Synthwave • 2m ago</p>
                </div>
              </div>
            </div>
            <div className="bg-[#151515] border border-[#222] p-4 rounded-2xl group hover:border-brand/20 transition-all cursor-pointer opacity-50">
              <div className="flex items-center gap-4 text-gray-500">
                <p className="text-xs uppercase font-bold tracking-widest text-center w-full">Empty</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
