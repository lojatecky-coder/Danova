'use client';

import React from 'react';

export function Logo({ className = "" }: { className?: string }) {
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <svg width="32" height="32" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="flex-shrink-0">
        <defs>
          <linearGradient id="logo-gradient" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0EA5E9" />
            <stop offset="50%" stopColor="#8B5CF6" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        {/* Main D shape */}
        <path 
          d="M25 15C25 15 65 15 75 45C85 75 55 85 25 85V15Z" 
          fill="url(#logo-gradient)" 
          className="opacity-90"
        />
        {/* Inner cutout for D */}
        <path 
          d="M40 30V70C40 70 65 70 65 50C65 30 40 30 40 30Z" 
          fill="white" 
        />
        {/* Sparkle */}
        <path 
          d="M75 10L77 22L89 24L77 26L75 38L73 26L61 24L73 22L75 10Z" 
          fill="#FBBF24" 
        />
      </svg>
      <span className="text-2xl font-sans font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-text-primary to-brand-blue">
        DANOVA.AI
      </span>
    </div>
  );
}
