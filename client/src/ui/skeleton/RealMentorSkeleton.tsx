import React from 'react';

const RealMentorSkeleton: React.FC = () => {
  return (
    <div className="min-h-screen w-full animate-pulse select-none flex flex-col justify-between bg-[#f6f7fb] transition-colors duration-200 dark:bg-[#0b1020]">
      
      {/* 1. HEADER / NAVBAR */}
      <header className="w-full h-[72px] px-6 md:px-12 flex items-center justify-between border-b border-slate-200/60 bg-white/80 dark:border-white/10 dark:bg-slate-950/80">
        {/* Logo Area */}
        <div className="flex items-center gap-3">
          <div className="h-7 w-32 bg-stone-300 dark:bg-zinc-700 rounded-md" />
          <div className="h-8 w-6 rounded-sm bg-violet-400/30 dark:bg-violet-500/30" />
        </div>
        
        {/* Right Nav Actions */}
        <div className="flex items-center gap-4">
          <div className="h-9 w-24 bg-stone-200 dark:bg-zinc-800 rounded-md hidden sm:block" />
          <div className="h-9 w-36 bg-stone-200 dark:bg-zinc-800 rounded-full" />
        </div>
      </header>

      {/* 2. HERO CONTENT SECTION */}
      <main className="flex-1 relative w-full max-w-[1440px] mx-auto flex flex-col justify-center items-center px-4 text-center z-10">
        
        {/* Top Badge Placeholder */}
        <div className="h-6 w-72 bg-stone-300/50 dark:bg-zinc-700/40 rounded-full mb-6" />

        {/* Main Heading Placeholder */}
        <div className="h-14 w-3/4 max-w-xl bg-stone-300 dark:bg-zinc-700 rounded-xl mb-4" />
        
        {/* Subtext Description Placeholders */}
        <div className="w-11/12 max-w-2xl space-y-3 mb-10 flex flex-col items-center">
          <div className="h-4 w-full bg-stone-300/70 dark:bg-zinc-700/60 rounded-md" />
          <div className="h-4 w-5/6 bg-stone-300/70 dark:bg-zinc-700/60 rounded-md" />
        </div>

        {/* CTA Buttons Placeholders */}
        <div className="flex items-center gap-4 mb-12">
          {/* Primary Button */}
          <div className="h-12 w-36 rounded-lg bg-violet-400/30 dark:bg-violet-500/20" />
          {/* Secondary Button */}
          <div className="h-12 w-36 bg-stone-300/40 dark:bg-zinc-800/50 border border-stone-300/60 dark:border-zinc-700/40 rounded-lg" />
        </div>

        {/* Image Slider Dots Carousel Indicator */}
        <div className="flex gap-2 mb-6">
          {[...Array(6)].map((_, i) => (
            <div 
              key={i} 
              className={`h-2 w-2 rounded-full ${i === 2 ? 'bg-stone-400 dark:bg-zinc-500' : 'bg-stone-300/60 dark:bg-zinc-700/40'}`} 
            />
          ))}
        </div>

      </main>

      {/* 3. BASE BACKGROUND MASK */}
      <div className="w-full h-1/3 bg-stone-200/20 dark:bg-black/10 absolute bottom-0 left-0 z-0 pointer-events-none" />
      
    </div>
  );
};

export default RealMentorSkeleton;
