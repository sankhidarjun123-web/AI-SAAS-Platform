import React from 'react';

export const ChatHeader: React.FC = () => {
  return (
    <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-slate-200/70 bg-white/85 px-4 backdrop-blur-xl dark:border-white/10 dark:bg-slate-950/80 sm:px-6">
      <div className="font-semibold tracking-tight text-slate-800 dark:text-white">
        Career Mentor
      </div>
      
      <div className="flex items-center gap-2">
        <button className="rounded-lg px-3 py-1.5 text-sm text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white">
          Clear Chat
        </button>
        <button className="rounded-lg px-3 py-1.5 text-sm text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-white">
          More
        </button>
      </div>
    </header>
  );
};
