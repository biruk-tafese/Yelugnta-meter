// components/ui/ThemeToggle.tsx
'use client';

import React, { useEffect, useState, useTransition } from 'react';
import { useTheme } from 'next-themes';
import { ICONS } from '../icons/CustomIcons';

export default function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [, startTransition] = useTransition();

  // Protect against synchronous cascade updates by scheduling a non-blocking transition batch
  useEffect(() => {
    startTransition(() => {
      setMounted(true);
    });
  }, []);

  // Explicit fallback placeholder layout skeleton to maintain matching structural nodes
  if (!mounted) {
    return (
      <div 
        className="w-9 h-9 rounded-full bg-slate-200/60 dark:bg-slate-900/40 border border-slate-300/40 dark:border-slate-800/40 animate-pulse" 
        aria-hidden="true"
      />
    );
  }

  // Senior check: Use resolvedTheme instead of theme to handle implicit system engines accurately
  const isDark = resolvedTheme === 'dark';

  return (
    <button
      onClick={() => setTheme(isDark ? 'light' : 'dark')}
      className="p-2.5 rounded-full bg-slate-200/60 dark:bg-slate-950/40 border border-slate-300/60 dark:border-slate-800/60 text-slate-700 dark:text-slate-300 hover:border-amber-500/60 hover:text-amber-500 transition-all active:scale-95 shadow-sm"
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
    >
      {isDark ? (
        <ICONS.Sun className="h-4 w-4" />
      ) : (
        <ICONS.Moon className="h-4 w-4" />
      )}
    </button>
  );
}