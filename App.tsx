import React from 'react';
import { Hero } from './components/Hero';
import { BookSection } from './components/BookSection';
import { Gallery } from './components/Gallery';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-[#05050a] text-white selection:bg-neon-pink selection:text-white overflow-x-hidden">
      {/* Fixed Ambient Light */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 left-0 w-full h-[500px] bg-gradient-to-b from-blue-900/10 to-transparent opacity-50" />
      </div>
      
      <main className="relative z-10">
        <Hero />
        <BookSection />
        <Gallery />
        <CTA />
      </main>
      
      <div className="relative z-10">
        <Footer />
      </div>
    </div>
  );
};

export default App;