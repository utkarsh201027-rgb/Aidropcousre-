import React from 'react';
import { Sparkles, ArrowDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20">
      {/* Background Ambience */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full max-w-7xl pointer-events-none">
        <div className="absolute top-[10%] left-[20%] w-96 h-96 bg-neon-blue/20 rounded-full blur-[120px]" />
        <div className="absolute bottom-[20%] right-[20%] w-96 h-96 bg-neon-pink/20 rounded-full blur-[120px]" />
      </div>

      <div className="z-10 text-center px-4 max-w-5xl mx-auto flex flex-col items-center gap-8">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 backdrop-blur-md mb-4 animate-fade-in-up">
          <Sparkles className="w-4 h-4 text-neon-blue" />
          <span className="text-sm font-medium tracking-wide text-gray-300">THE FUTURE OF INFLUENCE IS HERE</span>
        </div>

        <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight leading-tight glow-text">
          <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-blue via-white to-neon-pink">
            AI INFLUENCER
          </span>
          <br />
          <span className="text-white">MASTER COURSE 2025</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-300 font-light max-w-2xl leading-relaxed">
          Become a Digital Model Using AI — <span className="text-white font-medium">No Camera Needed.</span>
        </p>

        {/* Visual Line */}
        <div className="w-24 h-1 bg-gradient-to-r from-neon-blue to-neon-pink rounded-full my-4" />
        
        <div className="mt-12 animate-bounce opacity-50">
          <ArrowDown className="w-8 h-8 text-white" />
        </div>
      </div>
      
      {/* Subtle overlay of the book concept for texture */}
      <div className="absolute bottom-0 w-full h-1/3 bg-gradient-to-t from-[#05050a] to-transparent z-10" />
    </div>
  );
};