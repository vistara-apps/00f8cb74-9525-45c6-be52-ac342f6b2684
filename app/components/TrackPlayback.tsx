'use client';

import { useState, useRef, useEffect } from 'react';
import { Play, Pause, Download, Share2, Heart } from 'lucide-react';
import { GeneratedTrack } from '../types';

interface TrackPlaybackProps {
  track: GeneratedTrack;
}

export function TrackPlayback({ track }: TrackPlaybackProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const audioRef = useRef<HTMLAudioElement>(null);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const updateTime = () => setCurrentTime(audio.currentTime);
    const updateDuration = () => setDuration(audio.duration);

    audio.addEventListener('timeupdate', updateTime);
    audio.addEventListener('loadedmetadata', updateDuration);
    audio.addEventListener('ended', () => setIsPlaying(false));

    return () => {
      audio.removeEventListener('timeupdate', updateTime);
      audio.removeEventListener('loadedmetadata', updateDuration);
      audio.removeEventListener('ended', () => setIsPlaying(false));
    };
  }, [track.audioFileUrl]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      audio.pause();
    } else {
      audio.play();
    }
    setIsPlaying(!isPlaying);
  };

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    const audio = audioRef.current;
    if (!audio || !duration) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    const newTime = percent * duration;
    audio.currentTime = newTime;
    setCurrentTime(newTime);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  // Generate mock waveform data
  const waveformBars = Array.from({ length: 80 }, (_, i) => 
    Math.sin(i * 0.1) * 0.5 + 0.5
  );

  return (
    <div className="glass-card rounded-lg p-6">
      {/* Audio Element */}
      {track.audioFileUrl && (
        <audio ref={audioRef} src={track.audioFileUrl} preload="metadata" />
      )}

      {/* Track Info */}
      <div className="flex items-start justify-between mb-6">
        <div>
          <h3 className="text-xl font-semibold text-white mb-1">
            {track.prompt.slice(0, 50)}...
          </h3>
          <div className="flex items-center space-x-4 text-sm text-gray-300">
            <span>{track.genre}</span>
            <span>•</span>
            <span>{track.mood}</span>
            <span>•</span>
            <span>{track.parameters.tempo} BPM</span>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <Heart className="w-4 h-4 text-gray-400" />
          </button>
          <button className="p-2 hover:bg-white/10 rounded-lg transition-colors">
            <Share2 className="w-4 h-4 text-gray-400" />
          </button>
        </div>
      </div>

      {/* Waveform Visualization */}
      <div className="mb-6">
        <div className="flex items-end justify-center space-x-1 h-32 bg-black/20 rounded-lg p-4">
          {waveformBars.map((height, index) => {
            const progress = currentTime / duration;
            const barProgress = index / waveformBars.length;
            const isActive = barProgress <= progress;
            
            return (
              <div
                key={index}
                className={`w-1 rounded-full transition-all duration-200 ${
                  isActive ? 'waveform-bar' : 'bg-white/20'
                }`}
                style={{
                  height: `${Math.max(height * 100, 10)}%`,
                }}
              />
            );
          })}
        </div>
        
        {/* Progress Bar */}
        <div className="mt-4">
          <div
            className="w-full h-2 bg-white/10 rounded-full cursor-pointer"
            onClick={handleSeek}
          >
            <div
              className="h-full bg-gradient-to-r from-pink-500 to-purple-500 rounded-full"
              style={{ width: `${(currentTime / duration) * 100 || 0}%` }}
            />
          </div>
          <div className="flex justify-between text-sm text-gray-400 mt-2">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <button
            onClick={togglePlayback}
            disabled={!track.audioFileUrl}
            className="w-12 h-12 bg-gradient-to-r from-pink-500 to-purple-500 rounded-full flex items-center justify-center hover:opacity-90 transition-opacity disabled:opacity-50"
          >
            {isPlaying ? (
              <Pause className="w-5 h-5 text-white" />
            ) : (
              <Play className="w-5 h-5 text-white ml-0.5" />
            )}
          </button>
          
          <div className="text-sm text-gray-300">
            <div className="font-medium">{track.parameters.energy}% Energy</div>
            <div>{track.parameters.complexity}% Complexity</div>
          </div>
        </div>

        <button
          disabled={!track.audioFileUrl}
          className="flex items-center space-x-2 px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg transition-colors disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          <span className="text-sm">Download</span>
        </button>
      </div>
    </div>
  );
}
