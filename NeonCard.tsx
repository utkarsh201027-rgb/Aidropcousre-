import React from 'react';

interface NeonCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'blue' | 'pink' | 'purple';
}

export const NeonCard: React.FC<NeonCardProps> = ({ children, className = '', glowColor = 'blue' }) => {
  const glowStyles = {
    blue: 'hover:shadow-[0_0_30px_rgba(0,243,255,0.3)] border-cyan-500/30',
    pink: 'hover:shadow-[0_0_30px_rgba(255,0,255,0.3)] border-fuchsia-500/30',
    purple: 'hover:shadow-[0_0_30px_rgba(188,19,254,0.3)] border-purple-500/30',
  };

  return (
    <div className={`glossy-card rounded-2xl p-6 transition-all duration-500 border ${glowStyles[glowColor]} ${className}`}>
      {children}
    </div>
  );
};