'use client';

import { TrendingUp, Music, Users, Zap } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer } from 'recharts';

const mockData = [
  { name: '12h', value: 20 },
  { name: '18h', value: 35 },
  { name: '00h', value: 25 },
  { name: '06h', value: 45 },
  { name: '12h', value: 60 },
  { name: '18h', value: 40 },
  { name: '00h', value: 55 },
];

export function StatsPanel() {
  return (
    <div className="space-y-6">
      {/* User Stats */}
      <div className="glass-card rounded-lg p-4">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-10 h-10 bg-gradient-to-br from-pink-500 to-purple-500 rounded-full flex items-center justify-center">
            <Music className="w-5 h-5 text-white" />
          </div>
          <div>
            <div className="text-sm font-semibold text-white">Meloir Mello</div>
            <div className="text-xs text-gray-400">Musician</div>
          </div>
        </div>
        
        <div className="text-xs text-gray-300 leading-relaxed">
          Vibrant yet sensitive musical development modules.
          Ambient instrumental tracks.
          Multisensorial experiences.
        </div>
        
        <div className="flex items-center justify-between mt-4 text-xs text-gray-400">
          <span>42.7k Followers</span>
          <span>1.2k Following</span>
        </div>
      </div>

      {/* Metrics */}
      <div className="glass-card rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Metrics</h3>
          <TrendingUp className="w-4 h-4 text-purple-400" />
        </div>
        
        <div className="h-24 mb-4">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={mockData}>
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={false} />
              <YAxis axisLine={false} tickLine={false} tick={false} />
              <Line
                type="monotone"
                dataKey="value"
                stroke="url(#gradient)"
                strokeWidth={2}
                dot={false}
              />
              <defs>
                <linearGradient id="gradient" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%" stopColor="#ec4899" />
                  <stop offset="100%" stopColor="#8b5cf6" />
                </linearGradient>
              </defs>
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="grid grid-cols-2 gap-4 text-xs">
          <div>
            <div className="text-gray-400">Generations</div>
            <div className="font-semibold text-white">1,847</div>
          </div>
          <div>
            <div className="text-gray-400">Success Rate</div>
            <div className="font-semibold text-white">98.2%</div>
          </div>
        </div>
      </div>

      {/* AI Metrics */}
      <div className="glass-card rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">AI Metrics</h3>
          <Zap className="w-4 h-4 text-blue-400" />
        </div>
        
        <div className="space-y-3 text-xs">
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Processing Speed</span>
            <span className="font-semibold text-white">2.3s avg</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Quality Score</span>
            <span className="font-semibold text-white">9.2/10</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-400">Model Load</span>
            <span className="font-semibold text-white">84%</span>
          </div>
        </div>
      </div>

      {/* Community */}
      <div className="glass-card rounded-lg p-4">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-white">Community</h3>
          <Users className="w-4 h-4 text-green-400" />
        </div>
        
        <div className="space-y-2">
          {[
            { name: 'BeatMaker', status: 'online' },
            { name: 'SynthWave', status: 'generating' },
            { name: 'LoFiLover', status: 'offline' },
          ].map((user, index) => (
            <div key={index} className="flex items-center justify-between text-xs">
              <div className="flex items-center space-x-2">
                <div className={`w-2 h-2 rounded-full ${
                  user.status === 'online' ? 'bg-green-400' :
                  user.status === 'generating' ? 'bg-yellow-400' : 'bg-gray-400'
                }`} />
                <span className="text-gray-300">{user.name}</span>
              </div>
              <span className="text-gray-500">{user.status}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
