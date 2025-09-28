import React from 'react';
import { Zap, Volume2 } from 'lucide-react';

const SkinCard = ({ skin, isSelected, onSelect }) => {
  const getRarityStyles = (rarity) => {
    switch (rarity) {
      case 'Legendary':
        return 'bg-yellow-500/20 text-yellow-400';
      case 'Mythical':
        return 'bg-purple-500/20 text-purple-400';
      case 'Ancient':
        return 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  return (
    <div
      onClick={() => onSelect(skin)}
      className={`group relative p-6 rounded-3xl bg-gradient-to-br from-gray-900/80 to-gray-800/50 backdrop-blur-sm border transition-all duration-300 cursor-pointer ${
        isSelected 
          ? 'border-purple-500/60 shadow-2xl shadow-purple-500/20 scale-105' 
          : 'border-gray-700/50 hover:border-gray-600/50 hover:scale-102'
      }`}
    >
      {/* Skin preview */}
      <div className="relative h-48 mb-6 rounded-2xl overflow-hidden bg-gradient-to-br from-purple-900/30 to-cyan-900/30">
        <div className="absolute inset-0 flex items-center justify-center text-6xl">🔫</div>
        
        {/* Animated features badges */}
        <div className="absolute top-3 left-3 flex gap-2">
          {skin.uniqueFeatures.animated && (
            <span className="px-2 py-1 bg-purple-500/80 text-white text-xs rounded-full flex items-center gap-1">
              <Zap className="w-3 h-3" /> Animated
            </span>
          )}
          {skin.uniqueFeatures.soundReactive && (
            <span className="px-2 py-1 bg-cyan-500/80 text-white text-xs rounded-full flex items-center gap-1">
              <Volume2 className="w-3 h-3" /> Audio
            </span>
          )}
        </div>
        
        {/* Price badge */}
        <div className="absolute top-3 right-3 px-3 py-1 bg-black/80 backdrop-blur-sm text-white text-sm rounded-full font-semibold">
          ${skin.price.toLocaleString()}
        </div>

        {/* Glow overlay */}
        <div className={`absolute inset-0 bg-gradient-radial from-transparent to-purple-500/20 ${isSelected ? 'opacity-100' : 'opacity-0 group-hover:opacity-60'} transition-opacity`}></div>
      </div>

      {/* Skin info */}
      <div>
        <h4 className="text-xl font-bold mb-2 group-hover:text-purple-400 transition-colors">
          {skin.name}
        </h4>
        
        <div className="flex items-center justify-between mb-4">
          <span className={`px-3 py-1 rounded-full text-sm font-semibold ${getRarityStyles(skin.rarity)}`}>
            {skin.rarity}
          </span>
          <span className="text-gray-400 text-sm">{skin.condition}</span>
        </div>

        {/* Personality preview */}
        <div className="grid grid-cols-2 gap-2 mb-4">
          {Object.entries(skin.uniqueFeatures.personality).slice(0, 4).map(([trait, value]) => (
            <div key={trait} className="flex justify-between items-center p-2 bg-black/30 rounded text-xs">
              <span className="text-gray-400 capitalize">{trait}</span>
              <span className="text-cyan-400">{value}%</span>
            </div>
          ))}
        </div>

        {/* Action button */}
        <button className={`w-full py-3 rounded-xl font-semibold transition-all ${
          isSelected
            ? 'bg-gradient-to-r from-purple-500 to-cyan-500 text-white shadow-lg shadow-purple-500/25'
            : 'bg-gray-700/50 text-gray-300 hover:bg-gray-600/50'
        }`}>
          {isSelected ? 'Analyzing...' : 'Analyze Skin'}
        </button>
      </div>
      
      {/* Selection glow */}
      {isSelected && (
        <div className="absolute inset-0 rounded-3xl bg-gradient-to-r from-purple-500/20 to-cyan-500/20 animate-pulse -z-10"></div>
      )}
    </div>
  );
};

export default SkinCard;
