// app/components/game/RunTrack.tsx
'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image'; // FIXED: Added missing Next.js Image component import
import { ICONS } from '../icons/CustomIcons';
import { ChoiceScenario, LocalizationMap } from '@/app/data/types';

const trackHudText: LocalizationMap = {
  realSelf: { EN: "Raw Self", AM: "የራስ እውነታ" },
  flex: { EN: "Social Identity", AM: "የማህበራዊ ማንነት" },
  intensity: { EN: "Identity Magnitude", AM: "የማንነት መጠን" },
  round: { EN: "Scenario", AM: "ዙር" },
  of: { EN: "of", AM: "ከ" },
  controlsSub: { EN: "Use screen controls or arrow keys", AM: "ቀስቶችን በመጠቀም ወይም ስክሪኑን በመንካት ይጫወቱ" },
  laneLeft: { EN: "Option A", AM: "አማራጭ ሀ" },
  laneRight: { EN: "Option B", AM: "አማራጭ ለ" },
};

interface RunTrackProps {
  filteredScenarios: ChoiceScenario[];
  lang: 'EN' | 'AM';
  yelugntaScore: number;
  setYelugntaScore: React.Dispatch<React.SetStateAction<number>>;
  setGameState: React.Dispatch<React.SetStateAction<'START' | 'PLAYING' | 'END'>>;
}

