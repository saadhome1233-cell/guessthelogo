import React from 'react';

export type Difficulty = 'easy' | 'medium' | 'hard';

export type Category = 
  | 'Technology' 
  | 'Fast Food' 
  | 'Automotive' 
  | 'Sports & Fashion' 
  | 'Entertainment' 
  | 'Retail';

export interface LogoEntry {
  id: string;
  name: string;
  alternatives: string[];
  difficulty: Difficulty;
  category: Category;
  hintDescription: string;
  // A function that returns JSX for the SVG elements of this logo
  renderSvg: (props: { className?: string; size?: number; isRevealed?: boolean }) => React.ReactNode;
  // Optional direct URL to the real SVG logo (from worldvectorlogo.com CDN)
  svgUrl?: string;
}

export type GameMode = 'classic' | 'time attack' | 'survival';

export interface PlayerStats {
  gamesPlayed: number;
  totalGuesses: number;
  correctGuesses: number;
  incorrectGuesses: number;
  highestStreak: number;
  hintsUsed: number;
  level: number;
  xp: number;
  highScores: {
    classic: number;
    timeAttack: number;
    survival: number;
  };
  coins: number;
  achievementsUnlocked: string[];
  lastClaimDate: string | null; // For daily rewards
  dailyStreak: number;
  playerName: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpReward: number;
  coinReward: number;
  check: (stats: PlayerStats, currentStreak: number) => boolean;
}

export interface AccessibilitySettings {
  highContrast: boolean;
  dyslexicFont: boolean;
  largeText: boolean;
  screenShake: boolean;
  soundEnabled: boolean;
  musicEnabled: boolean;
}
