'use client';

import { AppShell } from './components/AppShell';
import { MusicGeneratorForm } from './components/MusicGeneratorForm';
import { TrackPlayback } from './components/TrackPlayback';
import { StatsPanel } from './components/StatsPanel';
import { useMusicGeneration } from './hooks/useMusicGeneration';
import { ConnectWallet } from '@coinbase/onchainkit/wallet';

export default function Home() {
  const { generateMusic, isGenerating, currentTrack, error } = useMusicGeneration();

  return (
    <AppShell>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Wallet Connection */}
            <div className="flex justify-end">
              <ConnectWallet />
            </div>

            {/* Music Generator */}
            <MusicGeneratorForm 
              onGenerate={generateMusic} 
              isGenerating={isGenerating} 
            />

            {/* Error Display */}
            {error && (
              <div className="glass-card rounded-lg p-4 border border-red-500/20">
                <div className="text-red-400 text-sm">
                  Error: {error}
                </div>
              </div>
            )}

            {/* Track Playback */}
            {currentTrack && (
              <TrackPlayback track={currentTrack} />
            )}

            {/* Generation Status */}
            {isGenerating && (
              <div className="glass-card rounded-lg p-6 text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <div className="w-4 h-4 bg-purple-500 rounded-full animate-pulse" />
                  <span className="text-lg font-semibold">AI is composing your track...</span>
                </div>
                <p className="text-gray-300 text-sm">
                  This usually takes 5-10 seconds
                </p>
              </div>
            )}
          </div>

          {/* Stats Panel */}
          <div className="lg:col-span-1">
            <StatsPanel />
          </div>
        </div>
      </div>
    </AppShell>
  );
}
