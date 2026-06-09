// components/ui/FloatingControls.tsx
'use client';

import { LocalizationMap } from '@/app/data/types';
import React from 'react';

interface FloatingControlsProps {
  executeChoice: (lane: 'LEFT' | 'RIGHT') => void;
  lang: 'EN' | 'AM';
}

const fcpHudMap: LocalizationMap = {
  chooseLeft: { EN: "Choose Left", AM: "በግራ በኩል" },
  chooseRight: { EN: "Choose Right", AM: "በቀኝ በኩል" },
};

export default function FloatingControls({ executeChoice, lang }: FloatingControlsProps) {
  const tLeft = fcpHudMap.chooseLeft[lang];
  const tRight = fcpHudMap.chooseRight[lang];

  return (
    // Only visible on mobile/tablet widths (< lg breakpoint)
    <div className="lg:hidden fixed bottom-6 left-6 right-6 z-[60] grid grid-cols-2 gap-4 pointer-events-auto">
      <button 
        onClick={() => executeChoice('LEFT')}
        className="w-full bg-slate-950 border border-slate-800 text-slate-300 font-black text-[13px] py-4 rounded-full shadow-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 active:bg-slate-800"
      >
        <span>⬅️</span> {tLeft}
      </button>
      <button 
        onClick={() => executeChoice('RIGHT')}
        className="w-full bg-slate-950 border border-slate-800 text-slate-300 font-black text-[13px] py-4 rounded-full shadow-2xl active:scale-[0.98] transition-all flex items-center justify-center gap-2.5 active:bg-slate-800"
      >
        {tRight} <span>➡️</span>
      </button>
    </div>
  );
}