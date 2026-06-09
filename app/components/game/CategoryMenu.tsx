// app/components/game/CategoryMenu.tsx
'use client';

import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { ChoiceScenario, LocalizationMap } from '../../data/types';
import { SCENARIOS } from '../../data/scenarios';
import { playMenuClickSound } from '../../utils/audio'; // AUDIO: Imported synthesized blip utility

type GameState = 'START' | 'PLAYING' | 'END';

interface CategoryMenuProps {
  setFilteredScenarios: React.Dispatch<React.SetStateAction<ChoiceScenario[]>>;
  setSelectedCategory: React.Dispatch<React.SetStateAction<string>>;
  setGameState: React.Dispatch<React.SetStateAction<GameState>>;
  lang: 'EN' | 'AM';
}

const menuTranslations: LocalizationMap = {
  subtitle: { EN: "Choose Your Life Highway", AM: "የህይወት ጉዞዎን ይምረጡ" },
  desc: { 
    EN: "Navigate real daily choices on the fast streets of Addis. Will you follow your own path or let what people say guide you?", 
    AM: "በዕለታዊ ምርጫዎችዎ ውስጥ እራስዎን የሚፈትሹበት አዝናኝ ጨዋታ። የራስዎን እውነተኛ ህይወት ይኖራሉ ወይስ ሰው ምን ይለኛል በሚል የሉኝታ ስሜት ይሸነፋሉ?" 
  },
  random: { EN: "Mixed Chaos Highway", AM: "አጠቃላይ የህይወት ድብልቅ መንገድ" },
  food: { EN: "Food & Gathering Culture", AM: "ምግብ እና ማህበራዊ መዝናኛዎች" },
  habitat: { EN: "Housing & Modern Dreams", AM: "የመኖሪያ ቤት እና የኑሮ ህልሞች" },
  people: { EN: "Friendship Circles & Ties", AM: "የወዳጅነት እና የሰፈር ክበቦች" },
  startLabel: { EN: "RUN TRACK →", AM: "ጉዞ ጀምር →" }
};

