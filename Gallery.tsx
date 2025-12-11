import React from 'react';
import { NeonCard } from './ui/NeonCard';

const models = [
  {
    image: "https://images.unsplash.com/photo-1605763240004-7e93b172d754?q=80&w=1000&auto=format&fit=crop", // High contrast neon portrait
    title: "Realistic Portraits",
    desc: "Master skin texture & lighting"
  },
  {
    image: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=1000&auto=format&fit=crop", // Portrait model
    title: "Viral Aesthetics",
    desc: "Create trending looks instantly"
  },
  {
    image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1000&auto=format&fit=crop", // Pink neon vibe
    title: "Brand Deals",
    desc: "Attract real sponsorships"
  }
];

export const Gallery: React.FC = () => {
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-transparent via-purple-900/10 to-transparent">
      <div className="max-w-7xl mx-auto text-center space-y-16">
        
        <div className="space-y-4">
          <h2 className="text-3xl md:text-5xl font-bold text-white">
            Create Results Like These
          </h2>
          <p className="text-gray-400">No photographers. No studios. Just you and AI.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {models.map((model, idx) => (
            <NeonCard key={idx} glowColor={idx === 1 ? 'pink' : 'blue'} className="group overflow-hidden p-0 relative h-[400px]">
              <img 
                src={model.image} 
                alt={model.title} 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent flex flex-col justify-end p-6 translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                <h3 className="text-2xl font-bold text-white mb-1">{model.title}</h3>
                <p className="text-neon-blue text-sm font-medium">{model.desc}</p>
              </div>
            </NeonCard>
          ))}
        </div>

      </div>
    </section>
  );
};