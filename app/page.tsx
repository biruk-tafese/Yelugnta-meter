// app/page.tsx
'use client';

import React, { useState } from 'react';
import CategoryMenu from './components/game/CategoryMenu';
import RunTrack from './components/game/RunTrack';
import ResultPopup from './components/game/ResultPopup';
import FloatingControls from './components/ui/FloatingControls';
import ThemeToggle from './components/ui/ThemeToggle';
import { ICONS } from './components/icons/CustomIcons';
import { ChoiceScenario } from './data/types';
import LangToggle from './components/game/LangToggle';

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

  // FIXED: State reset orchestration handler when moving back to the start menu
  const handleResetToMenu = (state: GameState) => {
    if (state === 'START') {
      setYelugntaScore(50); // Restore score balance index
    }
    setGameState(state);
  };

  return (
    <div className="flex-1 min-h-screen flex flex-col items-center justify-between p-4 lg:p-10 font-sans selection:bg-amber-500 transition-colors duration-200">
      
      {/* Persistent System Header */}
      <header className="w-full max-w-7xl flex justify-between items-center py-5 border-b border-slate-200 dark:border-slate-800/60 relative z-50">
        <div className="flex items-center gap-3">
          <ICONS.Search className="h-5 w-5 text-amber-500" />
          <h1 className="text-xl font-black uppercase tracking-widest hidden lg:block">
            {lang === 'AM' ? 'የሉኝታ ሜትር' : 'Yelugnta Meter'}
          </h1>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          <LangToggle lang={lang} setLang={setLang} />
        </div>
      </header>

      {/* Domain Container */}
      {/* FIXED: Added relative z-10 index depth and forced internal layouts to allow cursor hits */}
      <main className="w-full max-w-7xl flex-1 flex flex-col justify-center items-center my-6 rounded-3xl moving-road-bg overflow-hidden pb-24 lg:pb-0 relative z-10 pointer-events-none">
        
        {gameState === 'START' && (
          // FIXED: Wrapped element to block background mouse masks from swallowing click events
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
          // FIXED: Ensured execution component breaks through layout wrappers cleanly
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