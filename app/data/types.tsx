// data/types.ts

// Option data with bilingual text
export interface OptionDetails {
  text: string;
  textAm: string;
  weight: number; // Positive/Negative weight, not "score"
}

// Single scenario structure
export interface ChoiceScenario {
  id: string;
  category: 'food' | 'habitat' | 'people' | 'sports' | 'academic' | 'relationship' | 'career' | 'random'; // Expanded categories
  leftOption: OptionDetails;
  rightOption: OptionDetails;
}

// Defines UI/Hud translation map
export interface LocalizationMap {
  [key: string]: {
    EN: string;
    AM: string;
  };
}

// Final Person Archetypes definition
export interface ArchetypeResult {
  title: string;
  desc: string;
}

// Global state tracking token types
export type GameState = 'START' | 'PLAYING' | 'END';
export type AppLang = 'EN' | 'AM';

// Centralized interface configuration for the Result component
export interface ResultPopupProps {
  yelugntaScore: number;
  lang: AppLang;
  selectedCategory: string;
  setGameState: (state: GameState) => void; // High-priority custom state handler wrapper
}