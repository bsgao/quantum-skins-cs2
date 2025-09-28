import React from 'react';
import { Gamepad2, Brain } from 'lucide-react';

const Header = ({ userMBTI }) => {
  return (
    <header className="border-b border-gray-800/50 backdrop-blur-xl bg-black/30">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-cyan-500 rounded-xl flex items-center justify-center">
              <Gamepad2 className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                QuantumSkins
              </h1>
              <p className="text-xs text-gray-400">Next-Gen CS2 Experience</p>
            </div>
          </div>

          <nav className="flex items-center space-x-6">
            <button className="text-gray-300 hover:text-white transition-colors">Marketplace</button>
            <button className="text-gray-300 hover:text-white transition-colors">Quantum Lab</button>
            <button className="text-gray-300 hover:text-white transition-colors">Pro Analytics</button>
            
            {userMBTI && (
              <div className="flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-pink-500/20 to-rose-500/20 rounded-xl border border-pink-500/30">
                <Brain className="w-4 h-4 text-pink-400" />
                <span className="text-pink-300 text-sm font-semibold">{userMBTI}</span>
              </div>
            )}
            
            <button className="bg-gradient-to-r from-purple-500 to-cyan-500 px-6 py-2 rounded-xl font-semibold hover:shadow-lg hover:shadow-purple-500/25 transition-all">
              Connect Steam
            </button>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
