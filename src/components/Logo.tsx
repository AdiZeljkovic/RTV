import React from 'react';

export function LegacyLogo({ className = "h-16" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 sm:gap-4 select-none ${className}`}>
      {/* Reconstructed Vector Logo (SVG) */}
      <svg 
        viewBox="0 0 100 100" 
        className="h-full w-auto drop-shadow-sm shrink-0" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Base Navy Square */}
        <rect x="15" y="25" width="70" height="70" fill="#08205C" />
        
        {/* 3D Folded Pages (Top Left) */}
        {/* Lowest page - darkest blue */}
        <polygon points="15,25 38,15 45,25" fill="#4B77BA" />
        {/* Middle page - lighter blue */}
        <polygon points="15,25 28,6 36,25" fill="#8AB1E9" />
        {/* Top page - white fold */}
        <polygon points="15,25 18,0 28,25" fill="#FFFFFF" />
        
        {/* Central Monogram (White, styled 'RTV' abstract) */}
        <g fill="#FFFFFF">
          {/* Left vertical stem 'R' */}
          <rect x="24" y="38" width="10" height="42" />
          
          {/* Top loop of 'R' with negative space */}
          <path d="M 34,38 h 16 v 18 h -16 z m 0,6 v 6 h 8 v -6 z" fillRule="evenodd" clipRule="evenodd" />
          
          {/* Slanted leg of 'R' mapping into 'V' shape */}
          <polygon points="34,62 44,62 58,80 48,80" />
          
          {/* 'T' crossbar and right stem */}
          <polygon points="50,38 74,38 74,47 63,47 63,80 53,80 53,47 50,47" />
        </g>

        {/* Sharp corner cutouts to mimic the aggressive legacy geometry */}
        <polygon points="24,38 24,45 18,45" fill="#08205C" />
      </svg>
      
      {/* Typography Lockup */}
      <div className="flex flex-col justify-center border-l-2 border-slate-200 pl-3 sm:pl-4">
        <span className="text-[#08205C] font-black text-sm sm:text-base lg:text-lg leading-[1.1] tracking-tighter uppercase">
          Radio-televizija
        </span>
        <span className="text-[#08205C] font-bold text-xs sm:text-sm lg:text-base leading-[1.1] tracking-tight">
          Federacije Bosne i Hercegovine
        </span>
      </div>
    </div>
  );
}
