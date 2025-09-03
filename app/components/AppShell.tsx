'use client';

import { ReactNode } from 'react';
import { Music, Sparkles, Settings, Headphones } from 'lucide-react';

interface AppShellProps {
  children: ReactNode;
}

export function AppShell({ children }: AppShellProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-900">
      {/* Header */}
      <header className="glass-card border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-br from-pink-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Music className="w-5 h-5 text-white" />
              </div>
              <h1 className="text-2xl font-bold gradient-text">Meloir</h1>
            </div>
            
            <div className="flex items-center space-x-2">
              <div className="text-sm text-gray-300">
                AI generation for AI lovers
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar Navigation */}
      <div className="flex">
        <aside className="w-64 glass-card border-r border-white/10 min-h-screen p-4">
          <nav className="space-y-2">
            <NavItem icon={<Sparkles className="w-4 h-4" />} label="Create" active />
            <NavItem icon={<Music className="w-4 h-4" />} label="Generate" />
            <NavItem icon={<Headphones className="w-4 h-4" />} label="Tracks" />
            <NavItem icon={<Settings className="w-4 h-4" />} label="Settings" />
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

function NavItem({ icon, label, active = false }: { icon: ReactNode; label: string; active?: boolean }) {
  return (
    <button
      className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
        active
          ? 'bg-gradient-to-r from-pink-500/20 to-purple-500/20 border border-pink-500/30 text-white'
          : 'hover:bg-white/5 text-gray-300 hover:text-white'
      }`}
    >
      {icon}
      <span className="text-sm font-medium">{label}</span>
    </button>
  );
}
