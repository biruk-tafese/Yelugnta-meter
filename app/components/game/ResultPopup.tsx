// app/components/game/ResultPopup.tsx
'use client';

import React, { useEffect, useMemo, useRef } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ArchetypeResult, LocalizationMap } from '@/app/data/types';
import { playResultFanfareSound } from '@/app/utils/audio'; // AUDIO: Imported synthesized victory chime
import { ICONS } from '../icons/CustomIcons'; // Assuming generic icons exist under your icon maps

const popupHudMap: LocalizationMap = {
  analysis: { EN: "Identity Trace Output", AM: "የማንነት መለኪያ ውጤት" },
  intensity: { EN: "Magnitude Index", AM: "የማንነት ማሳያ ቁጥር" },
  category: { EN: "Track Run", AM: "ዙር የነበረው መስመር" },
  copyBtn: { EN: "Share Results Template", AM: "ውጤቱን ኮፒ አድርገህ አጋራ" },
  resetBtn: { EN: "Explore a New Track", AM: "ሌላ መስመር ድጋሚ ሞክር" },
  copyAlert: { EN: "Share text copied successfully!", AM: "የውጤት ማጋሪያ ሊንክ በተሳካ ሁኔታ ተገልብጧል!" },
  archetype1Title: { EN: "🗿 The Unshakable Maverick", AM: "🗿 ፍፁም የሉኝታ ቢስነት መሪ" },
  archetype1Desc: { EN: "You prioritize personal authenticity above social consensus. You're immune to outside validation roasts.", AM: "የሉኝታ መጠንዎ በጣም አነስተኛ ነው። የሰዎችን አስተያየት በፍፁም አይፈሩም፤ ደስ እስካለዎት ድረስ በነጠላ ጫማ ሀብታም ሰርግ ላይ ቢገኙ ግድ የማይሰጥዎት የመንደር ንጉስ ነዎት።" },
  archetype2Title: { EN: "⚖️ The Modern Street-Smart Balancer", AM: "⚖️ የመሀል አራዳ ብልህ ስትራቴጂስት" },
  archetype2Desc: { EN: "Structural balance established. You know when to respect tradition and when to invoke modern social forms.", AM: "ለባህልና ለእውነተኛ ግንኙነት ክብር አለዎት፤ ነገር ግን እንደ አስፈላጊነቱ ዘመናዊ ነገሮችን መተግበር ይችላሉ። የሰዎችን ጨዋታ መቼና የት መጫወት እንዳለብዎት ያውቃሉ።" },
};

interface ResultPopupProps {
  yelugntaScore: number;
  lang: 'EN' | 'AM';
  selectedCategory: string;
  setGameState: (state: 'START' | 'PLAYING' | 'END') => void; // Cleaned callback function signature matching unified architecture
}

