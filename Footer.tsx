import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-white/5 bg-black/40 backdrop-blur-xl py-12">
      <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="text-center md:text-left">
          <h4 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-500">
            AI INFLUENCER
          </h4>
          <p className="text-xs text-neon-blue tracking-[0.3em] uppercase mt-1">Master Course 2025</p>
        </div>
        
        <div className="text-gray-500 text-sm">
          © 2025 AI Influencer Academy. All rights reserved.
        </div>
      </div>
    </footer>
  );
};