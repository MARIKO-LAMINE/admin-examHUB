
import React from 'react';

export const COLORS = {
  blue: '#1E90FF',
  bgBlue: '#E8F4FF',
  gold: '#FFD700',
  grey: '#F0F0F0',
  white: '#FFFFFF',
  darkBlue: '#0056b3'
};

export const MeshBackground: React.FC = () => (
  <div className="fixed inset-0 pointer-events-none -z-10 overflow-hidden">
    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/10 blur-[120px]"></div>
    <div className="absolute bottom-[10%] right-[-5%] w-[35%] h-[35%] rounded-full bg-indigo-500/10 blur-[100px]"></div>
    <div className="absolute top-[20%] right-[10%] w-[25%] h-[25%] rounded-full bg-amber-200/5 blur-[80px]"></div>
  </div>
);

export const BackgroundNodes: React.FC<{ color?: string }> = ({ color = COLORS.blue }) => (
  <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
        <circle cx="1" cy="1" r="1" fill={color} opacity="0.5" />
      </pattern>
      <linearGradient id="lineGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={color} stopOpacity="0" />
        <stop offset="50%" stopColor={color} stopOpacity="0.5" />
        <stop offset="100%" stopColor={color} stopOpacity="0" />
      </linearGradient>
    </defs>
    <rect width="100%" height="100%" fill="url(#grid)" />
    
    {/* Animated-like static nodes */}
    <g opacity="0.4">
      <circle cx="10%" cy="20%" r="4" fill={color} />
      <circle cx="85%" cy="15%" r="3" fill={COLORS.gold} />
      <circle cx="70%" cy="80%" r="5" fill={color} />
      <circle cx="20%" cy="75%" r="3" fill={COLORS.gold} />
      
      <path d="M 10% 20% Q 40% 10% 85% 15%" stroke="url(#lineGrad)" strokeWidth="1" fill="none" />
      <path d="M 85% 15% Q 90% 50% 70% 80%" stroke="url(#lineGrad)" strokeWidth="1" fill="none" />
      <path d="M 70% 80% Q 40% 90% 20% 75%" stroke="url(#lineGrad)" strokeWidth="1" fill="none" />
      <path d="M 20% 75% Q 5% 45% 10% 20%" stroke="url(#lineGrad)" strokeWidth="1" fill="none" />
    </g>
  </svg>
);
