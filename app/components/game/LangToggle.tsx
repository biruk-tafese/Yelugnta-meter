// components/game/LangToggle.tsx
'use client';

import React from 'react';
import { ICONS } from '../icons/CustomIcons';

type Lang = 'EN' | 'AM';

interface LangToggleProps {
  lang: Lang;
  setLang: React.Dispatch<React.SetStateAction<Lang>>;
}

export default function LangToggle({ lang, setLang }: LangToggleProps) {
  return (
    <button
      onClick={() => setLang(prev => (prev === 'AM' ? 'EN' : 'AM'))}
      className="flex items-center gap-1.5 text-xs font-mono font-black bg-slate-900/60 dark:bg-slate-950/40 border border-slate-800/60 text-slate-300 px-4 py-2.5 rounded-full hover:border-amber-500/60 hover:text-amber-400 transition-all active:scale-95"
    >
      <ICONS.Globe className="h-3.5 w-3.5 text-amber-500" />
      {lang === 'AM' ? 'English' : 'አማርኛ'}
    </button>
  );
}