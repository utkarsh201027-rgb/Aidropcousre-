import React from 'react';
import { Instagram, Lock } from 'lucide-react';

export const CTA: React.FC = () => {
  return (
    <section className="py-24 px-4 pb-32">
      <div className="max-w-4xl mx-auto">
        <div className="relative rounded-3xl p-[1px] bg-gradient-to-r from-neon-blue via-purple-500 to-neon-pink">
          <div className="bg-[#0a0a12] rounded-[23px] p-8 md:p-16 text-center overflow-hidden relative">
            
            {/* Background Glows inside card */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-32 bg-neon-blue/10 blur-[50px]" />
            
            <div className="relative z-10 flex flex-col items-center space-y-8">
              <h2 className="text-4xl md:text-6xl font-black text-white leading-none">
                START YOUR <br/>
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-blue to-neon-pink">
                  AI JOURNEY TODAY
                </span>
              </h2>

              <p className="text-gray-300 text-lg max-w-xl">
                Join the elite community of digital creators. Access the full course, prompts, and community support immediately.
              </p>

              <div className="w-full max-w-md space-y-6">
                <button 
                  onClick={() => window.open('https://www.instagram.com/aidropcousre?utm_source=gr&igsh=Z3hrb304dGF6eXB2', '_blank')}
                  className="group relative w-full flex items-center justify-center gap-3 bg-gradient-to-r from-fuchsia-600 to-purple-600 hover:from-fuchsia-500 hover:to-purple-500 text-white font-bold py-5 px-8 rounded-full transition-all duration-300 shadow-[0_0_30px_rgba(192,38,211,0.4)] hover:shadow-[0_0_50px_rgba(192,38,211,0.6)] hover:-translate-y-1"
                >
                  <Instagram className="w-6 h-6" />
                  <span className="text-xl tracking-wide">DM ON INSTAGRAM TO ENROLL</span>
                </button>

                <p className="text-neon-blue text-sm font-bold tracking-wider uppercase animate-pulse">
                  ⚠️ Only followers can buy this course
                </p>

                <div className="flex flex-col items-center gap-2 text-sm text-gray-500 bg-black/40 p-4 rounded-xl border border-white/5">
                  <div className="flex items-center gap-2 text-red-400">
                    <Lock className="w-3 h-3" />
                    <span className="font-semibold uppercase text-xs tracking-wider">Payment Notice</span>
                  </div>
                  <p>Online payment is not available in your country.</p>
                  <p className="text-white font-medium">Purchase through Instagram DM only.</p>
                </div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </section>
  );
};