export default function CategoryMenu({ setFilteredScenarios, setSelectedCategory, setGameState, lang = 'EN' }: CategoryMenuProps) {
  
  const currentLang = lang || 'EN'; 

  const t = useMemo(() => ({
    subtitle: (menuTranslations.subtitle[currentLang]) || menuTranslations.subtitle['EN'],
    desc: (menuTranslations.desc[currentLang]) || menuTranslations.desc['EN'],
    start: (menuTranslations.startLabel[currentLang]) || menuTranslations.startLabel['EN']
  }), [currentLang]);

 // Open app/components/game/CategoryMenu.tsx and update categoriesConfig:
const categoriesConfig = useMemo(() => [
  { id: 'random', name: currentLang === 'AM' ? 'አጠቃላይ የህይወት ድብልቅ መንገድ' : 'Mixed Chaos Highway', img: '/images/running_1.jpg' },
  { id: 'food', name: currentLang === 'AM' ? 'ምግብ እና ማህበራዊ መዝናኛዎች' : 'Food & Gathering Culture', img: '/images/luxury_foods_1.jpg' },
  { id: 'habitat', name: currentLang === 'AM' ? 'የመኖሪያ ቤት እና የኑሮ ህልሞች' : 'Housing & Modern Dreams', img: '/images/home_page_1.jpg' },
  { id: 'people', name: currentLang === 'AM' ? 'የወዳጅነት እና የሰፈር ክበቦች' : 'Friendship Circles & Ties', img: '/images/friends_1.jpg' },
  { id: 'academic', name: currentLang === 'AM' ? 'ትምህርት እና የዕውቀት ጉዞ' : 'Academic Horizons', img: '/images/academic_1.jpg' },
  // ADD THESE TWO LINES:
  { id: 'relationship', name: currentLang === 'AM' ? 'ፍቅር እና የትዳር ህይወት' : 'Relationship & Romance', img: '/images/relationship_1.jpg' },
  { id: 'career', name: currentLang === 'AM' ? 'ስራ እና የሙያ ጎዳና' : 'Career & Corporate Climb', img: '/images/career_1.jpg' },
], [currentLang]);

  const handleCategoryInitialization = (categoryId: string) => {
    // AUDIO: Play arcade blip sound instantly on user pointer down
    playMenuClickSound();

    console.log("🎯 BUTTON CLICK SUCCESSFULLY CAPTURED FOR ID:", categoryId);

    if (!SCENARIOS || SCENARIOS.length === 0) {
      console.error("❌ CRITICAL: Scenarios array asset dataset file is empty or missing!");
      return;
    }

    setSelectedCategory(categoryId);
    
    let selectionPool = categoryId === 'random'
      ? [...SCENARIOS].sort(() => 0.5 - Math.random())
      : SCENARIOS.filter(item => item.category?.toLowerCase() === categoryId.toLowerCase());

    if (selectionPool.length === 0) {
      console.warn(`⚠️ Filter criteria fallback triggered for category: ${categoryId}`);
      selectionPool = [...SCENARIOS];
    }

    console.log(`🚀 Route Pool loaded. Loaded tracks total: ${selectionPool.length}`);
    setFilteredScenarios(selectionPool);
    
    console.log(" Shifting game state token mapping flag values -> 'PLAYING'");
    setGameState('PLAYING');
  };

  return (
    <motion.div 
      // VISIBILITY: Added shadow-[0_0_30px_rgba(15,23,42,0.3)] to throw subtle backing dimension ambient light
      className="w-full max-w-xl bg-slate-900/60 dark:bg-slate-950/40 backdrop-blur-2xl border border-slate-200 dark:border-slate-800/80 p-6 rounded-3xl shadow-2xl text-center space-y-6 relative z-20 pointer-events-auto shadow-[0_0_30px_rgba(15,23,42,0.3)]"
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0, transition: { duration: 0.35, ease: 'easeOut' } }}
    >
      {/* Home Page Hero Section Header */}
      <div className="space-y-3 pointer-events-none">
        <div className="relative w-full h-40 rounded-2xl overflow-hidden shadow-lg border border-slate-200 dark:border-slate-800">
          <Image 
            src="/images/home_page_1.jpg" 
            alt="Yelugnta Meter Welcome Cover" 
            fill
            priority
            className="object-cover object-center transform hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
        </div>
        
        {/* VISIBILITY: Swapped text utility to text-slate-900 dark:text-white and applied drop-shadow glow effect */}
        <h2 className="text-xl lg:text-2xl font-black text-slate-900 dark:text-white tracking-tight pt-1 drop-shadow-[0_2px_10px_rgba(255,255,255,0.1)]">
          {t.subtitle}
        </h2>
        {/* VISIBILITY: Enhanced descriptive block text weights to font-semibold for crisp reading */}
        <p className="text-xs text-slate-700 dark:text-slate-300 font-semibold leading-relaxed max-w-sm mx-auto">
          {t.desc}
        </p>
      </div>

      {/* Category Choices Grid */}
      <div className="grid grid-cols-1 gap-3 relative z-30 pointer-events-auto">
        {categoriesConfig.map((category) => (
          <button
            key={category.id}
            type="button" 
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation(); 
              handleCategoryInitialization(category.id);
            }}
            // VISIBILITY: Added custom dark:hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] to introduce dim light amber aura on focus/hover
            className="w-full bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800/80 hover:border-amber-500/60 dark:hover:border-amber-500/60 text-left p-3 rounded-2xl transition-all active:scale-[0.99] flex justify-between items-center group shadow-md dark:shadow-[0_4px_12px_rgba(0,0,0,0.5)] dark:hover:shadow-[0_0_20px_rgba(245,158,11,0.25)] cursor-pointer relative z-40 pointer-events-auto"
          >
            <div className="flex items-center gap-3 pointer-events-none">
              <div className="relative w-14 h-12 rounded-xl overflow-hidden border border-slate-200 dark:border-slate-800 shrink-0">
                <Image 
                  src={category.img} 
                  alt={category.name} 
                  fill
                  sizes="56px"
                  className="object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              {/* VISIBILITY: Boosted core item title headers to font-extrabold with maximum dark/light variance color tones */}
              <span className="text-slate-950 dark:text-slate-50 group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors text-sm font-extrabold tracking-wide drop-shadow-xs">
                {category.name}
              </span>
            </div>
            {/* VISIBILITY: Elevated execution callout weight to font-black and text color contrast points */}
            <span className="font-mono text-[11px] text-slate-900 dark:text-slate-200 group-hover:text-amber-500 dark:group-hover:text-amber-400 group-hover:drop-shadow-[0_0_8px_rgba(245,158,11,0.6)] transition-all tracking-widest font-black pr-2 pointer-events-none">
              {t.start}
            </span>
          </button>
        ))}
      </div>
    </motion.div>
  );
}