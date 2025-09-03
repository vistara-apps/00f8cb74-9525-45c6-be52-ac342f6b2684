'use client';

import { useState } from 'react';
import { Play, Pause, Download, Settings, Sparkles } from 'lucide-react';
import { MusicParameters, MusicGenerationRequest } from '../types';
import { ParameterSlider } from './ParameterSlider';
import { BillingButton } from './BillingButton';

interface MusicGeneratorFormProps {
  onGenerate: (request: MusicGenerationRequest) => void;
  isGenerating?: boolean;
}

export function MusicGeneratorForm({ onGenerate, isGenerating = false }: MusicGeneratorFormProps) {
  const [prompt, setPrompt] = useState('');
  const [genre, setGenre] = useState('Electronic');
  const [mood, setMood] = useState('Upbeat');
  const [parameters, setParameters] = useState<MusicParameters>({
    tempo: 120,
    key: 'C',
    duration: 60,
    instruments: ['Synth'],
    energy: 75,
    complexity: 50,
  });

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    
    const request: MusicGenerationRequest = {
      prompt,
      genre,
      mood,
      parameters,
    };
    
    onGenerate(request);
  };

  const updateParameter = (key: keyof MusicParameters, value: any) => {
    setParameters(prev => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="text-center">
        <h2 className="text-4xl font-bold gradient-text mb-2">Meloir</h2>
        <p className="text-gray-300">AI generation for AI generated lazy script</p>
      </div>

      {/* Music Prompt */}
      <div className="glass-card rounded-lg p-6">
        <label className="block text-sm font-medium text-gray-300 mb-2">
          Describe your music
        </label>
        <textarea
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          placeholder="A chill lo-fi beat for studying with soft piano and ambient sounds..."
          className="w-full h-24 bg-black/20 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-400 focus:border-purple-500 focus:outline-none resize-none"
        />
      </div>

      {/* Genre and Mood Selection */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass-card rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-300 mb-3">Genre</label>
          <div className="grid grid-cols-2 gap-2">
            {['Electronic', 'Lo-fi', 'Cinematic', 'Ambient', 'Jazz', 'Rock'].map((g) => (
              <button
                key={g}
                onClick={() => setGenre(g)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  genre === g
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {g}
              </button>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-lg p-4">
          <label className="block text-sm font-medium text-gray-300 mb-3">Mood</label>
          <div className="grid grid-cols-2 gap-2">
            {['Upbeat', 'Chill', 'Dark', 'Epic', 'Romantic', 'Energetic'].map((m) => (
              <button
                key={m}
                onClick={() => setMood(m)}
                className={`px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                  mood === m
                    ? 'bg-gradient-to-r from-pink-500 to-purple-500 text-white'
                    : 'bg-white/10 text-gray-300 hover:bg-white/20'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Parameters */}
      <div className="glass-card rounded-lg p-6">
        <div className="flex items-center space-x-2 mb-4">
          <Settings className="w-4 h-4 text-gray-300" />
          <h3 className="text-sm font-medium text-gray-300">Parameters</h3>
        </div>
        
        <div className="grid grid-cols-2 gap-6">
          <ParameterSlider
            label="Tempo"
            value={parameters.tempo}
            min={60}
            max={200}
            unit="BPM"
            onChange={(value) => updateParameter('tempo', value)}
          />
          
          <ParameterSlider
            label="Duration"
            value={parameters.duration}
            min={15}
            max={300}
            unit="sec"
            onChange={(value) => updateParameter('duration', value)}
          />
          
          <ParameterSlider
            label="Energy"
            value={parameters.energy}
            min={0}
            max={100}
            unit="%"
            onChange={(value) => updateParameter('energy', value)}
          />
          
          <ParameterSlider
            label="Complexity"
            value={parameters.complexity}
            min={0}
            max={100}
            unit="%"
            onChange={(value) => updateParameter('complexity', value)}
          />
        </div>
      </div>

      {/* Generate Button */}
      <BillingButton
        onClick={handleGenerate}
        disabled={!prompt.trim() || isGenerating}
        loading={isGenerating}
        amount={0.05}
        currency="ETH"
      />
    </div>
  );
}
