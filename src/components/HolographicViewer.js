import React from 'react';
import { Play, Pause } from 'lucide-react';

const HolographicViewer = ({ skin, viewMode, setViewMode, isPlaying, setIsPlaying }) => {
  if (!skin) return null;

  return (
    <div className="relative h-96 bg-gradient-to-br from-gray-900 via-purple-900 to-black rounded-xl overflow-hidden">
      {/* Holographic projection effect */}
      <div className="absolute inset-0 bg-gradient-to-t from-transparent via-blue-500/10 to-transparent animate-pulse"></div>
      
      {/* Particle system */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className="absolute w-1 h-1 bg-cyan-400 rounded-full animate-float"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 3}s`,
              animationDuration: `${3 + Math.random() * 2}s`
            }}
          ></div>
        ))}
      </div>

      {/* 3D Skin Preview */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="relative">
          <div className="w-64 h-64 bg-gradient-to-br from-purple-500/20 to-cyan-500/20 rounded-full backdrop-blur-sm border border-white/20 flex items-center justify-center">
            <div className="text-6xl animate-spin-slow">🔫</div>
          </div>
          
          {/* Glow effect */}
          <div className="absolute inset-0 bg-gradient-radial from-cyan-500/30 to-transparent rounded-full animate-pulse"></div>
          
          {/* Info overlay */}
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 bg-black/80 backdrop-blur-sm rounded-lg px-4 py-2 border border-cyan-500/50">
            <div className="text-cyan-400 text-sm font-medium">{skin.name}</div>
            <div className="text-gray-300 text-xs">Glow Intensity: {skin.uniqueFeatures.glowIntensity}%</div>
          </div>
        </div>
      </div>

      {/* Control panel */}
      <div className="absolute bottom-4 left-4 flex gap-2">
        <button
          onClick={() => setViewMode(viewMode === 'holo' ? 'xray' : 'holo')}
          className="px-3 py-1 bg-cyan-500/20 border border-cyan-500/50 rounded text-cyan-400 text-xs hover:bg-cyan-500/30 transition-all"
        >
          {viewMode.toUpperCase()}
        </button>
        <button
          onClick={() => setIsPlaying(!isPlaying)}
          className="px-3 py-1 bg-purple-500/20 border border-purple-500/50 rounded text-purple-400 text-xs hover:bg-purple-500/30 transition-all flex items-center gap-1"
        >
          {isPlaying ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
          Audio
        </button>
      </div>
    </div>
  );
};

export default HolographicViewer;
