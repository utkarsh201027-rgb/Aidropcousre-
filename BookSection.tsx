import React from 'react';
import { CheckCircle2, Zap } from 'lucide-react';

const curriculum = [
  "AI Modeling Techniques & Character Consistency",
  "High-End AI Photoshoots & Prompt Engineering",
  "Viral AI Videos & Reels Creation (Veo/Sora)",
  "Instagram Growth System & Algorithm Hacks",
  "Monetization Blueprint: Brand Deals & Digital Products",
  "Legal & Ethical Guidelines for AI Influencers"
];

export const BookSection: React.FC = () => {
  return (
    <section className="relative py-24 px-4 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        
        {/* Left: Book Image */}
        <div className="relative group flex justify-center items-center py-10 lg:py-0">
          {/* Glow effect behind book */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3/4 h-3/4 bg-neon-blue/20 blur-[80px] rounded-full group-hover:bg-neon-pink/20 transition-colors duration-700" />
          
          {/* 3D Book Container */}
          <div 
            className="relative w-[300px] h-[450px] transition-transform duration-500 ease-out hover:-translate-y-4"
            style={{ 
              transform: 'perspective(1000px) rotateY(-25deg) rotateX(5deg)',
              transformStyle: 'preserve-3d' 
            }}
          >
            {/* Book Spine (Left side thickness) */}
            <div 
              className="absolute left-0 top-0 h-full w-[40px] bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900"
              style={{ 
                transform: 'rotateY(90deg) translateX(-20px)',
                transformOrigin: 'left',
                zIndex: 1
              }}
            />

            {/* Book Cover Image */}
            <div className="relative w-full h-full z-10 rounded-r-md overflow-hidden shadow-[20px_20px_60px_rgba(0,0,0,0.5)] border-l border-white/20">
              <img 
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=800&auto=format&fit=crop" 
                alt="AI Influencer Master Course 2025" 
                className="w-full h-full object-cover"
              />
              
              {/* Cover Overlays for realism */}
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/10 to-transparent opacity-40 mix-blend-overlay" />
              <div className="absolute left-0 top-0 w-[4px] h-full bg-gradient-to-r from-white/40 to-transparent opacity-50" />
              
              {/* Title overlay on cover */}
              <div className="absolute top-12 left-0 w-full text-center px-6">
                 <h3 className="text-3xl font-black text-white uppercase tracking-tighter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-none">
                    AI <br/> INFLUENCER
                 </h3>
                 <p className="text-xs tracking-[0.4em] text-neon-blue mt-2 font-bold bg-black/50 inline-block px-2 py-1 backdrop-blur-sm rounded">MASTER CLASS</p>
              </div>
              <div className="absolute bottom-8 left-0 w-full text-center">
                <p className="text-[10px] tracking-[0.2em] text-gray-300 uppercase opacity-80">2025 Edition</p>
              </div>
            </div>

            {/* Back Cover Mockup (visible due to perspective) */}
            <div 
              className="absolute top-0 left-0 w-full h-full bg-gray-900 rounded-l-md border border-white/10"
              style={{ transform: 'translateZ(-38px)', zIndex: -1 }}
            />
          </div>
        </div>

        {/* Right: Content */}
        <div className="space-y-8 relative z-10">
          <div className="space-y-2">
            <h2 className="text-neon-pink font-bold tracking-wider text-sm uppercase flex items-center gap-2">
              <Zap className="w-4 h-4" />
              Comprehensive Curriculum
            </h2>
            <h3 className="text-4xl md:text-5xl font-bold text-white leading-tight">
              What’s Inside <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-blue to-purple-400">
                The Course?
              </span>
            </h3>
            <p className="text-gray-400 text-lg">
              Unlock the secrets to building a 6-figure digital persona. This isn't just a PDF; it's a complete ecosystem for digital dominance.
            </p>
          </div>

          <div className="grid gap-4">
            {curriculum.map((item, index) => (
              <div 
                key={index} 
                className="flex items-start gap-4 p-4 rounded-xl bg-white/5 border border-white/5 hover:bg-white/10 hover:border-neon-blue/30 transition-all duration-300 group"
              >
                <CheckCircle2 className="w-6 h-6 text-neon-blue shrink-0 mt-0.5 group-hover:text-neon-pink transition-colors" />
                <span className="text-gray-200 font-medium text-lg">{item}</span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};