export default function RunTrack({ filteredScenarios, lang, yelugntaScore, setYelugntaScore, setGameState }: RunTrackProps) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [currentScenario, setCurrentScenario] = useState<ChoiceScenario | null>(filteredScenarios[0] || null);
  const [lane, setLane] = useState<'LEFT' | 'RIGHT'>('LEFT');
  const [isAnimating, setIsAnimating] = useState<boolean>(false);

  const t = useMemo(() => ({
    rSelf: trackHudText.realSelf[lang],
    flex: trackHudText.flex[lang],
    intensity: trackHudText.intensity[lang],
    round: trackHudText.round[lang],
    of: trackHudText.of[lang],
    cSub: trackHudText.controlsSub[lang],
    left: trackHudText.laneLeft[lang],
    right: trackHudText.laneRight[lang],
  }), [lang]);

  const executeChoice = useCallback((chosenLane: 'LEFT' | 'RIGHT') => {
    if (isAnimating || !currentScenario) return;

    setLane(chosenLane);
    setIsAnimating(true);

    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (AudioCtx) {
        const audio = new AudioCtx();
        const oscillator = audio.createOscillator();
        const gain = audio.createGain();
        oscillator.connect(gain);
        gain.connect(audio.destination);
        oscillator.frequency.setValueAtTime(chosenLane === 'LEFT' ? 300 : 450, audio.currentTime);
        gain.gain.setValueAtTime(0.04, audio.currentTime);
        oscillator.start(); oscillator.stop(audio.currentTime + 0.08);
      }
    } catch (e) {}

    const currentOption = chosenLane === 'LEFT' ? currentScenario.leftOption : currentScenario.rightOption;
    setYelugntaScore(prev => Math.max(0, Math.min(100, prev + currentOption.weight)));

    // Transition out timer window (EXPLOSION TIMING)
    setTimeout(() => {
      const nextIndex = currentIndex + 1;
      if (nextIndex < filteredScenarios.length) {
        setCurrentScenario(filteredScenarios[nextIndex]);
        setCurrentIndex(nextIndex);
        setIsAnimating(false);
      } else {
        setGameState('END');
        setIsAnimating(false);
      }
    }, 250); 
  }, [currentIndex, filteredScenarios, currentScenario, isAnimating, setYelugntaScore, setGameState]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') executeChoice('LEFT');
      if (e.key === 'ArrowRight') executeChoice('RIGHT');
    };

    const handleMobileFloatingTap = (e: Event) => {
      const customEvent = e as CustomEvent<{ lane: 'LEFT' | 'RIGHT' }>;
      if (customEvent.detail?.lane) {
        executeChoice(customEvent.detail.lane);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('execute-choice', handleMobileFloatingTap);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('execute-choice', handleMobileFloatingTap);
    };
  }, [executeChoice]);

  if (!currentScenario) return <ICONS.Loader className="w-10 h-10 animate-spin text-slate-500" />;

  return (
    <div className="w-full h-full flex flex-col space-y-6 animate-fadeIn lg:p-8">
      
      {/* HUD Bar */}
      <div className="w-full bg-slate-900/60 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-800/80 p-5 rounded-2xl space-y-3 shadow-inner">
        <div className="flex justify-between text-xs font-mono font-black uppercase tracking-wider text-slate-500 dark:text-slate-300">
          <span className="text-emerald-600 dark:text-emerald-400">{t.rSelf}</span>
          <span className="text-rose-600 dark:text-rose-400">{t.flex}</span>
        </div>
        <div className="w-full bg-slate-200 dark:bg-slate-950/80 h-3.5 rounded-full relative overflow-hidden border border-slate-300 dark:border-slate-900 shadow-xl">
          <div 
            className="h-full bg-gradient-to-r from-emerald-500 via-amber-400 to-rose-500 rounded-full transition-all duration-300"
            style={{ width: `${yelugntaScore}%` }}
          />
        </div>
        <div className="text-center text-[11px] font-mono font-medium text-slate-500">
          {t.intensity}: <span className="text-slate-800 dark:text-slate-200 font-black">{Math.round(yelugntaScore)}%</span>
        </div>
      </div>

      {/* Main Track Grid Area */}
      <div className="relative w-full h-[460px] xl:h-[520px] border border-slate-200 dark:border-slate-800 rounded-3xl overflow-hidden shadow-2xl moving-road-bg group bg-white dark:bg-transparent">
        
        {/* Track Splitter */}
        <div className="absolute inset-y-0 left-1/2 w-px border-l border-dashed border-slate-300 dark:border-slate-800/60 group-hover:border-amber-500/30 transition-colors" />

        {/* Dynamic Scenario prompt HUD */}
        <div className="absolute top-4 left-4 right-4 bg-slate-100/90 dark:bg-slate-950/90 backdrop-blur-xl px-4 py-3 rounded-2xl border border-slate-200 dark:border-slate-800 flex items-center gap-2 justify-center shadow-xl z-20">
          <ICONS.Bot className="h-4 w-4 text-amber-500 shrink-0" />
          <div className="text-[11px] font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wide">
            {t.round} {currentIndex + 1} {t.of} {filteredScenarios.length}
          </div>
        </div>

        {/* Lanes Container */}
        <AnimatePresence initial={false} mode="popLayout">
          {currentScenario && (
            <motion.div 
              key={currentScenario.id}
              className="w-full h-full flex relative z-10"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 2.2, filter: "blur(12px)", transition: { duration: 0.25, ease: "easeOut" } }}
            >
              {/* Option A (Left Lane) */}
              <div 
                onClick={() => executeChoice('LEFT')}
                className={`w-1/2 p-3 pb-8 h-full flex flex-col justify-end items-center cursor-pointer transition-colors ${lane === 'LEFT' ? 'bg-emerald-500/5 dark:bg-emerald-950/10' : 'hover:bg-slate-500/5'}`}
              >
                <div className={`rounded-2xl border transition-all w-full max-w-xs shadow-xl overflow-hidden flex flex-col h-72 md:h-80 ${isAnimating && lane === 'LEFT' ? 'scale-95 bg-emerald-600 dark:bg-emerald-700 border-emerald-400' : 'bg-slate-50 dark:bg-slate-950/90 border-slate-200 dark:border-slate-800'}`}>
                  
                  {/* IMAGE CONTAINER ABOVE TEXT */}
                  <div className="relative w-full h-1/2 bg-slate-900 shrink-0 border-b border-slate-200 dark:border-slate-800">
                    <Image 
                      src={currentScenario.category === 'food' ? '/images/luxury_foods_1.jpg' : '/images/Football_1.jpg'} 
                      alt="Option A Cover"
                      fill
                      sizes="(max-width: 768px) 50vw, 320px"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <span className="block text-[9px] text-emerald-600 dark:text-emerald-400 font-mono font-black tracking-widest uppercase">{t.left}</span>
                    <p className="text-xs md:text-sm font-extrabold leading-tight text-slate-800 dark:text-slate-100 line-clamp-3">
                      {lang === 'AM' ? currentScenario.leftOption.textAm : currentScenario.leftOption.text}
                    </p>
                  </div>
                </div>
              </div>

              {/* Option B (Right Lane) */}
              <div 
                onClick={() => executeChoice('RIGHT')}
                className={`w-1/2 p-3 pb-8 h-full flex flex-col justify-end items-center cursor-pointer transition-colors ${lane === 'RIGHT' ? 'bg-rose-500/5 dark:bg-rose-950/10' : 'hover:bg-slate-500/5'}`}
              >
                <div className={`rounded-2xl border transition-all w-full max-w-xs shadow-xl overflow-hidden flex flex-col h-72 md:h-80 ${isAnimating && lane === 'RIGHT' ? 'scale-95 bg-rose-600 dark:bg-rose-700 border-rose-400' : 'bg-slate-50 dark:bg-slate-950/90 border-slate-200 dark:border-slate-800'}`}>
                  
                  {/* IMAGE CONTAINER ABOVE TEXT */}
                  <div className="relative w-full h-1/2 bg-slate-900 shrink-0 border-b border-slate-200 dark:border-slate-800">
                    <Image 
                      src={currentScenario.category === 'people' ? '/images/friends_1.jpg' : '/images/basketBall_1.jpg'} 
                      alt="Option B Cover"
                      fill
                      sizes="(max-width: 768px) 50vw, 320px"
                      className="object-cover"
                    />
                  </div>

                  <div className="p-4 flex-1 flex flex-col justify-between">
                    <span className="block text-[9px] text-rose-600 dark:text-rose-400 font-mono font-black tracking-widest uppercase">{t.right}</span>
                    <p className="text-xs md:text-sm font-extrabold leading-tight text-slate-800 dark:text-slate-100 line-clamp-3">
                      {lang === 'AM' ? currentScenario.rightOption.textAm : currentScenario.rightOption.text}
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <p className="text-center text-[11px] text-slate-400 dark:text-slate-500 font-medium tracking-wide pb-12 lg:pb-0">{t.cSub}</p>
    </div>
  );
}