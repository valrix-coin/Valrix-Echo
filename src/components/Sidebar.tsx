import React from 'react';
import { Home, Compass, Library, PlusCircle, User, LogIn } from 'lucide-react';
import { motion } from 'motion/react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export default function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'create', label: 'Create', icon: PlusCircle },
    { id: 'library', label: 'Library', icon: Library },
  ];

  return (
    <div className="w-[240px] bg-[#0b0b0b] border-r border-[#222] h-full flex flex-col p-6 sticky top-0">
      <div className="mb-10 flex items-center gap-2">
        <div className="w-8 h-8 bg-brand rounded-lg flex items-center justify-center">
          <div className="w-4 h-4 bg-white rounded-sm rotate-45" />
        </div>
        <h1 className="text-xl font-display font-bold tracking-tight text-white">
          VALRIX <span className="text-brand">ECHO</span>
        </h1>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <button
            key={item.id}
            id={`nav-${item.id}`}
            onClick={() => setActiveTab(item.id)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
              activeTab === item.id 
                ? 'bg-[#1a1a1a] text-white shadow-sm' 
                : 'text-gray-400 hover:text-white hover:bg-[#151515]'
            }`}
          >
            <item.icon className={`w-5 h-5 transition-colors ${activeTab === item.id ? 'text-brand' : 'group-hover:text-gray-200'}`} />
            <span className="font-medium text-sm">{item.label}</span>
          </button>
        ))}
      </nav>

      <div className="mt-auto space-y-4 pt-6 border-t border-[#222]">
        <button id="auth-btn" className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:text-white transition-colors">
          <LogIn className="w-5 h-5" />
          <span className="font-medium text-sm">Sign In</span>
        </button>
        <div className="bg-gradient-to-br from-[#1a1a1a] to-[#0f0f0f] p-4 rounded-2xl border border-[#222]">
          <p className="text-xs text-gray-400 mb-2 font-medium">Credits</p>
          <p className="text-sm font-bold text-white">50 Remaining</p>
          <div className="mt-3 w-full bg-[#333] h-1.5 rounded-full overflow-hidden">
            <div className="bg-brand h-full w-full" />
          </div>
        </div>
      </div>
    </div>
  );
}
