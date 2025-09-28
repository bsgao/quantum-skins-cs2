import React, { useState, useEffect } from 'react';
import { Sparkles, Brain } from 'lucide-react';
import { uniqueSkins } from './data/skins';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import AnimatedBackground from './components/AnimatedBackground';
import HolographicViewer from './components/HolographicViewer';
import SkinPersonalityRadar from './components/SkinPersonalityRadar';
import SkinCard from './components/SkinCard';
import MBTIAnalysis from './components/MBTIAnalysis';
import MBTIAssessment from './components/MBTIAssessment';

function App() {
  const [selectedSkin, setSelectedSkin] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [skinPersonality, setSkinPersonality] = useState(null);
  const [viewMode, setViewMode] = useState('holo');
  const [userMBTI, setUserMBTI] = useState(localStorage.getItem('userMBTI'));
  const [showAssessment, setShowAssessment] = useState(false);

  useEffect(() => {
    // Simulate loading skin personality
    if (selectedSkin) {
      setTimeout(() => {
        setSkinPersonality(selectedSkin.uniqueFeatures.personality);
      }, 1000);
    }
  }, [selectedSkin]);

  const handleMBTIComplete = (mbtiType) => {
    setUserMBTI(mbtiType);
    localStorage.setItem('userMBTI', mbtiType);
    setShowAssessment(false);
  };

  return (
    <div className="min-h-screen bg-black text-white overflow-hidden">
      <AnimatedBackground />
      
      <div className="relative z-10">
        <Header userMBTI={userMBTI} />
        <HeroSection />

        {/* Interactive Showcase */}
        <section className="py-12 px-6">
          <div className="container mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
              {/* Holographic Viewer */}
              <div>
                <h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Sparkles className="w-8 h-8 text-purple-400" />
                  Holographic Preview
                </h3>
                <HolographicViewer 
                  skin={selectedSkin} 
                  viewMode={viewMode}
                  setViewMode={setViewMode}
                  isPlaying={isPlaying}
                  setIsPlaying={setIsPlaying}
                />
                
                {selectedSkin && (
                  <div className="mt-6 space-y-4">
                    <div className="flex justify-between items-center p-4 bg-gray-900/50 rounded-xl backdrop-blur-sm border border-gray-700/50">
                      <span className="text-gray-300">Emotional Impact</span>
                      <span className="text-cyan-400 font-semibold">{selectedSkin.uniqueFeatures.emotionalImpact}</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-gray-900/50 rounded-xl backdrop-blur-sm border border-gray-700/50">
                      <span className="text-gray-300">Social Score</span>
                      <span className="text-purple-400 font-semibold">{selectedSkin.uniqueFeatures.socialScore}/100</span>
                    </div>
                    <div className="flex justify-between items-center p-4 bg-gray-900/50 rounded-xl backdrop-blur-sm border border-gray-700/50">
                      <span className="text-gray-300">Rarity Index</span>
                      <span className="text-yellow-400 font-semibold">{selectedSkin.uniqueFeatures.rarityIndex}%</span>
                    </div>
                  </div>
                )}
              </div>

              {/* Skin Personality & Performance */}
              <div>
                <h3 className="text-3xl font-bold mb-6 flex items-center gap-3">
                  <Brain className="w-8 h-8 text-pink-400" />
                  Skin Personality Analysis
                </h3>
                
                {selectedSkin ? (
                  <div className="space-y-6">
                    <div className="p-6 bg-gradient-to-br from-gray-900/80 to-gray-800/50 rounded-2xl backdrop-blur-sm border border-gray-700/50">
                      <h4 className="text-xl font-semibold mb-4 text-center">Personality Profile</h4>
                      <SkinPersonalityRadar personality={skinPersonality} />
                      
                      <div className="mt-6 grid grid-cols-2 gap-4">
                        {Object.entries(selectedSkin.performance).map(([stat, boost]) => (
                          <div key={stat} className="flex justify-between items-center p-3 bg-black/30 rounded-lg">
                            <span className="text-gray-300 capitalize">{stat}</span>
                            <span className="text-green-400 font-semibold">{boost}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* MBTI Analysis */}
                    <MBTIAnalysis selectedSkin={selectedSkin} userMBTI={userMBTI} />

                    <div className="p-6 bg-gradient-to-br from-purple-900/20 to-cyan-900/20 rounded-2xl backdrop-blur-sm border border-purple-500/30">
                      <h4 className="text-lg font-semibold mb-3 text-purple-300">Legendary Backstory</h4>
                      <p className="text-gray-300 text-sm leading-relaxed mb-4">
                        {selectedSkin.uniqueFeatures.backstory}
                      </p>
                      
                      <h5 className="text-sm font-semibold text-cyan-300 mb-2">Previous Owners</h5>
                      <div className="flex flex-wrap gap-2">
                        {selectedSkin.uniqueFeatures.previousOwners.map((owner, i) => (
                          <span key={i} className="px-3 py-1 bg-cyan-500/20 text-cyan-300 text-xs rounded-full border border-cyan-500/30">
                            {owner}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="p-12 text-center bg-gradient-to-br from-gray-900/50 to-gray-800/30 rounded-2xl backdrop-blur-sm border border-gray-700/50">
                    <Brain className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                    <p className="text-gray-400">Select a skin to reveal its personality and performance characteristics</p>
                    {!userMBTI && (
                      <button
                        onClick={() => setShowAssessment(true)}
                        className="mt-4 bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-3 rounded-xl font-semibold text-white hover:shadow-lg transition-all"
                      >
                        Take MBTI Assessment
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Featured Skins Grid */}
        <section className="py-12 px-6">
          <div className="container mx-auto">
            <h3 className="text-4xl font-bold text-center mb-12 bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Quantum Collection
            </h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {uniqueSkins.map((skin) => (
                <SkinCard
                  key={skin.id}
                  skin={skin}
                  isSelected={selectedSkin?.id === skin.id}
                  onSelect={setSelectedSkin}
                />
              ))}
            </div>
          </div>
        </section>
      </div>

      {/* MBTI Assessment Modal */}
      {showAssessment && (
        <MBTIAssessment
          onComplete={handleMBTIComplete}
          onClose={() => setShowAssessment(false)}
        />
      )}
    </div>
  );
}

export default App;
