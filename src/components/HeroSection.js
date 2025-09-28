import React from 'react';
import { uniqueFeatures } from '../data/features';

const HeroSection = () => {
  return (
    <section className="py-20 px-6">
      <div className="container mx-auto text-center">
        <div className="mb-8">
          <h2 className="text-6xl font-bold mb-4 bg-gradient-to-r from-purple-400 via-pink-500 to-cyan-400 bg-clip-text text-transparent">
            Redefine Your CS2 Experience
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            The world's first AI-powered skin marketplace with holographic previews, personality matching, and quantum-verified authenticity.
          </p>
        </div>

        {/* Unique Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6 mb-12">
          {uniqueFeatures.map((feature) => {
            const IconComponent = feature.icon;
            return (
              <div
                key={feature.id}
                className="group relative p-6 rounded-2xl bg-gradient-to-br from-gray-900/50 to-gray-800/30 backdrop-blur-sm border border-gray-700/50 hover:border-gray-600/50 transition-all cursor-pointer"
              >
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-r ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-semibold mb-2 text-white group-hover:text-cyan-400 transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-400 leading-relaxed">
                  {feature.description}
                </p>
                
                {/* Hover glow effect */}
                <div className={`absolute inset-0 rounded-2xl bg-gradient-to-r ${feature.color} opacity-0 group-hover:opacity-10 transition-opacity -z-10`}></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