export default function ResultPopup({ yelugntaScore, lang, selectedCategory, setGameState }: ResultPopupProps) {
  const explosionContainerRef = useRef<HTMLDivElement>(null);

  const tHud = useMemo(() => ({
    analysis: popupHudMap.analysis[lang],
    intensity: popupHudMap.intensity[lang],
    category: popupHudMap.category[lang],
    copy: popupHudMap.copyBtn[lang],
    reset: popupHudMap.resetBtn[lang],
    alert: popupHudMap.copyAlert[lang],
  }), [lang]);

  const archetype = useMemo((): ArchetypeResult => {
    if (yelugntaScore <= 40) return { title: popupHudMap.archetype1Title[lang], desc: popupHudMap.archetype1Desc[lang] };
    return { title: popupHudMap.archetype2Title[lang], desc: popupHudMap.archetype2Desc[lang] };
  }, [yelugntaScore, lang]);

  useEffect(() => {
    // AUDIO: Trigger victory arpeggio fanfare sound effect instantly on component mount
    playResultFanfareSound();

    if (!explosionContainerRef.current) return;
    const container = explosionContainerRef.current;
    
    for (let i = 0; i < 60; i++) {
      const particle = document.createElement("div");
      particle.className = "confetti-rocket";
      
      const colors = ["#F59E0B", "#FBBF24", "#FDE047", "#84CC16", "#F43F5E"];
      particle.style.background = colors[Math.floor(Math.random() * colors.length)];
      
      particle.style.left = `${50}%`; 
      particle.style.top = `${50}%`;
      const angle = Math.random() * 2 * Math.PI;
      const speed = 100 + Math.random() * 200;
      const velocityX = Math.cos(angle) * speed; 
      const velocityY = Math.sin(angle) * speed;

      container.appendChild(particle);

      const animation = particle.animate([
        { transform: `translate(0, 0) scale(1)`, opacity: 1 },
        { transform: `translate(${velocityX}px, ${velocityY}px) scale(0)`, opacity: 0 }
      ], { duration: 1000 + Math.random() * 800, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', delay: Math.random() * 200 });

      animation.onfinish = () => particle.remove();
    }
  }, []);

  return (
    // COLOR/BACKGROUND: Replaced boring flat dark backdrop with an immersive premium neon amber-tinted radial gradient blur
    <div className="fixed inset-0 bg-slate-950/75 dark:bg-slate-950/70 backdrop-blur-xl z-50 flex items-center justify-center p-5 pointer-events-auto">
      
      <div ref={explosionContainerRef} className="absolute inset-0 pointer-events-none z-10" />

      <motion.div 
        // VISIBILITY/GLOW: Outlined card container using dark:shadow-[0_0_50px_rgba(245,158,11,0.2)] giving a soft ambient dim light aura
        className="w-full max-w-md bg-white dark:bg-slate-900 border-2 border-slate-200 dark:border-slate-800/80 p-6 lg:p-8 rounded-3xl text-center space-y-6 shadow-2xl relative z-20 shadow-[0_15px_40px_rgba(0,0,0,0.3)] dark:shadow-[0_0_50px_rgba(245,158,11,0.15)]"
        initial={{ opacity: 0, scale: 0.85, y: 30 }}
        // ANIMATION: Combines entrance scaling with an infinite cyclical floating up-down breathing effect
        animate={{ 
          opacity: 1, 
          scale: 1, 
          y: [0, -8, 0],
          transition: {
            y: { repeat: Infinity, duration: 4, ease: "easeInOut" },
            default: { duration: 0.4, ease: 'backOut' }
          }
        }}
      >
        {/* Top Floating Absolute Close Back-Anchor Button Cross */}
        <button
          onClick={() => setGameState('START')}
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800/80 transition-all cursor-pointer"
        >
          <span className="text-xl font-bold font-mono">✕</span>
        </button>

        <div className="space-y-4">
          <div className="relative w-24 h-24 mx-auto rounded-full overflow-hidden border-4 border-amber-500 shadow-[0_0_20px_rgba(245,158,11,0.4)] bg-slate-950 shrink-0">
            <Image 
              src="/images/champion_1.jpg" 
              alt="Victory Champion Badge" 
              fill
              sizes="96px"
              priority
              className="object-cover transform hover:scale-110 transition-transform duration-300"
            />
          </div>
          
          <div className="space-y-1">
            <span className="text-[10px] text-amber-500 dark:text-amber-400 font-mono tracking-widest uppercase font-black block">{tHud.analysis}</span>
            {/* VISIBILITY/GLOW: Infused stark bold coloring and premium text reflection drops shadows to guarantee clarity */}
            <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white drop-shadow-[0_2px_12px_rgba(245,158,11,0.2)] px-2 leading-tight">
              {archetype.title}
            </h2>
          </div>
        </div>

        {/* VISIBILITY: Boosted body description to font-bold and text-slate-950 for absolute contrast over light/dark modes */}
        <div className="p-5 bg-slate-50 dark:bg-slate-950/80 rounded-2xl border-2 border-slate-100 dark:border-slate-800/60 text-sm leading-relaxed text-slate-950 dark:text-slate-100 font-bold text-left shadow-inner">
          &quot;{archetype.desc}&quot;
        </div>

        {/* HUD Data Matrix Grid */}
        <div className="grid grid-cols-2 gap-3 text-center py-3.5 border-y-2 border-slate-100 dark:border-slate-800/60 text-[12px] font-mono font-black text-slate-800 dark:text-slate-300">
          <div>{tHud.intensity}: <span className="text-amber-600 dark:text-amber-400 font-black drop-shadow-sm">{Math.round(yelugntaScore)}%</span></div>
          <div>{tHud.category}: <span className="text-slate-950 dark:text-white font-black uppercase tracking-wider">{selectedCategory}</span></div>
        </div>

        {/* Action Button Controls Row */}
        <div className="space-y-3 pt-1">
          {/* Main Action Callout Button (Share) */}
          <button 
            onClick={() => {
              navigator.clipboard.writeText(`የሉኝታ ሜትር ላይ የማንነት ምርመራዬን ጨርሼ "${archetype.title}" ወጥቻለሁ! አንተ ምን ያህል የሉኝታ ተጋላጭ እንደሆንክ እስቲ ድጋሚ ፈትሽ! https://nidole.web.app/`);
              alert(tHud.alert);
            }}
            // GLOW/ICONS: Infused premium amber radial hover shadows along with a sleek inline custom icon node
            className="w-full bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-slate-950 py-3 rounded-2xl font-black text-xs uppercase tracking-wider shadow-lg hover:shadow-[0_0_20px_rgba(245,158,11,0.4)] active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            {/* Added a custom copy/share icon slot container */}
            <span className="text-sm">📋</span> 
            {tHud.copy}
          </button>

          {/* Secondary Action Control (Reset) */}
          <button 
            onClick={() => setGameState('START')}
            className="w-full bg-slate-100 dark:bg-slate-800/40 border-2 border-slate-200 dark:border-slate-800 hover:bg-slate-200 dark:hover:bg-slate-800/80 text-slate-700 dark:text-slate-300 hover:text-slate-950 dark:hover:text-white py-3 rounded-2xl text-[12px] font-black tracking-wide active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
          >
            <span className="text-sm">🔄</span>
            {tHud.reset}
          </button>
        </div>
      </motion.div>
    </div>
  );
}