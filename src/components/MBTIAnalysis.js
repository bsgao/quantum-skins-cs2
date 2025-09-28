import React from 'react';
import { Users, Brain, Target, Zap } from 'lucide-react';
import { mbtiTypes, getCompatibilityScore } from '../data/mbti';

const MBTIAnalysis = ({ selectedSkin, userMBTI }) => {
  if (!selectedSkin) return null;

  const skinMBTI = selectedSkin.uniqueFeatures.mbtiType;
  const skinMBTIData = mbtiTypes[skinMBTI];
  const userMBTIData = userMBTI ? mbtiTypes[userMBTI] : null;
  const compatibilityScore = userMBTIData ? getCompatibilityScore(userMBTI, skinMBTI) : null;

  return (
    <div className="space-y-6">
      {/* MBTI Type Display */}
      <div className="p-6 bg-gradient-to-br from-indigo-900/30 to-purple-900/30 rounded-2xl backdrop-blur-sm border border-indigo-500/30">
        <div className="flex items-center gap-3 mb-4">
          <Brain className="w-6 h-6 text-indigo-400" />
          <h4 className="text-xl font-semibold text-indigo-300">Skin Personality Type</h4>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <span className="text-2xl font-bold text-white">{skinMBTI}</span>
              <span className="text-lg text-indigo-300">{skinMBTIData.name}</span>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed mb-4">
              {skinMBTIData.description}
            </p>
            
            <div className="space-y-2">
              <h5 className="text-sm font-semibold text-indigo-300">Playstyle</h5>
              <p className="text-gray-300 text-xs">{skinMBTIData.playstyle}</p>
            </div>
          </div>
          
          <div className="space-y-4">
            <div>
              <h5 className="text-sm font-semibold text-indigo-300 mb-2">Preferred Weapons</h5>
              <div className="flex flex-wrap gap-2">
                {skinMBTIData.preferredWeapons.map((weapon, i) => (
                  <span key={i} className="px-3 py-1 bg-indigo-500/20 text-indigo-300 text-xs rounded-full border border-indigo-500/30">
                    {weapon}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <h5 className="text-sm font-semibold text-indigo-300 mb-2">Skin Style</h5>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Colors:</span>
                  <span className="text-gray-300">{skinMBTIData.skinPreferences.colors.join(", ")}</span>
                </div>
                <div className="flex justify-between text-xs">
                  <span className="text-gray-400">Style:</span>
                  <span className="text-gray-300">{skinMBTIData.skinPreferences.style}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Compatibility Analysis */}
      {userMBTIData && compatibilityScore && (
        <div className="p-6 bg-gradient-to-br from-green-900/30 to-emerald-900/30 rounded-2xl backdrop-blur-sm border border-green-500/30">
          <div className="flex items-center gap-3 mb-4">
            <Users className="w-6 h-6 text-green-400" />
            <h4 className="text-xl font-semibold text-green-300">Compatibility Analysis</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm text-gray-400">Your Type: {userMBTI}</span>
                <span className="text-sm text-gray-400">Skin Type: {skinMBTI}</span>
              </div>
              
              <div className="relative">
                <div className="w-full bg-gray-700/50 rounded-full h-3 mb-2">
                  <div 
                    className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full transition-all duration-1000"
                    style={{ width: `${compatibilityScore}%` }}
                  ></div>
                </div>
                <div className="flex justify-between text-xs text-gray-400">
                  <span>Low</span>
                  <span className="text-green-400 font-semibold">{compatibilityScore}% Match</span>
                  <span>Perfect</span>
                </div>
              </div>
              
              <p className="text-gray-300 text-sm mt-3">
                {compatibilityScore > 70 
                  ? "Excellent compatibility! This skin's personality aligns perfectly with your playstyle."
                  : compatibilityScore > 50
                  ? "Good compatibility. This skin will complement your gaming style well."
                  : "Interesting pairing! This skin offers a different perspective that might enhance your gameplay."
                }
              </p>
            </div>
            
            <div className="space-y-3">
              <div>
                <h5 className="text-sm font-semibold text-green-300 mb-2">Compatible Types</h5>
                <div className="flex flex-wrap gap-2">
                  {skinMBTIData.compatibility.map((type, i) => (
                    <span 
                      key={i} 
                      className={`px-3 py-1 text-xs rounded-full border ${
                        type === userMBTI 
                          ? 'bg-green-500/30 text-green-300 border-green-500/50' 
                          : 'bg-gray-500/20 text-gray-300 border-gray-500/30'
                      }`}
                    >
                      {type}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-3 bg-black/20 rounded-lg">
                <h6 className="text-xs font-semibold text-green-300 mb-1">Synergy Bonus</h6>
                <div className="text-xs text-gray-300">
                  {compatibilityScore > 70 && "+15% Team Coordination"}
                  {compatibilityScore <= 70 && compatibilityScore > 50 && "+8% Adaptive Play"}
                  {compatibilityScore <= 50 && "+5% Creative Solutions"}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MBTI Traits Breakdown */}
      <div className="p-6 bg-gradient-to-br from-purple-900/30 to-pink-900/30 rounded-2xl backdrop-blur-sm border border-purple-500/30">
        <div className="flex items-center gap-3 mb-4">
          <Target className="w-6 h-6 text-purple-400" />
          <h4 className="text-xl font-semibold text-purple-300">Personality Traits Breakdown</h4>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {Object.entries(skinMBTIData.traits).map(([trait, value]) => (
            <div key={trait} className="p-3 bg-black/20 rounded-lg">
              <div className="flex justify-between items-center mb-1">
                <span className="text-xs text-gray-400 capitalize">{trait}</span>
                <span className="text-xs text-purple-300 font-semibold">{value}%</span>
              </div>
              <div className="w-full bg-gray-700/50 rounded-full h-1.5">
                <div 
                  className="bg-gradient-to-r from-purple-400 to-pink-400 h-1.5 rounded-full transition-all duration-1000"
                  style={{ width: `${value}%` }}
                ></div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* User MBTI Selection */}
      {!userMBTI && (
        <div className="p-6 bg-gradient-to-br from-cyan-900/30 to-blue-900/30 rounded-2xl backdrop-blur-sm border border-cyan-500/30">
          <div className="flex items-center gap-3 mb-4">
            <Zap className="w-6 h-6 text-cyan-400" />
            <h4 className="text-xl font-semibold text-cyan-300">Discover Your MBTI Type</h4>
          </div>
          <p className="text-gray-300 text-sm mb-4">
            Take our personality assessment to unlock personalized skin recommendations and compatibility analysis.
          </p>
          <button className="bg-gradient-to-r from-cyan-500 to-blue-500 px-6 py-3 rounded-xl font-semibold text-white hover:shadow-lg hover:shadow-cyan-500/25 transition-all">
            Take MBTI Assessment
          </button>
        </div>
      )}
    </div>
  );
};

export default MBTIAnalysis;
