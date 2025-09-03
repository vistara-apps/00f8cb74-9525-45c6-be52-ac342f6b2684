'use client';

import { useState } from 'react';
import { MusicGenerationRequest, GeneratedTrack } from '../types';

export function useMusicGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<GeneratedTrack | null>(null);
  const [error, setError] = useState<string | null>(null);

  const generateMusic = async (request: MusicGenerationRequest) => {
    setIsGenerating(true);
    setError(null);

    try {
      const response = await fetch('/api/generate-music', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error('Failed to generate music');
      }

      const result = await response.json();
      
      if (result.success) {
        setCurrentTrack(result.track);
        
        // Simulate track completion after a delay
        setTimeout(() => {
          setCurrentTrack(prev => prev ? {
            ...prev,
            status: 'completed',
            audioFileUrl: '/api/mock-audio' // Mock audio URL
          } : null);
          setIsGenerating(false);
        }, 8000); // 8 second simulation
      } else {
        throw new Error(result.error || 'Generation failed');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unknown error');
      setIsGenerating(false);
    }
  };

  return {
    generateMusic,
    isGenerating,
    currentTrack,
    error,
  };
}
