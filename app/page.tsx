// app/page.tsx
'use client';

import React, { useState } from 'react';
import CategoryMenu from './components/game/CategoryMenu';
import RunTrack from './components/game/RunTrack';
import ResultPopup from './components/game/ResultPopup';
import FloatingControls from './components/ui/FloatingControls';
import ThemeToggle from './components/ui/ThemeToggle';
import { ChoiceScenario } from './data/types';
import LangToggle from './components/game/LangToggle';
import Image from 'next/image';

type GameState = 'START' | 'PLAYING' | 'END';
type Lang = 'EN' | 'AM';

export default function Home() {
  const [gameState, setGameState] = useState<GameState>('START');
  const [lang, setLang] = useState<Lang>('AM');
  const [selectedCategory, setSelectedCategory] = useState<string>('random');
  const [filteredScenarios, setFilteredScenarios] = useState<ChoiceScenario[]>([]);
  const [yelugntaScore, setYelugntaScore] = useState<number>(50);

  // Production-safe bridge dispatching execution signals to RunTrack.tsx
  const handleMobileChoice = (lane: 'LEFT' | 'RIGHT') => {
    const customEvent = new CustomEvent('execute-choice', { detail: { lane } });
    window.dispatchEvent(customEvent);
  };

  // State reset orchestration handler when moving back to the start menu
  const handleResetToMenu = (state: GameState) => {
    if (state === 'START') {
      setYelugntaScore(50); // Restore score balance index
    }
    setGameState(state);
  };

  return (
    <div className="flex-1 min-h-screen flex flex-col items-center justify-between p-4 lg:p-10 font-sans selection:bg-amber-500 transition-colors duration-200">
      
      {/* Persistent System Header Navbar */}
      <header className="w-full max-w-7xl flex justify-between items-center py-5 border-b border-slate-200 dark:border-slate-800/60 relative z-50">
        
        {/* BRAND LOGO ANCHOR: Clicking this area completely resets parameters back to home */}
        <button 
          onClick={() => handleResetToMenu('START')}
          className="flex items-center gap-3 text-left hover:opacity-90 active:scale-[0.98] transition-all cursor-pointer group"
        >
          <div className="relative h-9 w-9 rounded-xl overflow-hidden border-2 border-slate-200 dark:border-slate-700 group-hover:border-amber-500/80 shadow-md transition-colors">
            <Image  src="/logo.jpg" alt="Yelugnta Meter Logo"  fill priority className="object-cover"
            /> </div>
          <h1 className="text-lg font-black uppercase tracking-widest hidden sm:block text-slate-900 dark:text-white">
            {lang === 'AM' ? 'የሉኝታ ሜትር' : 'Yelugnta Meter'}
          </h1>
        </button>

        {/* CONTROLS UTILITY ROW */}
        <div className="flex items-center gap-3">
          
          {/* BUY ME A COFFEE (የቡና ስጦታ) LINK */}
          <a 
            href="https://ye-buna.com/biruktafese?ref=ye_buna"
            target="_blank"
            rel="noopener noreferrer"
            title={lang === 'AM' ? 'ቡና ግዛልኝ' : 'Buy me a Coffee'}
            className="flex items-center gap-2 bg-amber-500/10 dark:bg-amber-500/10 border-2 border-amber-500/30 hover:border-amber-500 hover:bg-amber-500 text-amber-600 dark:text-amber-400 hover:text-slate-950 dark:hover:text-slate-950 px-3 py-1.5 rounded-2xl text-xs font-black tracking-wider transition-all duration-200 hover:shadow-[0_0_15px_rgba(245,158,11,0.35)] cursor-pointer"
          >
            {/* Inline Coffee Icon */}
            <span className="text-sm">☕</span>
            <span className="hidden md:inline font-mono">
              {lang === 'AM' ? 'ቡና ስጠኝ' : 'BUY BUNA'}
            </span>
          </a>

          <ThemeToggle />
          <LangToggle lang={lang} setLang={setLang} />
        </div>
      </header>

      {/* Domain Container */}
      <main className="w-full max-w-7xl flex-1 flex flex-col justify-center items-center my-6 rounded-3xl moving-road-bg overflow-hidden pb-24 lg:pb-0 relative z-10 pointer-events-none">
        
        {gameState === 'START' && (
          <div className="w-full flex justify-center items-center p-4 relative z-40 pointer-events-auto">
            <CategoryMenu 
              setFilteredScenarios={setFilteredScenarios} 
              setGameState={setGameState} 
              setSelectedCategory={setSelectedCategory} 
              lang={lang} 
            />
          </div>
        )}

        {gameState === 'PLAYING' && (
          <div className="w-full h-full relative z-40 pointer-events-auto">
            <RunTrack 
              filteredScenarios={filteredScenarios} 
              lang={lang} 
              yelugntaScore={yelugntaScore} 
              setYelugntaScore={setYelugntaScore} 
              setGameState={setGameState} 
            />
          </div>
        )}
      </main>
      
      {/* Popups Domain */}
      {gameState === 'END' && (
        <ResultPopup 
          yelugntaScore={yelugntaScore} 
          lang={lang} 
          selectedCategory={selectedCategory} 
          setGameState={handleResetToMenu}
        />
      )}

      {/* Floating Responsiveness Layer (Mobile Gamepad Controls) */}
      {gameState === 'PLAYING' && (
        <FloatingControls 
          executeChoice={handleMobileChoice} 
          lang={lang} 
        />
      )}

      {/* System Footer Bar */}
      <footer className="w-full max-w-7xl flex justify-between items-center py-4 border-t border-slate-200 dark:border-slate-800/60 text-[10px] font-mono text-slate-400 dark:text-slate-500 relative z-50">
        <div>NiDoole Core Labs © 2026</div>
        <div>Vercel Speed-Run Engine Alpha</div>
      </footer>
    </div>
  );
}