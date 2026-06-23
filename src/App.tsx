/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Play, Trophy, BarChart2, Award, Settings, 
  Sparkles, CheckCircle2, ShieldAlert, RotateCcw, 
  Volume2, VolumeX, Lightbulb, Zap, Heart, 
  HelpCircle, ChevronLeft, ArrowRight, Star,
  Info, Eye, Sparkle, RefreshCw, Gift
} from 'lucide-react';
import { logos, normalizeGuess } from './logos';
import { audio } from './utils/audio';
import { 
  LogoEntry, PlayerStats, GameMode, Achievement, 
  AccessibilitySettings 
} from './types';
import AdMock from './components/AdMock';
import DailyRewardModal from './components/DailyRewardModal';
import { gameplayStart, gameplayStop, happyTime, getDataItem, setDataItem, isCrazyGames, getUser } from './utils/crazygames';

const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'warm_up',
    title: 'Warm Up',
    description: 'Get your very first logo guess correct!',
    icon: '🎯',
    xpReward: 50,
    coinReward: 20,
    check: (stats) => stats.correctGuesses >= 1
  },
  {
    id: 'logo_fanatic',
    title: 'Logo Fanatic',
    description: 'Achieve 10 total correct logo guesses!',
    icon: '💡',
    xpReward: 150,
    coinReward: 50,
    check: (stats) => stats.correctGuesses >= 10
  },
  {
    id: 'logo_expert',
    title: 'Logo Expert',
    description: 'Reach 50 correct logo guesses!',
    icon: '👑',
    xpReward: 500,
    coinReward: 200,
    check: (stats) => stats.correctGuesses >= 50
  },
  {
    id: 'no_hint_hero',
    title: 'No-Hint Master',
    description: 'Reach a streak of 5 without hints in Classic!',
    icon: '🧠',
    xpReward: 300,
    coinReward: 100,
    check: (stats, streak) => streak >= 5 && stats.hintsUsed === 0
  },
  {
    id: 'speed_demon',
    title: 'Speed Guesser',
    description: 'Achieve a high score of 60+ points in Time Attack!',
    icon: '⚡',
    xpReward: 250,
    coinReward: 80,
    check: (stats) => stats.highScores.timeAttack >= 60
  },
  {
    id: 'coin_collector',
    title: 'Coin Collector',
    description: 'Accumulate 100 coins!',
    icon: '💰',
    xpReward: 50,
    coinReward: 30,
    check: (stats) => stats.coins >= 100
  },
  {
    id: 'coin_hoarder',
    title: 'Coin Hoarder',
    description: 'Accumulate 500 coins!',
    icon: '💰',
    xpReward: 100,
    coinReward: 50,
    check: (stats) => stats.coins >= 500
  },
  {
    id: 'coin_baron',
    title: 'Coin Baron',
    description: 'Accumulate 1000 coins!',
    icon: '💎',
    xpReward: 200,
    coinReward: 100,
    check: (stats) => stats.coins >= 1000
  },
  {
    id: 'coin_millionaire',
    title: 'Coin Millionaire',
    description: 'Accumulate 5000 coins!',
    icon: '🏦',
    xpReward: 500,
    coinReward: 200,
    check: (stats) => stats.coins >= 5000
  },
  {
    id: 'coin_king',
    title: 'Coin King',
    description: 'Accumulate 10000 coins!',
    icon: '👑',
    xpReward: 1000,
    coinReward: 500,
    check: (stats) => stats.coins >= 10000
  },
  {
    id: 'rising_star',
    title: 'Rising Star',
    description: 'Reach Player Level 5!',
    icon: '⭐',
    xpReward: 100,
    coinReward: 50,
    check: (stats) => stats.level >= 5
  },
  {
    id: 'logo_legend',
    title: 'Logo Legend',
    description: 'Reach Player Level 10!',
    icon: '🌟',
    xpReward: 300,
    coinReward: 100,
    check: (stats) => stats.level >= 10
  },
  {
    id: 'logo_master',
    title: 'Logo Master',
    description: 'Reach Player Level 25!',
    icon: '🏆',
    xpReward: 600,
    coinReward: 250,
    check: (stats) => stats.level >= 25
  },
  {
    id: 'logo_god',
    title: 'Logo God',
    description: 'Reach Player Level 50!',
    icon: '🔥',
    xpReward: 1500,
    coinReward: 500,
    check: (stats) => stats.level >= 50
  },
  {
    id: 'dedicated_player',
    title: 'Dedicated Player',
    description: 'Play 25 games!',
    icon: '🎮',
    xpReward: 150,
    coinReward: 60,
    check: (stats) => stats.gamesPlayed >= 25
  },
  {
    id: 'veteran_player',
    title: 'Veteran Player',
    description: 'Play 100 games!',
    icon: '💪',
    xpReward: 500,
    coinReward: 200,
    check: (stats) => stats.gamesPlayed >= 100
  },
  {
    id: 'streak_king',
    title: 'Streak King',
    description: 'Reach a highest streak of 10!',
    icon: '🔥',
    xpReward: 200,
    coinReward: 80,
    check: (stats) => stats.highestStreak >= 10
  },
  {
    id: 'streak_legend',
    title: 'Streak Legend',
    description: 'Reach a highest streak of 25!',
    icon: '💥',
    xpReward: 500,
    coinReward: 200,
    check: (stats) => stats.highestStreak >= 25
  },
  {
    id: 'unstoppable',
    title: 'Unstoppable',
    description: 'Reach a highest streak of 50!',
    icon: '🚀',
    xpReward: 1000,
    coinReward: 400,
    check: (stats) => stats.highestStreak >= 50
  },
  {
    id: 'trivia_buff',
    title: 'Trivia Buff',
    description: 'Get 100 correct logo guesses!',
    icon: '📚',
    xpReward: 200,
    coinReward: 80,
    check: (stats) => stats.correctGuesses >= 100
  },
  {
    id: 'trivia_master',
    title: 'Trivia Master',
    description: 'Get 250 correct logo guesses!',
    icon: '🎓',
    xpReward: 400,
    coinReward: 150,
    check: (stats) => stats.correctGuesses >= 250
  },
  {
    id: 'trivia_legend',
    title: 'Trivia Legend',
    description: 'Get 500 correct logo guesses!',
    icon: '🏅',
    xpReward: 700,
    coinReward: 300,
    check: (stats) => stats.correctGuesses >= 500
  },
  {
    id: 'trivia_god',
    title: 'Trivia God',
    description: 'Get 1000 correct logo guesses!',
    icon: '💫',
    xpReward: 1500,
    coinReward: 600,
    check: (stats) => stats.correctGuesses >= 1000
  },
  {
    id: 'classic_champion',
    title: 'Classic Champion',
    description: 'Score 100+ points in Classic mode!',
    icon: '🎖️',
    xpReward: 250,
    coinReward: 100,
    check: (stats) => stats.highScores.classic >= 100
  },
  {
    id: 'classic_legend',
    title: 'Classic Legend',
    description: 'Score 300+ points in Classic mode!',
    icon: '🗿',
    xpReward: 600,
    coinReward: 250,
    check: (stats) => stats.highScores.classic >= 300
  },
  {
    id: 'survival_god',
    title: 'Survival God',
    description: 'Score 50+ points in Survival mode!',
    icon: '❤️',
    xpReward: 300,
    coinReward: 120,
    check: (stats) => stats.highScores.survival >= 50
  },
  {
    id: 'survival_legend',
    title: 'Survival Legend',
    description: 'Score 100+ points in Survival mode!',
    icon: '🛡️',
    xpReward: 700,
    coinReward: 300,
    check: (stats) => stats.highScores.survival >= 100
  },
  {
    id: 'time_attack_pro',
    title: 'Time Attack Pro',
    description: 'Score 120+ points in Time Attack!',
    icon: '⏱️',
    xpReward: 350,
    coinReward: 150,
    check: (stats) => stats.highScores.timeAttack >= 120
  },
  {
    id: 'time_attack_master',
    title: 'Time Attack Master',
    description: 'Score 200+ points in Time Attack!',
    icon: '⌛',
    xpReward: 800,
    coinReward: 350,
    check: (stats) => stats.highScores.timeAttack >= 200
  },
  {
    id: 'sharpshooter',
    title: 'Sharpshooter',
    description: 'Achieve 80%+ accuracy after 50 total guesses!',
    icon: '🎯',
    xpReward: 400,
    coinReward: 150,
    check: (stats) => stats.totalGuesses >= 50 && (stats.correctGuesses / stats.totalGuesses) >= 0.8
  }
];

const DEFAULT_STATS: PlayerStats = {
  gamesPlayed: 0,
  totalGuesses: 0,
  correctGuesses: 0,
  incorrectGuesses: 0,
  highestStreak: 0,
  hintsUsed: 0,
  level: 1,
  xp: 0,
  highScores: {
    classic: 0,
    timeAttack: 0,
    survival: 0
  },
  coins: 100,
  achievementsUnlocked: [],
  lastClaimDate: null,
  dailyStreak: 0,
  playerName: ''
};

const DEFAULT_ACCESSIBILITY: AccessibilitySettings = {
  highContrast: false,
  dyslexicFont: false,
  largeText: false,
  screenShake: true,
  soundEnabled: true,
  musicEnabled: false
};

interface Particle {
  id: number;
  x: number;
  y: number;
  color: string;
  vx: number;
  vy: number;
  size: number;
}

const LOGO_DOMAINS: Record<string, string> = {
  apple: 'apple.com',
  google: 'google.com',
  mcdonalds: 'mcdonalds.com',
  nike: 'nike.com',
  starbucks: 'starbucks.com',
  'starbucks-medium': 'starbucks.com',
  'starbucks-siren': 'starbucks.com',
  'starbucks premium': 'starbucks.com',
  microsoft: 'microsoft.com',
  amazon: 'amazon.com',
  netflix: 'netflix.com',
  tesla: 'tesla.com',
  pepsi: 'pepsi.com',
  spotify: 'spotify.com',
  target: 'target.com',
  youtube: 'youtube.com',
  facebook: 'facebook.com',
  tiktok: 'tiktok.com',
  instagram: 'instagram.com',
  adidas: 'adidas.com',
  mastercard: 'mastercard.com',
  bmw: 'bmw.com',
  mercedes: 'mercedes-benz.com',
  'mercedes star': 'mercedes-benz.com',
  audi: 'audi.com',
  'audi rings': 'audi.com',
  ferrari: 'ferrari.com',
  'ferrari race': 'ferrari.com',
  burgerking: 'burgerking.com',
  puma: 'puma.com',
  'puma fast': 'puma.com',
  pizzahut: 'pizzahut.com',
  'pizza hut express': 'pizzahut.com',
  redbull: 'redbull.com',
  ikea: 'ikea.com',
  paypal: 'paypal.com',
  playstation: 'playstation.com',
  xbox: 'xbox.com',
  android: 'android.com',
  twitter: 'twitter.com',
  'twitter-x': 'x.com',
  copacola: 'cocacola.com',
  'coca-cola': 'cocacola.com',
  starwars: 'starwars.com',
  dominos: 'dominos.com',
  'domino’s crust': 'dominos.com',
  subway: 'subway.com',
  'subway subs': 'subway.com',
  discord: 'discord.com',
  slack: 'slack.com',
  'slack chat': 'slack.com',
  airbnb: 'airbnb.com',
  'airbnb stay': 'airbnb.com',
  rolex: 'rolex.com',
  visa: 'visa.com',
  whatsapp: 'whatsapp.com',
  gucci: 'gucci.com',
  'gucci luxury': 'gucci.com',
  dropbox: 'dropbox.com',
  'dropbox storage': 'dropbox.com',
  snapchat: 'snapchat.com',
  fedex: 'fedex.com',
  lego: 'lego.com',
  twitch: 'twitch.tv',
  michelin: 'michelin.com',
  hp: 'hp.com',
  'hp computers': 'hp.com',
  nvidia: 'nvidia.com',
  'nvidia gpu': 'nvidia.com',
  chrome: 'google.com/chrome',
  kfc: 'kfc.com',
  'kfc colonel': 'kfc.com',
  'wendy’s': 'wendys.com',
  kroger: 'kroger.com',
  costco: 'costco.com',
  sega: 'sega.com',
  'nintendo switch': 'nintendo.com',
  atari: 'atari.com',
  'steam gamers': 'steampowered.com',
  'epic games': 'epicgames.com',
  ubisoft: 'ubisoft.com',
  'reebok classic': 'reebok.com',
  lululemon: 'lululemon.com',
  'under armour gym': 'underarmour.com',
  'jordan jumpman': 'nike.com',
  'converse all star': 'converse.com',
  'vans off the wall': 'vans.com',
  oakley: 'oakley.com',
  patagonia: 'patagonia.com',
  'zara outfit': 'zara.com',
  'h&m trend': 'hm.com',
  supreme: 'supreme.com',
  'louis vuitton paris': 'louisvuitton.com',
  'louis vuitton': 'louisvuitton.com',
  'chanel no 5': 'chanel.com',
  prada: 'prada.com',
  burberry: 'burberry.com',
  hermes: 'hermes.com',
  'taco bell purple': 'tacobell.com',
  'dunkin’ donuts': 'dunkindonuts.com',
  'baskin robbins': 'baskinrobbins.com',
  'dairy queen': 'dairyqueen.com',
  'krispy kreme': 'krispykreme.com',
  'heinz tomato': 'heinz.com',
  'kellogg’s': 'kelloggs.com',
  'lipton tea': 'lipton.com',
  nescafé: 'nescafe.com',
  'zoom meeting': 'zoom.us',
  'skype call': 'skype.com',
  'intel inside': 'intel.com',
  'amd core': 'amd.com',
  'ibm blue': 'ibm.com',
  'intel swirl': 'intel.com',
  'lenovo pc': 'lenovo.com',
  'dell pc': 'dell.com',
  'salesforce cloud': 'salesforce.com',
  'oracle tech': 'oracle.com',
  'uber cab': 'uber.com',
  'lyft rider': 'lyft.com',
  'bmw motors': 'bmw.com',
  'aston martin': 'astonmartin.com',
  'jaguar luxury': 'jaguar.com',
  'toyota oval': 'toyota.com',
  'honda power': 'honda.com',
  'ford motors': 'ford.com',
  'porsche crest': 'porsche.com',
  'volvo safe': 'volvo.com',
  'hyundai drive': 'hyundai.com',
  'chevrolet bowtie': 'chevrolet.com',
  'subaru stars': 'subaru.com',
  'lamborghini bull': 'lamborghini.com',
  'nissan mobiles': 'nissanusa.com',
  'lexus executive': 'lexus.com',
  maserati: 'maserati.com',
  'rolls royce': 'rolls-roycemotorcars.com',
};

function getLogoDomain(id: string, name: string): string {
  const normId = id.toLowerCase();
  if (LOGO_DOMAINS[normId]) return LOGO_DOMAINS[normId];
  
  const normName = name.toLowerCase()
    .replace(/’/g, "'")
    .trim();
  if (LOGO_DOMAINS[normName]) return LOGO_DOMAINS[normName];

  // Try to strip helper words
  const stripped = normName
    .replace(/(inc|motors|stay|cab|rider|pc|express|premium|classic|gym|luxury|inside|swirl|computers|storage|cloud|tech|video|music|dance|call|core|gpu|blue|star|rings|crest|safe|drive|bowtie|stars|bull|race|colonel|sanders|donuts|tea|subs|siren|medium|crust)/g, '')
    .trim();
  if (LOGO_DOMAINS[stripped]) return LOGO_DOMAINS[stripped];

  const slug = stripped.replace(/[^a-z0-9]+/g, '');
  return slug ? `${slug}.com` : 'google.com';
}

const WORLD_VECTOR_LOGO_MAP: Record<string, string> = {
  apple: 'apple-11',
  google: 'google',
  mcdonalds: 'mcdonalds-7',
  nike: 'nike-8',
  starbucks: 'starbucks-coffee',
  'starbucks-medium': 'starbucks-coffee',
  'starbucks-siren': 'starbucks-coffee',
  microsoft: 'microsoft-teams-1',
  amazon: 'amazon-web-services-2',
  netflix: 'netflix-3',
  tesla: 'tesla-motors',
  pepsi: 'pepsi',
  spotify: 'spotify-2',
  target: 'target',
  youtube: 'youtube-6',
  facebook: 'facebook-4',
  tiktok: 'tiktok-icon-2',
  instagram: 'instagram-2016-5',
  adidas: 'adidas',
  mastercard: 'mastercard-6',
  bmw: 'bmw-logo',
  mercedes: 'mercedes-benz-9',
  audi: 'audi-11',
  ferrari: 'ferrari-ges',
  burgerking: 'burger-king-4',
  puma: 'puma-logo',
  pizzahut: 'pizza-hut',
  redbull: 'redbullenergydrink',
  ikea: 'ikea',
  paypal: 'paypal-3',
  playstation: 'playstation-4',
  xbox: 'xbox-one',
  android: 'android-4',
  twitter: 'twitter-6',
  copacola: 'coca-cola-2021',
  cocacola: 'coca-cola-2021',
  starwars: 'star-wars',
  dominos: 'dominos-pizza',
  subway: 'subway-12',
  discord: 'discord',
  'twitter-x': 'x-2',
  slack: 'slack-new-logo',
  airbnb: 'airbnb',
  rolex: 'rolex',
  visa: 'visa-10',
  whatsapp: 'whatsapp-glyph-black',
  gucci: 'gucci',
  dropbox: 'dropbox-2',
  snapchat: 'snapchat-1',
  fedex: 'fedex-express-6',
  lego: 'lego-2',
  twitch: 'twitch-purple',
  michelin: 'michelin-15',
  hp: 'hp-hewlett-packard',
  nvidia: 'nvidia',
  chrome: 'chrome',
  kfc: 'kfc-4',
  wendy: 'wendys-logo-1',
  wendys: 'wendys-logo-1',
  kroger: 'kroger-1',
  costco: 'costco-wholesale',
  sega: 'sega-logo',
  nintendo: 'nintendo-2',
  atari: 'atari-2',
  steam: 'steam',
  epicgames: 'epic-games-2',
  ubisoft: 'ubisoft-logo',
  reebok: 'reebok-5',
  lululemon: 'lululemon-1',
  underarmour: 'under-armour-logo',
  jordan: 'jordan-2',
  converse: 'converse-all-star-1',
  vans: 'vans-5',
  oakley: 'oakley',
  patagonia: 'patagonia',
  zara: 'zara',
  hm: 'h-m',
  supreme: 'supreme-1',
  louisvuitton: 'louis-vuitton-1',
  louisvuittonparis: 'louis-vuitton-1',
  chanel: 'chanel-2',
  prada: 'prada',
  burberry: 'burberry',
  hermes: 'hermes-1',
  tacobell: 'taco-bell',
  dunkin: 'dunkin-donuts-1',
  baskinrobbins: 'baskin-robbins-5',
  dairyqueen: 'dairy-queen-logo',
  krispykreme: 'krispy-kreme-doughnuts-1',
  heinz: 'heinz-1869',
  kellogg: 'kellogg-s-red',
  kelloggs: 'kellogg-s-red',
  lipton: 'lipton-3',
  nescafé: 'nescafe',
  nescaf: 'nescafe',
  nescafe: 'nescafe',
  zoom: 'zoom-communications-logo',
  skype: 'skype-3',
  intel: 'intel',
  amd: 'amd-logo-1',
  ibm: 'ibm',
  lenovo: 'lenovo-2',
  dell: 'dell-technologies-logo',
  salesforce: 'salesforce-2',
  oracle: 'oracle-2',
  uber: 'uber-eats',
  lyft: 'lyft',
  ford: 'ford-8',
  honda: 'honda-11',
  toyota: 'toyota-1',
  hyundai: 'hyundai-motor-company-2',
  subaru: 'subaru-12',
  porsche: 'porsche-1',
  lexus: 'lexus',
  volvo: 'volvo',
  lamborghini: 'lamborghini',
  astonmartin: 'aston-martin-red-bull-racing-logo-1',
  maserati: 'maserati-5',
  'rolls-royce': 'rolls-royce',
  rollsroyce: 'rolls-royce',
  jaguar: 'jaguar-cars',
  chevrolet: 'chevrolet-10',
  nissan: 'nissan-6'
};

const COMMON_DESCRIPTORS = [
  'off the wall', 'all star', 'no 5', 'premium', 'subs', 'fast', 'classic', 'gym', 
  'jumpman', 'outfit', 'trend', 'luxury', 'crust', 'express', 'purple', 'colonel', 
  'donuts', 'tomato', 'tea', 'music', 'dance', 'video', 'meeting', 'call', 
  'inside', 'core', 'gpu', 'blue', 'swirl', 'computers', 'pc', 'chat', 
  'storage', 'cloud', 'tech', 'stay', 'cab', 'rider', 'energy', 'motors', 
  'star', 'rings', 'oval', 'power', 'mobiles', 'drive', 'stars', 'crest', 
  'executive', 'safe', 'race', 'bull', 'bowtie', 'logo'
].sort((a, b) => b.length - a.length);

function getLogoSlugs(name: string, id: string): string[] {
  const slugs: string[] = [];
  
  const cleanId = id.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9]+/g, '');
  const cleanName = name.toLowerCase().replace(/[’']/g, '').replace(/[^a-z0-9 ]+/g, ' ').replace(/\s+/g, ' ').trim();
  const cleanNameNoSpaces = cleanName.replace(/\s+/g, '');

  // 1. Check direct map lookups
  if (WORLD_VECTOR_LOGO_MAP[cleanId]) {
    slugs.push(WORLD_VECTOR_LOGO_MAP[cleanId]);
  }
  if (WORLD_VECTOR_LOGO_MAP[cleanNameNoSpaces] && !slugs.includes(WORLD_VECTOR_LOGO_MAP[cleanNameNoSpaces])) {
    slugs.push(WORLD_VECTOR_LOGO_MAP[cleanNameNoSpaces]);
  }

  // Also strip helper words to check map
  let strippedName = cleanName;
  for (const desc of COMMON_DESCRIPTORS) {
    if (strippedName.endsWith(' ' + desc)) {
      strippedName = strippedName.slice(0, -(desc.length + 1)).trim();
    } else if (strippedName.startsWith(desc + ' ')) {
      strippedName = strippedName.slice(desc.length + 1).trim();
    }
  }
  const strippedKey = strippedName.replace(/\s+/g, '');
  if (WORLD_VECTOR_LOGO_MAP[strippedKey] && !slugs.includes(WORLD_VECTOR_LOGO_MAP[strippedKey])) {
    slugs.push(WORLD_VECTOR_LOGO_MAP[strippedKey]);
  }

  // 2. Base slug with hyphens for spaces (e.g. coca-cola, star-wars)
  const hyphenSlug = cleanName.replace(/\s+/g, '-');
  if (hyphenSlug && !slugs.includes(hyphenSlug)) {
    slugs.push(hyphenSlug);
  }

  // 3. Simple alphanumeric slug (e.g. cocacola, mcdonalds)
  const simpleSlug = cleanName.replace(/[^a-z0-9]+/g, '');
  if (simpleSlug && !slugs.includes(simpleSlug)) {
    slugs.push(simpleSlug);
  }

  // 4. Mapped key as a fallback if one of the words matches a key
  const words = cleanName.split(' ');
  for (const word of words) {
    const cleanWord = word.trim();
    if (cleanWord.length >= 3 && WORLD_VECTOR_LOGO_MAP[cleanWord]) {
      const val = WORLD_VECTOR_LOGO_MAP[cleanWord];
      if (!slugs.includes(val)) {
        slugs.push(val);
      }
    }
  }

  // 5. Some common suffix additions
  if (simpleSlug) {
    const customSuffixes = [`${simpleSlug}-logo`, `${simpleSlug}-1`, `${simpleSlug}-icon`, `${simpleSlug}-2`];
    for (const suffix of customSuffixes) {
      if (!slugs.includes(suffix)) {
        slugs.push(suffix);
      }
    }
  }

  if (hyphenSlug && hyphenSlug !== simpleSlug) {
    const customSuffixes = [`${hyphenSlug}-logo`, `${hyphenSlug}-1`, `${hyphenSlug}-icon`, `${hyphenSlug}-2`];
    for (const suffix of customSuffixes) {
      if (!slugs.includes(suffix)) {
        slugs.push(suffix);
      }
    }
  }

  return slugs.filter(s => s && s.length > 0);
}

const COOL_NAMES = [
  'ShadowStrike', 'NeonViper', 'PixelWizard', 'CyberPhoenix', 'ThunderBolt',
  'StarRunner', 'NightHawk', 'BlazeStorm', 'FrostByte', 'QuantumLeap',
  'SolarFlare', 'DarkKnight', 'VelocityX', 'OmegaForce', 'CrimsonTide',
  'DigitalWolf', 'ArcAngel', 'TurboStar', 'MysticShadow', 'IronClad',
  'ZenMaster', 'StormChaser', 'PhantomX', 'ApexPredator', 'LunarEclipse',
  'GalacticHero', 'RapidFire', 'CosmicWave', 'InfernoKing', 'SilentStorm',
  'PrimeRaven', 'AtomicFusion', 'BlitzKrieg', 'CrystalMyth', 'DragonSlayer',
  'EliteSniper', 'FireHawk', 'GoldFalcon', 'HyperNova', 'IceBreaker',
  'JadeTiger', 'KingCobra', 'LightningRod', 'MagnumOpus', 'NeonGhost',
  'ObsidianWolf', 'PlatinumStar', 'QuantumRift', 'RadiantSun', 'SilverFox'
];

const ADJECTIVES = [
  'Swift', 'Brave', 'Cool', 'Dark', 'Epic', 'Fast', 'Gold', 'Iron',
  'Jade', 'King', 'Lord', 'Neon', 'Pure', 'Rock', 'Star', 'Tall',
  'Ultra', 'Vast', 'Wild', 'Zeal', 'Arctic', 'Blaze', 'Crimson', 'Drift',
  'Envy', 'Frost', 'Grand', 'Hyper', 'Icy', 'Jolly', 'Keen', 'Lunar',
  'Major', 'Noble', 'Omega', 'Prime', 'Quantum', 'Rapid', 'Super', 'Turbo'
];

const NOUNS = [
  'Axe', 'Bay', 'Bear', 'Bolt', 'Claw', 'Crest', 'Crow', 'Dawn',
  'Edge', 'Fang', 'Flux', 'Fury', 'Hawk', 'Hill', 'Horn', 'Hunt',
  'King', 'Knot', 'Lion', 'Lord', 'Mace', 'Myth', 'Nous', 'Peak',
  'Puma', 'Raid', 'Reef', 'Rift', 'Rook', 'Rose', 'Sail', 'Sage',
  'Seal', 'Sith', 'Soup', 'Tail', 'Tank', 'Tide', 'Void', 'Wolf'
];

interface LeaderboardEntry {
  name: string;
  coins: number;
  level: number;
  isPlayer: boolean;
}

function getBotCoins(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash) + name.charCodeAt(i);
    hash |= 0;
  }
  const absHash = Math.abs(hash);
  const tier = absHash % 5;
  if (tier === 0) return 8000 + (absHash % 2001);
  if (tier === 1) return 5000 + (absHash % 3001);
  if (tier === 2) return 2000 + (absHash % 3001);
  if (tier === 3) return 500 + (absHash % 1501);
  return 100 + (absHash % 401);
}

function getBotLevel(name: string): number {
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = ((hash << 5) - hash) + name.charCodeAt(i);
    hash |= 0;
  }
  const absHash = Math.abs(hash);
  const tier = absHash % 5;
  if (tier === 0) return 50 + (absHash % 34);
  if (tier === 1) return 30 + (absHash % 20);
  if (tier === 2) return 15 + (absHash % 15);
  if (tier === 3) return 7 + (absHash % 8);
  return 1 + (absHash % 6);
}

function generateBotName(index: number): string {
  const adj = ADJECTIVES[index % ADJECTIVES.length];
  const noun = NOUNS[Math.floor(index / ADJECTIVES.length) % NOUNS.length];
  const suffix = Math.floor(index / (ADJECTIVES.length * NOUNS.length));
  return `${adj}${noun}${suffix > 0 ? suffix : ''}`;
}

function generateLeaderboard(playerName: string, playerCoins: number, playerLevel: number): LeaderboardEntry[] {
  const entries: LeaderboardEntry[] = [
    { name: playerName, coins: playerCoins, level: playerLevel, isPlayer: true }
  ];
  for (let i = 0; i < 500; i++) {
    const name = generateBotName(i);
    entries.push({ name, coins: getBotCoins(name), level: getBotLevel(name), isPlayer: false });
  }
  return entries;
}

function generateRandomName(): string {
  return COOL_NAMES[Math.floor(Math.random() * COOL_NAMES.length)];
}

export default function App() {
  // Screens: 'menu' | 'modeSelect' | 'gameplay' | 'stats' | 'achievements' | 'accessibility' | 'leaderboard'
  const [screen, setScreen] = useState<'menu' | 'modeSelect' | 'gameplay' | 'stats' | 'achievements' | 'accessibility' | 'leaderboard'>('menu');
  const [mode, setMode] = useState<GameMode | null>(null);
  
  // Game states
  const [stats, setStats] = useState<PlayerStats>(DEFAULT_STATS);
  const [accessibility, setAccessibility] = useState<AccessibilitySettings>(DEFAULT_ACCESSIBILITY);
  
  const [currentLogo, setCurrentLogo] = useState<LogoEntry | null>(null);
  const [unplayedLogos, setUnplayedLogos] = useState<LogoEntry[]>([]);
  const [difficultyFilter, setDifficultyFilter] = useState<'all' | 'easy' | 'medium' | 'hard'>('all');
  
  const [guess, setGuess] = useState('');
  const [streak, setStreak] = useState(0);
  const [sessionScore, setSessionScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [timeLeft, setTimeLeft] = useState(60);
  const [timerActive, setTimerActive] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  // Submodules & Modals
  const [adState, setAdState] = useState<{ isOpen: boolean; rewardType: 'hints' | 'continue'; onComplete: () => void } | null>(null);
  const [dailyOpen, setDailyOpen] = useState(false);
  const [showNameModal, setShowNameModal] = useState(false);
  const [tempName, setTempName] = useState('');
  
  // Visual effects State
  const [feedback, setFeedback] = useState<'correct' | 'incorrect' | null>(null);
  const [shakeActive, setShakeActive] = useState(false);
  const [particles, setParticles] = useState<Particle[]>([]);
  const [logoRevealed, setLogoRevealed] = useState(false);
  const [animateXPEarned, setAnimateXPEarned] = useState<number | null>(null);
  const [leaderboardTab, setLeaderboardTab] = useState<'coins' | 'level'>('coins');
  
  // Hint State
  // We now use multiple choice option elimination for hints


  const [imgLoaded, setImgLoaded] = useState(false);
  const [candidateSlugs, setCandidateSlugs] = useState<string[]>([]);
  const [slugIndex, setSlugIndex] = useState(0);
  const [imgStage, setImgStage] = useState<'worldvectorlogo' | 'svg'>('worldvectorlogo');
  const [hasContinued, setHasContinued] = useState(false);

  // Multiple Choice Options
  const [options, setOptions] = useState<string[]>([]);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [eliminatedOptions, setEliminatedOptions] = useState<string[]>([]);

  const inputRef = useRef<HTMLInputElement>(null);

  // Reset image status, options, and selections when the current logo rotates
  useEffect(() => {
    setImgLoaded(false);
    setSelectedOption(null);
    setEliminatedOptions([]);

    if (currentLogo) {
      const slugs = getLogoSlugs(currentLogo.name, currentLogo.id);
      setCandidateSlugs(slugs);
      setSlugIndex(0);
      setImgStage(slugs.length > 0 ? 'worldvectorlogo' : 'svg');

      const correctName = currentLogo.name;

      // Filter all other unique logos (by name matching, case insensitive, to prevent duplicates)
      const allOtherLogos = logos.filter(l => l.name.toLowerCase() !== correctName.toLowerCase());

      // Attempt to find 3 distractors from the same category first
      const sameCategoryOthers = allOtherLogos.filter(l => l.category === currentLogo.category);

      const dstNames = new Set<string>();
      let distractors: string[] = [];

      // Shuffle same-category candidates
      const shuffledSameCategory = [...sameCategoryOthers].sort(() => Math.random() - 0.5);
      for (const item of shuffledSameCategory) {
        if (distractors.length >= 3) break;
        if (!dstNames.has(item.name.toLowerCase())) {
          distractors.push(item.name);
          dstNames.add(item.name.toLowerCase());
        }
      }

      // If we don't have enough same-category distractors, pick from general others
      if (distractors.length < 3) {
        const shuffledAllOthers = [...allOtherLogos].sort(() => Math.random() - 0.5);
        for (const item of shuffledAllOthers) {
          if (distractors.length >= 3) break;
          if (!dstNames.has(item.name.toLowerCase())) {
            distractors.push(item.name);
            dstNames.add(item.name.toLowerCase());
          }
        }
      }

      // Shuffle correct + distractors so it's fully randomized
      const combined = [correctName, ...distractors].sort(() => Math.random() - 0.5);
      setOptions(combined);
    } else {
      setOptions([]);
    }
  }, [currentLogo?.id]);

  // Load stats & settings
  useEffect(() => {
    let loadedStats: PlayerStats;

    async function loadData() {
      let cloudStats: string | null = null;

      if (isCrazyGames()) {
        try {
          cloudStats = await getDataItem<string>('guess_the_logo_stats');
        } catch {}
      }

      const localStats = localStorage.getItem('guess_the_logo_stats');
      const statsSource = cloudStats || localStats;

      if (statsSource) {
        try {
          loadedStats = { ...DEFAULT_STATS, ...JSON.parse(statsSource) };
          setStats(loadedStats);
        } catch (err) {
          console.error("Error parsing saved stats", err);
          loadedStats = { ...DEFAULT_STATS };
          setStats(loadedStats);
        }
      } else {
        loadedStats = { ...DEFAULT_STATS };
        setStats(loadedStats);
      }

      // Try to get user info from CrazyGames account
      if (isCrazyGames()) {
        try {
          const user = await getUser();
          if (user && user.username && !loadedStats.playerName) {
            loadedStats.playerName = user.username;
            setStats(loadedStats);
            localStorage.setItem('guess_the_logo_stats', JSON.stringify(loadedStats));
          }
        } catch {}
      }

      if (!loadedStats.playerName) {
        setTempName(generateRandomName());
        setShowNameModal(true);
      }

      const savedSettings = localStorage.getItem('guess_the_logo_settings');
      if (savedSettings) {
        try {
          const parsed = JSON.parse(savedSettings);
          setAccessibility({ ...DEFAULT_ACCESSIBILITY, ...parsed });
          audio.setSoundEnabled(parsed.soundEnabled ?? true);
          audio.setMusicEnabled(parsed.musicEnabled ?? false);
        } catch (err) {
          console.error("Error parsing settings", err);
        }
      }
    }

    loadData();
  }, []);

  // Save utility - sync to localStorage and CrazyGames cloud
  const saveStats = (newStats: PlayerStats) => {
    setStats(newStats);
    const data = JSON.stringify(newStats);
    localStorage.setItem('guess_the_logo_stats', data);
    if (isCrazyGames()) {
      setDataItem('guess_the_logo_stats', data).catch(() => {});
    }
  };

  const saveSettings = (newSettings: AccessibilitySettings) => {
    setAccessibility(newSettings);
    localStorage.setItem('guess_the_logo_settings', JSON.stringify(newSettings));
    audio.setSoundEnabled(newSettings.soundEnabled);
    audio.setMusicEnabled(newSettings.musicEnabled);
  };

  const confirmName = () => {
    const name = tempName.trim() || generateRandomName();
    const updated = { ...stats, playerName: name };
    saveStats(updated);
    setShowNameModal(false);
  };

  // Particles dynamic loop
  useEffect(() => {
    if (particles.length === 0) return;
    let frameId: number;

    const tick = () => {
      setParticles((prev) => 
        prev
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.35 // Gravity
          }))
          .filter((p) => p.y < 120 && p.x > -10 && p.x < 110)
      );
      frameId = requestAnimationFrame(tick);
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [particles]);

  // Gamemode Timer loop
  useEffect(() => {
    if (!timerActive || timeLeft <= 0 || isPaused) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          setTimerActive(false);
          handleGameOver();
          return 0;
        }
        if (prev <= 6) {
          audio.playTick(); // tick for last 5 seconds
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [timerActive, timeLeft, isPaused]);

  // Keyboard controls global
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (screen === 'gameplay' && !isPaused) {
          setIsPaused(true);
          gameplayStop();
          audio.playClick();
        } else if (isPaused) {
          setIsPaused(false);
          gameplayStart();
          audio.playClick();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [screen, isPaused]);

  // Spark confetti blaster
  const spawnSuccessParticles = () => {
    const newParticles: Particle[] = [];
    const colors = ['#f59e0b', '#3b82f6', '#10b981', '#ec4899', '#8b5cf6', '#ef4444', '#10b981', '#fbbf24'];
    for (let i = 0; i < 50; i++) {
      newParticles.push({
        id: Math.random() + i,
        x: 50, // relative center percent
        y: 35,
        color: colors[Math.floor(Math.random() * colors.length)],
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.8) * 12 - 3,
        size: Math.random() * 8 + 4
      });
    }
    setParticles(newParticles);
  };

  // XP progression engine
  const handleXPGain = (amount: number, currentStats: PlayerStats) => {
    let nextXP = currentStats.xp + amount;
    let nextLevel = currentStats.level;
    const xpNeeded = Math.floor(200 * Math.pow(1.5, currentStats.level - 1));

    if (nextXP >= xpNeeded) {
      nextXP = nextXP - xpNeeded;
      nextLevel += 1;
      audio.playLevelUp();
      happyTime();
      setAnimateXPEarned(amount);
      setTimeout(() => setAnimateXPEarned(null), 3000);
    }
    return { xp: nextXP, level: nextLevel };
  };

  // Launch a new game mode
  const startGameMode = (selectedMode: GameMode) => {
    audio.playClick();
    gameplayStart();
    setMode(selectedMode);
    setSessionScore(0);
    setStreak(0);
    setHasContinued(false);
    
    // Reset logo queue
    let list = [...logos];
    if (difficultyFilter !== 'all') {
      list = list.filter(l => l.difficulty === difficultyFilter);
    }
    // Randomize
    list.sort(() => Math.random() - 0.5);

    setUnplayedLogos(list);
    setScreen('gameplay');
    setIsPaused(false);
    setLogoRevealed(false);
    resetHintStates();

    if (selectedMode === 'time attack') {
      setTimeLeft(60);
      setTimerActive(true);
    } else if (selectedMode === 'survival') {
      setLives(3);
    }
    
    // Choose first logo
    if (list.length > 0) {
      setCurrentLogo(list[0]);
    }
  };

  const resetHintStates = () => {
    // Left as empty placeholder after removing individual hints
  };

  // Load next question in current session
  const nextQuestion = (currentUnplayed: LogoEntry[]) => {
    resetHintStates();
    setGuess('');
    setSelectedOption(null);
    setEliminatedOptions([]);
    setFeedback(null);
    setLogoRevealed(false);

    let remaining = [...currentUnplayed];
    if (remaining.length <= 1) {
      // Re-populate and shuffle
      let list = [...logos];
      if (difficultyFilter !== 'all') {
        list = list.filter(l => l.difficulty === difficultyFilter);
      }
      list.sort(() => Math.random() - 0.5);
      remaining = list;
    } else {
      remaining.shift(); // Remove correct one
    }

    setUnplayedLogos(remaining);
    setCurrentLogo(remaining[0]);
  };

  // Checking user response
  const handleSubmitGuess = (e?: React.FormEvent, selectedVal?: string) => {
    if (e) e.preventDefault();
    if (!currentLogo || feedback === 'correct' || logoRevealed) return;

    const finalGuess = selectedVal !== undefined ? selectedVal : guess;
    if (!finalGuess.trim()) return;

    setSelectedOption(finalGuess);
    setGuess(finalGuess);

    const normalised = normalizeGuess(finalGuess);
    const mainNormalized = normalizeGuess(currentLogo.name);
    const altNormalizedMatches = currentLogo.alternatives.map(normalizeGuess);

    const isMatch = normalised === mainNormalized || altNormalizedMatches.includes(normalised);

    const finalStatsArray = { ...stats };
    finalStatsArray.totalGuesses += 1;

    if (isMatch) {
      // SUCCESS GAMEPLAY LOOP
      audio.playCorrect();
      happyTime();
      setFeedback('correct');
      setLogoRevealed(true);
      spawnSuccessParticles();

      // Points award
      let basePoints = currentLogo.difficulty === 'easy' ? 10 : currentLogo.difficulty === 'medium' ? 20 : 30;
      // Streak combo check (e.g. 10% boost per consecutive guess)
      const multiplier = 1 + (streak * 0.1);
      const pointsAwarded = Math.round(basePoints * multiplier);
      const newScore = sessionScore + pointsAwarded;
      
      setSessionScore(newScore);
      const newStreak = streak + 1;
      setStreak(newStreak);

      finalStatsArray.correctGuesses += 1;
      if (newStreak > finalStatsArray.highestStreak) {
        finalStatsArray.highestStreak = newStreak;
      }

      // Add coins & XP
      const coinsAdded = currentLogo.difficulty === 'easy' ? 4 : currentLogo.difficulty === 'medium' ? 8 : 12;
      finalStatsArray.coins += coinsAdded;
      
      // Level progression calc
      const xpBase = currentLogo.difficulty === 'easy' ? 25 : currentLogo.difficulty === 'medium' ? 50 : 75;
      const { xp, level } = handleXPGain(xpBase, finalStatsArray);
      finalStatsArray.xp = xp;
      finalStatsArray.level = level;

      // Check achievements trigger
      ACHIEVEMENTS.forEach((ach) => {
        if (!finalStatsArray.achievementsUnlocked.includes(ach.id) && ach.check(finalStatsArray, newStreak)) {
          finalStatsArray.achievementsUnlocked.push(ach.id);
          finalStatsArray.coins += ach.coinReward;
          // Fanfare
          setTimeout(() => {
            audio.playLevelUp();
            happyTime();
          }, 1000);
        }
      });

      saveStats(finalStatsArray);

      // Slide to next after short visual cue
      setTimeout(() => {
        nextQuestion(unplayedLogos);
      }, 1800);

    } else {
      // ERROR FEEDBACK LOOP
      audio.playWrong();
      setFeedback('incorrect');
      setLogoRevealed(true); // Reveal the correct answer so they can learn the logo
      setShakeActive(true);
      setTimeout(() => setShakeActive(false), 400);

      finalStatsArray.incorrectGuesses += 1;
      setStreak(0); // break streak list

      if (mode === 'survival') {
        const remainingLives = lives - 1;
        setLives(remainingLives);
        if (remainingLives <= 0) {
          saveStats(finalStatsArray);
          handleGameOver();
          return;
        }
      }

      saveStats(finalStatsArray);

      // Slide to next after short visual cue so they can continue playing
      setTimeout(() => {
        nextQuestion(unplayedLogos);
      }, 1800);
    }
  };

  // Ad triggers for Extra hints
  const triggerRewardedAdForHints = () => {
    audio.playClick();
    setAdState({
      isOpen: true,
      rewardType: 'hints',
      onComplete: () => {
        const updateStats = { ...stats };
        updateStats.coins += 30; // Give currency for ad
        saveStats(updateStats);
        setAdState(null);
      }
    });
  };

  const triggerDailyClaim = (coins: number, hints: number, claimDate: string, newStreak: number) => {
    const updated = { ...stats };
    updated.coins += coins;
    updated.lastClaimDate = claimDate;
    updated.dailyStreak = newStreak;
    saveStats(updated);
  };

  const handleGameOver = () => {
    setTimerActive(false);
    gameplayStop();
    
    // Save high score comparison
    const updatedStats = { ...stats };
    updatedStats.gamesPlayed += 1;
    
    if (mode === 'classic' && sessionScore > updatedStats.highScores.classic) {
      updatedStats.highScores.classic = sessionScore;
    } else if (mode === 'time attack' && sessionScore > updatedStats.highScores.timeAttack) {
      updatedStats.highScores.timeAttack = sessionScore;
    } else if (mode === 'survival' && sessionScore > updatedStats.highScores.survival) {
      updatedStats.highScores.survival = sessionScore;
    }

    saveStats(updatedStats);
  };

  const watchAdToContinueSurvival = () => {
    audio.playClick();
    setAdState({
      isOpen: true,
      rewardType: 'continue',
      onComplete: () => {
        setLives(1); // Give 1 extra life to continue
        setHasContinued(true);
        setAdState(null);
        // Refresh question so they get a new one!
        setTimeout(() => {
          nextQuestion(unplayedLogos);
        }, 120);
      }
    });
  };

  const watchAdToContinueTimeAttack = () => {
    audio.playClick();
    setAdState({
      isOpen: true,
      rewardType: 'continue',
      onComplete: () => {
        setTimeLeft(30); // Give 30 extra seconds
        setTimerActive(true); // Restart timer
        setHasContinued(true);
        setAdState(null);
      }
    });
  };

  // Option purchases (Hints Shop)
  const buyEliminateWrong = () => {
    if (!currentLogo) return;

    // Find options that are wrong and not already eliminated
    const correctName = currentLogo.name;
    const activeWrongOptions = options.filter(
      opt => opt.toLowerCase() !== correctName.toLowerCase() && !eliminatedOptions.includes(opt)
    );

    if (activeWrongOptions.length === 0) {
      audio.playWrong();
      return;
    }

    if (stats.coins < 100) {
      audio.playWrong();
      return;
    }

    audio.playClick();
    const updated = { ...stats };
    updated.coins -= 100;
    updated.hintsUsed += 1;
    saveStats(updated);

    // Pick a random incorrect option to eliminate
    const randomWrong = activeWrongOptions[Math.floor(Math.random() * activeWrongOptions.length)];
    setEliminatedOptions(prev => [...prev, randomWrong]);
  };

  // Exit modes
  const exitToMenu = () => {
    audio.playClick();
    gameplayStop();
    const updatedStats = { ...stats };
    if (mode === 'classic' && sessionScore > updatedStats.highScores.classic) {
      updatedStats.highScores.classic = sessionScore;
      updatedStats.gamesPlayed += 1;
      saveStats(updatedStats);
    } else if (mode === 'classic') {
      updatedStats.gamesPlayed += 1;
      saveStats(updatedStats);
    }
    saveStats(updatedStats);
    setScreen('menu');
    setMode(null);
    setTimerActive(false);
  };

  // Calculate XP dynamic ratio
  const nextLevelXPNeeded = Math.floor(200 * Math.pow(1.5, stats.level - 1));
  const xpRatio = Math.min((stats.xp / nextLevelXPNeeded) * 100, 100);

  return (
    <div className={`min-h-screen vibrant-glow-gradient text-white font-sans selection:bg-yellow-400/30 selection:text-white flex flex-col items-center justify-between pb-4 relative overflow-x-hidden ${accessibility.dyslexicFont ? 'font-mono' : ''} ${accessibility.largeText ? 'text-lg' : 'text-sm'}`}>
      
      {/* Decorative floating shapes for 'pitch perfect polish' */}
      <div className="absolute top-24 left-1/4 w-4 h-4 bg-white/10 rounded-full blur-xs pointer-events-none z-0 animate-float" />
      <div className="absolute bottom-40 right-1/8 w-8 h-8 bg-white/5 rounded-full blur-sm pointer-events-none z-0 animate-pulse" />
      <div className="absolute top-1/2 left-10 w-3 h-3 bg-yellow-400/20 rotate-45 pointer-events-none z-0" />
      <div className="absolute top-1/3 right-12 w-6 h-6 border border-white/10 rounded-lg rotate-12 pointer-events-none z-0" />

      {/* Dynamic Confetti Particle Canvas overlay */}
      <div className="fixed inset-0 pointer-events-none z-40 overflow-hidden">
        {particles.map((p) => (
          <div 
            key={p.id}
            className="absolute rounded-full"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: `${p.size}px`,
              height: `${p.size}px`,
              backgroundColor: p.color,
              boxShadow: `0 0 10px ${p.color}80`
            }}
          />
        ))}
      </div>

      {/* Top Universal HUD banner / navigation */}
      <header className="w-full max-w-4xl px-4 py-3 flex items-center justify-between border-b-4 border-black/15 bg-black/20 backdrop-blur-md sticky top-0 z-30">
        <div 
          onClick={exitToMenu} 
          className="flex items-center gap-3 cursor-pointer group"
          id="hud-logo-icon"
        >
          <img src="/logo.png" alt="Logo" className="w-8 h-8 object-contain" />
          <div className="text-left">
            <h1 className="text-sm font-black uppercase tracking-wider text-white">
              Guess The Logo
            </h1>

          </div>
        </div>

        {/* Global Level Indicator, Highscore, & Currency Pill */}
        <div className="flex items-center gap-4">

          {/* Player name badge */}
          {stats.playerName && (
            <div className="hidden sm:flex flex-col text-left">
              <span className="text-[9px] uppercase font-black tracking-widest text-indigo-200">Player</span>
              <span className="text-sm font-black text-yellow-400 leading-none">{stats.playerName}</span>
            </div>
          )}

          {stats.playerName && <div className="h-8 w-[1px] bg-white/15 hidden sm:block"></div>}
          
          {/* Level banner in theme */}
          <div className="hidden sm:flex flex-col text-left">
            <span className="text-[9px] uppercase font-black tracking-widest text-indigo-200">Player Level</span>
            <div className="flex items-center gap-2">
              <div className="bg-yellow-400 text-indigo-900 font-black px-2 py-0.5 rounded-md text-[11px] leading-none">{stats.level}</div>
              <div className="w-24 h-2 bg-indigo-900/50 rounded-full overflow-hidden border border-white/10">
                <div className="h-full bg-yellow-400" style={{ width: `${xpRatio}%` }}></div>
              </div>
            </div>
          </div>

          <div className="h-8 w-[1px] bg-white/15 hidden sm:block"></div>

          {/* High score badge */}
          <div className="hidden sm:block text-center mb-0.5">
            <div className="text-[9px] uppercase font-black tracking-widest text-indigo-200">High Score</div>
            <div className="text-sm font-black text-yellow-400 leading-none font-mono">{stats.highScores.classic}</div>
          </div>

          <div className="h-8 w-[1px] bg-white/15 hidden sm:block"></div>

          {/* Coins shop indicator in Vibrant Theme */}
          <div 
            onClick={triggerRewardedAdForHints}
            className="bg-white/15 px-3.5 py-1.5 rounded-2xl flex items-center gap-2 border border-white/5 cursor-pointer hover:bg-white/25 active:scale-95 duration-100 shadow-sm"
            id="hud-coins-display"
          >
            <span className="text-[9px] uppercase font-bold text-indigo-200">Coins</span>
            <span className="text-sm font-black text-yellow-300 font-mono"><span className="inline-flex items-center justify-center w-[16px] h-[16px] rounded-full bg-yellow-400 text-amber-900 text-[10px] font-bold leading-none mr-0.5 align-middle">$</span>{stats.coins}</span>
            <span className="text-[8px] bg-red-500 text-white px-1 py-0.2 rounded font-black uppercase tracking-tighter animate-pulse">
              +AD
            </span>
          </div>

          {/* Accessibility Option / Reset */}
          <button 
            onClick={() => setScreen('accessibility')} 
            className="w-10 h-10 bg-white/10 hover:bg-white/20 rounded-xl flex items-center justify-center border-b-4 border-black/20 duration-100"
            id="hud-settings-btn"
          >
            <Settings className="w-4 h-4 text-white" />
          </button>
        </div>
      </header>

      {/* Main Container Sandbox */}
      <main className="w-full max-w-2xl px-4 flex-1 flex flex-col justify-center py-6">
        <AnimatePresence mode="wait">
          
          {/* ---------- 1. MAIN MENU SCREEN ---------- */}
          {screen === 'menu' && (
            <motion.div 
              key="menu"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-8 py-8"
            >
              {/* Massive Centerpiece Logo Banner mockup with Vibrant styling */}
              <div className="text-center space-y-4 relative py-6 bg-black/10 border-2 border-white/5 rounded-[40px] px-6 shadow-2xl backdrop-blur-md">
                <div className="absolute inset-0 bg-yellow-400/5 blur-3xl rounded-full" />
                <img src="/logo.png" alt="Logo" className="w-28 h-28 object-contain mx-auto mb-2" />
                <h2 className="text-5xl font-black tracking-tight text-white uppercase relative">
                  Guess <span className="text-yellow-400">The Logo</span>
                </h2>
                <p className="text-indigo-100 max-w-md mx-auto text-sm leading-relaxed">
                  Ultimate casual brand logo trivia optimized for arcade browser immersion. Test your recognition in 3 high-intensity game modes!
                </p>
              </div>

              {/* Navigation Grid Buttons with beautiful 3D button structures */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-md mx-auto">
                <button
                  onClick={() => setScreen('modeSelect')}
                  className="sm:col-span-2 py-4 bg-yellow-400 hover:bg-yellow-300 text-indigo-950 font-black text-xl rounded-2xl border-b-8 border-yellow-600 shadow-xl active:translate-y-1 active:border-b-4 duration-150 transition-all flex items-center justify-center gap-2 group"
                  id="menu-btn-play"
                >
                  <Play className="w-5 h-5 fill-indigo-950 text-indigo-950 group-hover:scale-110 duration-150" />
                  <span>PLAY NOW</span>
                </button>

                <button
                  onClick={() => setScreen('achievements')}
                  className="py-3 bg-white/10 hover:bg-white/15 text-white font-extrabold rounded-xl active:scale-95 duration-100 flex items-center justify-center gap-2 border-b-4 border-black/35 shadow-md backdrop-blur-sm"
                  id="menu-btn-achievements"
                >
                  <Award className="w-4 h-4 text-yellow-400" />
                  <span>Achievements</span>
                </button>

                <button
                  onClick={() => {
                    audio.playClick();
                    setDailyOpen(true);
                  }}
                  className="py-3 bg-white/10 hover:bg-white/15 text-white font-extrabold rounded-xl active:scale-95 duration-100 flex items-center justify-center gap-2 border-b-4 border-black/35 shadow-md backdrop-blur-sm"
                  id="menu-btn-daily"
                >
                  <Gift className="w-4 h-4 text-yellow-400" />
                  <span>Daily Bonus</span>
                </button>

                <button
                  onClick={() => setScreen('stats')}
                  className="py-3 bg-white/10 hover:bg-white/15 text-white font-extrabold rounded-xl active:scale-95 duration-100 flex items-center justify-center gap-2 border-b-4 border-black/35 shadow-md backdrop-blur-sm"
                  id="menu-btn-stats"
                >
                  <BarChart2 className="w-4 h-4 text-yellow-400" />
                  <span>Statistics</span>
                </button>

                <button
                  onClick={() => setScreen('accessibility')}
                  className="py-3 bg-white/10 hover:bg-white/15 text-white font-extrabold rounded-xl active:scale-95 duration-100 flex items-center justify-center gap-2 border-b-4 border-black/35 shadow-md backdrop-blur-sm"
                  id="menu-btn-accessibility"
                >
                  <Settings className="w-4 h-4 text-yellow-400" />
                  <span>Settings</span>
                </button>

                <button
                  onClick={() => setScreen('leaderboard')}
                  className="sm:col-span-2 py-3 bg-gradient-to-r from-yellow-400/20 to-yellow-400/5 hover:from-yellow-400/30 hover:to-yellow-400/10 text-white font-extrabold rounded-xl active:scale-95 duration-100 flex items-center justify-center gap-2 border-b-4 border-yellow-600/30 border-2 border-yellow-400/10 shadow-md backdrop-blur-sm"
                  id="menu-btn-leaderboard"
                >
                  <Trophy className="w-4 h-4 text-yellow-400" />
                  <span>Leaderboard</span>
                </button>
              </div>

            </motion.div>
          )}

          {/* ---------- 2. MODE SELECTION SCREEN ---------- */}
          {screen === 'modeSelect' && (
            <motion.div 
              key="modeSelect"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 py-6"
            >
              <div className="flex items-center gap-2 text-yellow-400 text-xs uppercase font-extrabold tracking-widest">
                <button onClick={() => setScreen('menu')} className="hover:text-yellow-300 flex items-center gap-1 cursor-pointer" id="select-back-btn">
                  <ChevronLeft className="w-4 h-4" /> Back to menu
                </button>
              </div>

              <div className="text-center space-y-2 py-2">
                <h3 className="text-3xl font-black text-white uppercase">
                  Select Game Mode
                </h3>
                <p className="text-indigo-100 text-xs">
                  Choose a challenge matching your rapid memory skill set!
                </p>

                {/* Difficulty Filters configuration in Vibrant Theme */}
                <div className="flex justify-center gap-2 pt-4">
                  {(['all', 'easy', 'medium', 'hard'] as const).map((diff) => (
                    <button
                      key={diff}
                      onClick={() => {
                        audio.playClick();
                        setDifficultyFilter(diff);
                      }}
                      className={`
                        px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider duration-150 cursor-pointer border
                        ${difficultyFilter === diff 
                          ? 'bg-yellow-400 border-yellow-500 text-indigo-900 shadow-md shadow-yellow-400/20' 
                          : 'bg-white/10 border-white/10 text-white hover:bg-white/20 hover:text-yellow-300'
                        }
                      `}
                      id={`diff-filter-${diff}`}
                    >
                      {diff}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                
                {/* Mode 1: Classic */}
                <div 
                  onClick={() => startGameMode('classic')}
                  className="bg-black/20 border-2 border-white/5 rounded-2xl p-6 text-center flex flex-col justify-between gap-5 cursor-pointer shadow-lg hover:bg-white/10 hover:border-yellow-400/30 hover:scale-[1.02] duration-300 group backdrop-blur-md"
                  id="select-mode-classic"
                >
                  <div className="space-y-3">
                    <div className="mx-auto w-12 h-12 rounded-xl bg-yellow-400/20 border border-yellow-400/30 flex items-center justify-center text-yellow-400">
                      <Star className="w-6 h-6 fill-yellow-400/10" />
                    </div>
                    <h4 className="text-lg font-black text-white group-hover:text-yellow-400 duration-150 uppercase">
                      Classic
                    </h4>
                    <p className="text-indigo-100 text-xs leading-relaxed">
                      Unlimited play, progress relaxed logo-by-logo. Earn coin boosts of increasing multipliers as your streak rises.
                    </p>
                  </div>
                  <div className="text-indigo-200 font-mono text-[10px] uppercase font-bold tracking-widest border-t border-white/5 pt-3">
                    High Score: {stats.highScores.classic}
                  </div>
                </div>

                {/* Mode 2: Time Attack */}
                <div 
                  onClick={() => startGameMode('time attack')}
                  className="bg-black/20 border-2 border-white/5 rounded-2xl p-6 text-center flex flex-col justify-between gap-5 cursor-pointer shadow-lg hover:bg-white/10 hover:border-yellow-400/30 hover:scale-[1.02] duration-300 group backdrop-blur-md"
                  id="select-mode-timeattack"
                >
                  <div className="space-y-3">
                    <div className="mx-auto w-12 h-12 rounded-xl bg-yellow-400/20 border border-yellow-400/30 flex items-center justify-center text-yellow-400">
                      <Zap className="w-6 h-6 fill-yellow-400/10" />
                    </div>
                    <h4 className="text-lg font-black text-white group-hover:text-yellow-400 duration-150 uppercase">
                      Time Attack
                    </h4>
                    <p className="text-indigo-100 text-xs leading-relaxed">
                      Get as many right as you can before the 60-second stopwatch expires! Correct answers grant partial bonus time!
                    </p>
                  </div>
                  <div className="text-indigo-200 font-mono text-[10px] uppercase font-bold tracking-widest border-t border-white/5 pt-3">
                    High Score: {stats.highScores.timeAttack}
                  </div>
                </div>

                {/* Mode 3: Survival */}
                <div 
                  onClick={() => startGameMode('survival')}
                  className="bg-black/20 border-2 border-white/5 rounded-2xl p-6 text-center flex flex-col justify-between gap-5 cursor-pointer shadow-lg hover:bg-white/10 hover:border-yellow-400/30 hover:scale-[1.02] duration-300 group backdrop-blur-md"
                  id="select-mode-survival"
                >
                  <div className="space-y-3">
                    <div className="mx-auto w-12 h-12 rounded-xl bg-red-500/25 border border-red-500/30 flex items-center justify-center text-red-400">
                      <Heart className="w-6 h-6 fill-red-500/10 animate-pulse" />
                    </div>
                    <h4 className="text-lg font-black text-white group-hover:text-red-400 duration-150 uppercase">
                      Survival
                    </h4>
                    <p className="text-indigo-100 text-xs leading-relaxed">
                      Only 3 lives available! One wrong answer depletes a life card. Keep your wits about you!
                    </p>
                  </div>
                  <div className="text-indigo-200 font-mono text-[10px] uppercase font-bold tracking-widest border-t border-white/5 pt-3">
                    High Score: {stats.highScores.survival}
                  </div>
                </div>

              </div>
            </motion.div>
          )}

          {/* ---------- 3. ACTIVE GAMEPLAY SCREEN ---------- */}
          {screen === 'gameplay' && currentLogo && (
            <motion.div 
              key="gameplay"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              className="space-y-4 py-2"
            >
              {/* Gameplay Active Header Stats panel in Vibrant Theme */}
              <div className="flex items-center justify-between bg-black/20 backdrop-blur-md p-3.5 rounded-2xl border border-white/5 text-xs font-bold text-indigo-200">
                <div className="flex items-center gap-3">
                  <span className="text-yellow-400 uppercase font-black tracking-wider text-[11px]">{mode} mode</span>
                  <div className="h-4 w-px bg-white/10" />
                  <span className="font-mono text-white">Score: <strong className="text-yellow-400 text-base font-black">{sessionScore}</strong></span>
                </div>

                {/* Mode customized HUD elements */}
                {mode === 'time attack' && (
                  <div className="flex items-center gap-1.5 font-mono text-red-400 bg-red-500/10 px-3 py-1 rounded-full border border-red-500/10">
                    <Zap className="w-4 h-4 animate-bounce text-red-400" />
                    <span>Time: <strong className="text-white font-black">{timeLeft}s</strong></span>
                  </div>
                )}

                {mode === 'survival' && (
                  <div className="flex items-center gap-1 bg-black/10 px-3 py-1 rounded-full">
                    {Array.from({ length: 3 }).map((_, idx) => (
                      <Heart 
                        key={idx} 
                        className={`w-4 h-4 ${idx < lives ? 'text-red-500 fill-red-500 animate-pulse' : 'text-indigo-900'}`} 
                      />
                    ))}
                  </div>
                )}

                {/* Classic streak count pill */}
                {mode === 'classic' && streak > 0 && (
                  <div className="flex items-center gap-2 text-yellow-300 font-extrabold bg-black/25 border border-yellow-400/25 px-2.5 py-1 rounded-full animate-pulse">
                    <span>🔥 Streak:</span>
                    <span className="font-mono font-black text-sm">{streak}</span>
                    <span className="text-[10px] bg-yellow-400 text-indigo-950 px-1 py-0.2 rounded font-black font-sans uppercase">
                      x{(1 + (streak * 0.1)).toFixed(1)}
                    </span>
                  </div>
                )}
              </div>

              {/* Central Logo Canvas Screen-Shake card wrapper styled as the white 3D card */}
              <div 
                className={`
                  relative bg-white text-indigo-900 overflow-hidden p-4 sm:p-8 rounded-[40px] flex flex-col items-center justify-center min-h-[420px] sm:min-h-[500px] shadow-2xl transition-all duration-300 w-full
                  ${shakeActive && accessibility.screenShake ? 'animate-shake border-red-500 border-4' : 'border-b-[12px] border-indigo-200/50'}
                  ${feedback === 'correct' ? 'border-emerald-400 border-4 shadow-emerald-500/20 bg-emerald-50/10' : ''}
                `}
              >
                {/* Decorative scanning grid pattern inside the white card */}
                <div className="absolute inset-0 bg-[linear-gradient(to_right,#eef2f6_1px,transparent_1px),linear-gradient(to_bottom,#eef2f6_1px,transparent_1px)] bg-[size:20px_20px] opacity-60 z-0" />
                
                {/* Category and difficulty metadata labels in top corner */}
                <div className="absolute top-5 left-5 flex gap-2 z-10 text-[10px] tracking-widest font-black uppercase">
                  <span className="bg-indigo-600 border border-indigo-500 text-white px-2.5 py-1 rounded-lg">
                    {currentLogo.category}
                  </span>
                  
                  {currentLogo.difficulty === 'hard' ? (
                    <span className="absolute -top-3 -right-3 sm:-right-4 bg-red-500 px-3 py-1 rounded-lg font-black text-xs rotate-12 shadow-lg z-10 text-white animate-pulse">
                      HARD
                    </span>
                  ) : (
                    <span className={`
                      px-2.5 py-1 rounded-lg border font-extrabold
                      ${currentLogo.difficulty === 'easy' ? 'bg-emerald-100 border-emerald-200 text-emerald-700' : ''}
                      ${currentLogo.difficulty === 'medium' ? 'bg-amber-100 border-amber-200 text-amber-700' : ''}
                    `}>
                      {currentLogo.difficulty}
                    </span>
                  )}
                </div>

                <div className="absolute top-5 right-5 z-10">
                  <button 
                    onClick={() => setIsPaused(true)}
                    className="px-3 py-1 bg-indigo-500 hover:bg-indigo-600 text-[9px] font-black uppercase text-white rounded-lg border-b-2 border-indigo-700 duration-100 cursor-pointer"
                    id="hud-pause-btn"
                  >
                    Pause
                  </button>
                </div>

                {/* Vector SVG Image Container */}
                <div 
                  className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 flex items-center justify-center transition-all duration-700 relative z-10 py-2"
                >
                  {(() => {
                    const activeSlug = candidateSlugs[slugIndex];
                    const hasCdn = imgStage === 'worldvectorlogo' && activeSlug;
                    const logoImgUrl = hasCdn ? `https://cdn.worldvectorlogo.com/logos/${activeSlug}.svg` : '';
                    const difficultyBlur = currentLogo.difficulty === 'hard' ? 5 : currentLogo.difficulty === 'medium' ? 3 : 0;
                    
                    const handleSrcError = () => {
                      if (slugIndex + 1 < candidateSlugs.length) {
                        setSlugIndex(prev => prev + 1);
                      } else {
                        setImgStage('svg');
                      }
                    };
                    
                    return (
                      <div className="relative w-full h-full flex items-center justify-center">
                        {/* Blur overlay for medium/hard mode */}
                        {difficultyBlur > 0 && !logoRevealed && (
                          <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none">
                            <div className="w-full h-full" style={{ backdropFilter: `blur(${difficultyBlur}px)` }} />
                          </div>
                        )}
                        {/* Inline SVG — always shown instantly as fallback */}
                        <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${imgLoaded && hasCdn ? 'opacity-0' : 'opacity-100'}`}>
                          {currentLogo.renderSvg({ className: 'w-full h-full object-contain' })}
                        </div>
                        {/* Real SVG from CDN — loads in background, appears when ready */}
                        {hasCdn && (
                          <img 
                            key={`${currentLogo.id}-${slugIndex}`}
                            src={logoImgUrl} 
                            alt={currentLogo.name}
                            className={`relative w-full h-full object-contain transition-opacity duration-300 ${imgLoaded ? 'opacity-100' : 'opacity-0'}`}
                            onLoad={() => setImgLoaded(true)}
                            onError={handleSrcError}
                            referrerPolicy="no-referrer"
                          />
                        )}
                      </div>
                    );
                  })()}
                </div>

                {/* Correct answer text showcase revealed smoothly */}
                <div className="h-6 mt-4 z-10">
                  <AnimatePresence>
                    {logoRevealed && (
                      <motion.div 
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xl font-black tracking-wide text-emerald-600 font-sans uppercase animate-bounce"
                      >
                        {currentLogo.name}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>

              {/* Powerups & Hints action toolbar styled with the 3D bubble look */}
              <div className="w-full flex justify-center text-xs font-bold mt-2 z-10">
                <button
                  onClick={buyEliminateWrong}
                  disabled={logoRevealed || eliminatedOptions.length >= options.length - 1}
                  className={`
                    relative group px-6 py-4 rounded-[28px] border transition-all flex items-center justify-center gap-3 backdrop-blur-md w-full max-w-sm cursor-pointer shadow-md
                    ${logoRevealed || eliminatedOptions.length >= options.length - 1
                      ? 'bg-black/40 border-white/5 text-slate-300/40 pointer-events-none' 
                      : 'bg-white/10 border-2 border-white/20 hover:scale-102 active:scale-98 text-white hover:border-yellow-400 hover:bg-white/15'
                    }
                  `}
                  id="buy-hint-eliminate-wrong-btn"
                >
                  {!logoRevealed && eliminatedOptions.length < options.length - 1 && (
                    <div className="absolute -top-2 -right-2 bg-yellow-400 text-indigo-900 text-[10px] font-black px-2 py-0.5 rounded-full z-10 shadow-lg font-mono">
                      <span className="inline-flex items-center justify-center w-[14px] h-[14px] rounded-full bg-yellow-400 text-amber-900 text-[9px] font-bold leading-none mr-0.5 align-middle">$</span> 100
                    </div>
                  )}
                  <Zap className="w-5 h-5 text-yellow-300 animate-pulse" />
                  <span className="text-xs uppercase font-black tracking-tight text-indigo-100">Remove 1 Wrong Answer</span>
                </button>
              </div>

              {/* Company Options Selection block instead of input typing field */}
              <div className="grid grid-cols-2 gap-4 w-full mt-4">
                {options.map((option, idx) => {
                  const isEliminated = eliminatedOptions.includes(option);
                  const isCorrect = option === currentLogo.name;
                  const isSelected = selectedOption === option;
                  const hasGuessed = selectedOption !== null || logoRevealed;

                  // Define background/border styling based on state
                  let btnStyle = "bg-white text-indigo-900 border-none hover:bg-slate-50 border-b-[8px] border-slate-200/80 active:translate-y-[2px]";
                  
                  if (hasGuessed) {
                    if (isCorrect) {
                      // Correct option always highlights green to show answer
                      btnStyle = "bg-emerald-500 text-white border-b-[8px] border-emerald-700 font-extrabold animate-pulse pointer-events-none";
                    } else if (isSelected) {
                      // Incorrect option selected highlights red
                      btnStyle = "bg-red-500 text-white border-b-[8px] border-red-700 font-extrabold pointer-events-none";
                    } else {
                      // Other options are muted
                      btnStyle = "bg-slate-100/85 text-slate-400 border-b-[8px] border-slate-200/50 opacity-55 pointer-events-none";
                    }
                  } else if (isEliminated) {
                    // Eliminated option via hint
                    btnStyle = "bg-slate-200/30 text-slate-400/50 border-b-[8px] border-slate-300/40 line-through opacity-30 pointer-events-none";
                  }

                  return (
                    <button
                      key={option}
                      disabled={hasGuessed || isEliminated}
                      onClick={() => handleSubmitGuess(undefined, option)}
                      className={`px-3 py-4 sm:py-5 rounded-2xl font-black text-xs sm:text-sm md:text-base lg:text-lg uppercase tracking-tight text-center transition-all duration-150 shadow-md cursor-pointer ${btnStyle}`}
                      id={`option-btn-${idx}`}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          )}

          {/* ---------- 4. STATISTICS OVERLAY/SCREEN ---------- */}
          {screen === 'stats' && (
            <motion.div 
              key="stats"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 py-4"
            >
              <div className="flex items-center gap-2 text-yellow-400 text-xs uppercase font-extrabold tracking-widest">
                <button onClick={() => setScreen('menu')} className="hover:text-yellow-300 flex items-center gap-1 cursor-pointer" id="stats-back-btn">
                  <ChevronLeft className="w-4 h-4" /> Back to menu
                </button>
              </div>

              <div className="text-center space-y-1">
                <h3 className="text-3xl font-black text-white uppercase">
                  Player Statistics
                </h3>
                <p className="text-indigo-100 text-xs">
                  A high-level record of your branding and logo trivia competence
                </p>
              </div>

              {/* Dynamic stats layout grid matching with glassmorphism */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                
                {/* Stats 1: Level */}
                <div className="p-4 bg-black/25 rounded-2xl text-center border border-white/5 shadow-lg backdrop-blur-sm">
                  <p className="text-[10px] text-yellow-400 font-extrabold uppercase">Player Level</p>
                  <p className="text-3xl font-black text-white font-mono mt-1">★ {stats.level}</p>
                </div>

                {/* Stats 2: Games Played */}
                <div className="p-4 bg-black/25 rounded-2xl text-center border border-white/5 shadow-lg backdrop-blur-sm">
                  <p className="text-[10px] text-yellow-400 font-extrabold uppercase">Games Played</p>
                  <p className="text-3xl font-black text-white font-mono mt-1">{stats.gamesPlayed}</p>
                </div>

                {/* Stats 3: Accuracy */}
                <div className="p-4 bg-black/25 rounded-2xl text-center border border-white/5 shadow-lg backdrop-blur-sm">
                  <p className="text-[10px] text-yellow-400 font-extrabold uppercase">Accuracy Ratio</p>
                  <p className="text-3xl font-black text-white font-mono mt-1">
                    {stats.totalGuesses > 0 
                      ? `${Math.round((stats.correctGuesses / stats.totalGuesses) * 100)}%` 
                      : '100%'
                    }
                  </p>
                </div>

                {/* Stats 4: Streak */}
                <div className="p-4 bg-black/25 rounded-2xl text-center border border-white/5 shadow-lg backdrop-blur-sm">
                  <p className="text-[10px] text-yellow-400 font-extrabold uppercase">Highest Streak</p>
                  <p className="text-3xl font-black text-white font-mono mt-1">{stats.highestStreak}</p>
                </div>

              </div>

              {/* Detail list rows */}
              <div className="bg-black/25 rounded-2xl border border-white/5 p-5 space-y-3 font-semibold text-xs text-indigo-150 divide-y divide-white/5 backdrop-blur-md shadow-xl">
                <div className="flex justify-between items-center py-1">
                  <span>Total guesses made:</span>
                  <span className="text-yellow-400 font-mono font-bold">{stats.totalGuesses}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Correct guesses:</span>
                  <span className="text-yellow-400 font-mono font-bold">{stats.correctGuesses}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Incorrect guesses:</span>
                  <span className="text-yellow-400 font-mono font-bold">{stats.incorrectGuesses}</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span>Hints purchased:</span>
                  <span className="text-yellow-400 font-mono font-bold">{stats.hintsUsed}</span>
                </div>
              </div>

              {/* Simulated Highscores Leaderboard */}
              <div className="bg-black/25 rounded-3xl border-2 border-white/5 p-5 space-y-4 backdrop-blur-md shadow-xl">
                <h4 className="text-sm font-black text-white uppercase tracking-tight">
                  High Scores Benchmarks
                </h4>
                <div className="grid grid-cols-3 gap-2 text-center">
                  <div className="bg-black/35 p-2.5 rounded-xl border border-white/5">
                    <p className="text-[9px] text-yellow-400 font-bold uppercase">Classic mode</p>
                    <p className="text-base font-black font-mono mt-1 text-white">{stats.highScores.classic} pts</p>
                  </div>
                  <div className="bg-black/35 p-2.5 rounded-xl border border-white/5">
                    <p className="text-[9px] text-yellow-400 font-bold uppercase">Time Attack</p>
                    <p className="text-base font-black font-mono mt-1 text-white">{stats.highScores.timeAttack} pts</p>
                  </div>
                  <div className="bg-black/35 p-2.5 rounded-xl border border-white/5">
                    <p className="text-[9px] text-yellow-500 font-bold uppercase">Survival</p>
                    <p className="text-base font-black font-mono mt-1 text-white">{stats.highScores.survival} pts</p>
                  </div>
                </div>
              </div>

              <div className="pt-2 text-center">
                <button 
                  onClick={() => {
                    audio.playClick();
                    if (window.confirm("Are you sure you want to completely reset all statistics and achievements? This cannot be undone!")) {
                      saveStats(DEFAULT_STATS);
                    }
                  }} 
                  className="px-4 py-2 hover:bg-black/20 border border-transparent hover:border-white/10 text-[10px] uppercase tracking-wider font-extrabold text-indigo-305 hover:text-red-400 rounded-lg duration-150 cursor-pointer"
                  id="reset-stats-btn"
                >
                  Reset statistics data
                </button>
              </div>

            </motion.div>
          )}

          {/* ---------- 5. ACHIEVEMENTS SCREEN ---------- */}
          {screen === 'achievements' && (
            <motion.div 
              key="achievements"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 py-4"
            >
              <div className="flex items-center gap-2 text-yellow-400 text-xs uppercase font-extrabold tracking-widest">
                <button onClick={() => setScreen('menu')} className="hover:text-yellow-300 flex items-center gap-1 cursor-pointer" id="ach-back-btn">
                  <ChevronLeft className="w-4 h-4" /> Back to menu
                </button>
              </div>

              <div className="text-center space-y-1">
                <h3 className="text-3xl font-black text-white uppercase">
                  Achievements
                </h3>
                <p className="text-indigo-100 text-xs">
                  Complete challenges to earn XP and free coin packs!
                </p>
              </div>

              {/* Achievements dynamic list row styled with high-contrast glassmorphism */}
              <div className="space-y-3">
                {ACHIEVEMENTS.map((ach) => {
                  const isUnlocked = stats.achievementsUnlocked.includes(ach.id);
                  return (
                    <div 
                      key={ach.id}
                      className={`
                        p-4 rounded-[24px] flex items-center justify-between gap-4 border-2 text-left duration-200 backdrop-blur-md shadow-lg
                        ${isUnlocked 
                          ? 'bg-white/10 border-yellow-400/40 text-white' 
                          : 'bg-black/25 border-white/5 text-indigo-150'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{isUnlocked ? '★' : '☆'} {ach.icon}</span>
                        <div>
                          <p className={`font-black uppercase tracking-tight text-sm ${isUnlocked ? 'text-yellow-400' : 'text-slate-300'}`}>
                            {ach.title}
                          </p>
                          <p className="text-xs text-indigo-100">
                            {ach.description}
                          </p>
                        </div>
                      </div>

                      <div className="font-mono text-right shrink-0">
                        {isUnlocked ? (
                          <span className="text-xs font-black uppercase tracking-widest bg-yellow-400/20 border border-yellow-400/40 text-yellow-305 px-2.5 py-1 rounded-lg">
                            Unlocked
                          </span>
                        ) : (
                          <div className="space-y-1">
                            <span className="block text-[9px] text-indigo-200 font-extrabold uppercase">Rewards:</span>
                            <span className="text-[10px] font-black text-yellow-400 block">+ {ach.coinReward} <span className="inline-flex items-center justify-center w-[12px] h-[12px] rounded-full bg-yellow-400 text-amber-900 text-[8px] font-bold leading-none align-middle">$</span></span>
                            <span className="text-[10px] font-black text-yellow-300 block">+ {ach.xpReward} XP</span>
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

            </motion.div>
          )}

          {/* ---------- 6. ACCESSIBILITY / SETTINGS SCREEN ---------- */}
          {screen === 'accessibility' && (
            <motion.div 
              key="accessibility"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 py-4"
            >
              <div className="flex items-center gap-2 text-yellow-400 text-xs uppercase font-extrabold tracking-widest">
                <button onClick={() => setScreen('menu')} className="hover:text-yellow-300 flex items-center gap-1 cursor-pointer" id="access-back-btn">
                  <ChevronLeft className="w-4 h-4" /> Back to menu
                </button>
              </div>

              <div className="text-center space-y-1">
                <h3 className="text-3xl font-black text-white uppercase">
                  Settings
                </h3>
                <p className="text-indigo-100 text-xs">
                  Customize the visual display, theme, audio, and gameplay comfort options
                </p>
              </div>

              {/* Form toggles */}
              <div className="bg-black/25 rounded-[32px] border border-white/5 p-6 space-y-5 text-sm font-bold text-white shadow-xl backdrop-blur-md">
                
                {/* 1. Sound Enabled */}
                <div className="flex justify-between items-center bg-black/20 p-3 rounded-2xl border border-white/5">
                  <div className="text-left">
                    <p className="text-white">Game Audio</p>
                    <p className="text-[11px] text-indigo-200 font-normal">Play responsive retro arcade synthesizers</p>
                  </div>
                  <button
                    onClick={() => saveSettings({ ...accessibility, soundEnabled: !accessibility.soundEnabled })}
                    className={`
                      px-4 py-1.5 rounded-xl font-black uppercase text-xs tracking-wider border duration-100 cursor-pointer
                      ${accessibility.soundEnabled 
                        ? 'bg-yellow-400 border-yellow-500 text-indigo-950 shadow-md shadow-yellow-400/25' 
                        : 'bg-white/10 border-white/10 text-white hover:bg-white/20'
                      }
                    `}
                    id="sett-sound-toggle"
                  >
                    {accessibility.soundEnabled ? 'Enabled' : 'Muted'}
                  </button>
                </div>

                {/* 2. Music Enabled */}
                <div className="flex justify-between items-center bg-black/20 p-3 rounded-2xl border border-white/5">
                  <div className="text-left">
                    <p className="text-white">Ambient Background Loops</p>
                    <p className="text-[11px] text-indigo-200 font-normal">Synthesize gentle ambient soundtrack loops live in-browser</p>
                  </div>
                  <button
                    onClick={() => saveSettings({ ...accessibility, musicEnabled: !accessibility.musicEnabled })}
                    className={`
                      px-4 py-1.5 rounded-xl font-black uppercase text-xs tracking-wider border duration-100 cursor-pointer
                      ${accessibility.musicEnabled 
                        ? 'bg-yellow-400 border-yellow-500 text-indigo-950 animate-pulse shadow-md shadow-yellow-400/25' 
                        : 'bg-white/10 border-white/10 text-white hover:bg-white/20'
                      }
                    `}
                    id="sett-music-toggle"
                  >
                    {accessibility.musicEnabled ? 'Playing' : 'Muted'}
                  </button>
                </div>

                {/* 3. Screen shake */}
                <div className="flex justify-between items-center bg-black/20 p-3 rounded-2xl border border-white/5">
                  <div className="text-left">
                    <p className="text-white">Impact Screen-Shake</p>
                    <p className="text-[11px] text-indigo-200 font-normal">Slight camera vibration feedback on incorrect answers</p>
                  </div>
                  <button
                    onClick={() => saveSettings({ ...accessibility, screenShake: !accessibility.screenShake })}
                    className={`
                      px-4 py-1.5 rounded-xl font-black uppercase text-xs tracking-wider border duration-100 cursor-pointer
                      ${accessibility.screenShake 
                        ? 'bg-yellow-400 border-yellow-500 text-indigo-950 shadow-md shadow-yellow-400/25' 
                        : 'bg-white/10 border-white/10 text-white hover:bg-white/20'
                      }
                    `}
                    id="sett-shake-toggle"
                  >
                    {accessibility.screenShake ? 'On' : 'Off'}
                  </button>
                </div>

                {/* 4. Dyslexic-friendly font toggle */}
                <div className="flex justify-between items-center bg-black/20 p-3 rounded-2xl border border-white/5">
                  <div className="text-left">
                    <p className="text-white">Dyslexic Friendly Mode</p>
                    <p className="text-[11px] text-indigo-200 font-normal">Forces system-level clean monospaced letter weights</p>
                  </div>
                  <button
                    onClick={() => saveSettings({ ...accessibility, dyslexicFont: !accessibility.dyslexicFont })}
                    className={`
                      px-4 py-1.5 rounded-xl font-black uppercase text-xs tracking-wider border duration-100 cursor-pointer
                      ${accessibility.dyslexicFont 
                        ? 'bg-yellow-400 border-yellow-500 text-indigo-950 shadow-md shadow-yellow-400/25' 
                        : 'bg-white/10 border-white/10 text-white hover:bg-white/20'
                      }
                    `}
                    id="sett-font-toggle"
                  >
                    {accessibility.dyslexicFont ? 'Active' : 'Off'}
                  </button>
                </div>

                {/* 5. Large Text resizing helper */}
                <div className="flex justify-between items-center bg-black/20 p-3 rounded-2xl border border-white/5">
                  <div className="text-left">
                    <p className="text-white">Enlarged UI Text</p>
                    <p className="text-[11px] text-indigo-200 font-normal">Slightly larger layout fonts for high-readability</p>
                  </div>
                  <button
                    onClick={() => saveSettings({ ...accessibility, largeText: !accessibility.largeText })}
                    className={`
                      px-4 py-1.5 rounded-xl font-black uppercase text-xs tracking-wider border duration-100 cursor-pointer
                      ${accessibility.largeText 
                        ? 'bg-yellow-400 border-yellow-500 text-indigo-950 shadow-md shadow-yellow-400/25' 
                        : 'bg-white/10 border-white/10 text-white hover:bg-white/20'
                      }
                    `}
                    id="sett-text-toggle"
                  >
                    {accessibility.largeText ? 'Active' : 'Off'}
                  </button>
                </div>

              </div>

            </motion.div>
          )}

          {/* ---------- 7. LEADERBOARD SCREEN ---------- */}
          {screen === 'leaderboard' && (
            <motion.div
              key="leaderboard"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              className="space-y-6 py-4"
            >
              <div className="flex items-center gap-2 text-yellow-400 text-xs uppercase font-extrabold tracking-widest">
                <button onClick={() => setScreen('menu')} className="hover:text-yellow-300 flex items-center gap-1 cursor-pointer" id="leaderboard-back-btn">
                  <ChevronLeft className="w-4 h-4" /> Back to menu
                </button>
              </div>

              <div className="text-center space-y-1">
                <h3 className="text-3xl font-black text-white uppercase">Leaderboard</h3>
                <p className="text-indigo-100 text-xs">500 players competing for the top spot</p>
              </div>

              {/* Tab buttons */}
              <div className="flex gap-2 justify-center">
                <button
                  onClick={() => setLeaderboardTab('coins')}
                  className={`px-6 py-2 rounded-xl font-black text-xs uppercase tracking-wider duration-150 cursor-pointer border ${leaderboardTab === 'coins' ? 'bg-yellow-400 border-yellow-500 text-indigo-950 shadow-md' : 'bg-white/10 border-white/10 text-white hover:bg-white/20'}`}
                >
                  <span className="inline-flex items-center justify-center w-[14px] h-[14px] rounded-full bg-yellow-400 text-amber-900 text-[9px] font-bold leading-none mr-1 align-middle">$</span> Coins
                </button>
                <button
                  onClick={() => setLeaderboardTab('level')}
                  className={`px-6 py-2 rounded-xl font-black text-xs uppercase tracking-wider duration-150 cursor-pointer border ${leaderboardTab === 'level' ? 'bg-yellow-400 border-yellow-500 text-indigo-950 shadow-md' : 'bg-white/10 border-white/10 text-white hover:bg-white/20'}`}
                >
                  ⭐ Level
                </button>
              </div>

              {/* Find player button */}
              <button
                onClick={() => {
                  const id = leaderboardTab === 'coins' ? 'player-leaderboard-coin' : 'player-leaderboard-level';
                  const el = document.getElementById(id);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                }}
                className="w-full py-2 bg-yellow-400/10 hover:bg-yellow-400/20 border border-yellow-400/30 text-yellow-300 font-black rounded-2xl text-xs uppercase tracking-widest duration-150 cursor-pointer flex items-center justify-center gap-2"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2.5" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                Find My Position
              </button>

              {/* Leaderboard list */}
              <div className="bg-black/25 rounded-[32px] border border-white/5 p-4 backdrop-blur-md shadow-xl max-h-[450px] overflow-y-auto"><div className="space-y-2">
                {(() => {
                  const all = generateLeaderboard(stats.playerName, stats.coins, stats.level);
                  const sorted = leaderboardTab === 'coins'
                    ? all.sort((a, b) => b.coins - a.coins)
                    : all.sort((a, b) => b.level - a.level);
                  return sorted.map((entry, idx) => (
                    <div
                      key={entry.name}
                      id={entry.isPlayer ? (leaderboardTab === 'coins' ? 'player-leaderboard-coin' : 'player-leaderboard-level') : undefined}
                      className={`
                        flex items-center justify-between p-3 rounded-2xl border
                        ${entry.isPlayer
                          ? 'bg-yellow-400/10 border-yellow-400/30'
                          : 'bg-black/20 border-white/5'
                        }
                      `}
                    >
                      <div className="flex items-center gap-3">
                        <div className={`
                          w-8 h-8 rounded-full flex items-center justify-center font-black text-xs shrink-0
                          ${idx === 0 ? 'bg-yellow-400 text-indigo-950' :
                            idx === 1 ? 'bg-slate-300 text-slate-800' :
                            idx === 2 ? 'bg-amber-600 text-white' :
                            'bg-white/10 text-slate-400'}
                        `}>
                          {idx + 1}
                        </div>
                        <div>
                          <p className="font-black text-sm text-white">{entry.name}</p>
                          {entry.isPlayer && <span className="text-[9px] text-yellow-400 font-black uppercase">You</span>}
                        </div>
                      </div>
                      {leaderboardTab === 'coins' ? (
                        <div className="font-mono font-black text-yellow-400"><span className="inline-flex items-center justify-center w-[16px] h-[16px] rounded-full bg-yellow-400 text-amber-900 text-[10px] font-bold leading-none mr-0.5 align-middle">$</span>{entry.coins}</div>
                      ) : (
                        <div className="font-mono font-black text-yellow-400">★ {entry.level}</div>
                      )}
                    </div>
                  ));
                })()}
              </div>
              </div>
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* ---------- PAUSE MENU OVERLAY OVER ACTIVE GAMEPLAY ---------- */}
      <AnimatePresence>
        {screen === 'gameplay' && isPaused && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4 animate-fade-in">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-6 shadow-2xl"
            >
              <h4 className="text-2xl font-black text-white uppercase tracking-tight">
                Game Paused
              </h4>
              <p className="text-xs text-slate-400">
                Your progress is saved. Select an option to proceed.
              </p>

              <div className="space-y-3">
                <button
                  onClick={() => {
                    setIsPaused(false);
                    gameplayStart();
                  }}
                  className="w-full py-3 bg-purple-600 hover:bg-purple-500 text-white font-black rounded-2xl duration-100 uppercase text-xs tracking-widest shadow-md shadow-purple-500/10 active:scale-98"
                  id="pause-continue-btn"
                >
                  Continue playing
                </button>
                <button
                  onClick={exitToMenu}
                  className="w-full py-2.5 bg-slate-950 hover:bg-slate-800 border border-slate-850 text-slate-300 font-black rounded-xl duration-100 uppercase text-[10px] tracking-widest"
                  id="pause-exit-btn"
                >
                  Quit to main menu
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ---------- GAME OVER SCREEN RECAP ---------- */}
      <AnimatePresence>
        {screen === 'gameplay' && (
          (mode === 'survival' && lives <= 0) || 
          (mode === 'time attack' && timeLeft <= 0)
        ) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-4 animate-fade-in">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-6 shadow-2xl relative overflow-hidden"
            >
              {/* Retro badge decoration */}
              <div className="absolute top-0 inset-x-0 h-1.5 bg-rose-500 animate-pulse" />

              <div className="space-y-2">
                <div className="inline-flex p-3 rounded-2xl bg-rose-500/10 border border-rose-500/20 text-rose-500 animate-bounce mb-2">
                  <ShieldAlert className="w-8 h-8" />
                </div>
                <h4 className="text-3xl font-black text-white uppercase tracking-tight">
                  Game Over
                </h4>
                <p className="text-xs text-slate-400 uppercase tracking-wider">
                  Recapping your {mode} session accomplishments
                </p>
              </div>

              {/* Score Recap Block */}
              <div className="bg-slate-950 p-4 rounded-2xl border border-slate-850 flex items-center justify-around divide-x divide-slate-850">
                <div className="text-center px-4">
                  <span className="text-[9px] text-slate-500 font-extrabold uppercase">Final Score</span>
                  <p className="text-2xl font-black font-mono text-rose-400 mt-1">{sessionScore} pts</p>
                </div>
                <div className="text-center px-4">
                  <span className="text-[9px] text-slate-500 font-extrabold uppercase">Accuracy</span>
                  <p className="text-2xl font-black font-mono text-slate-200 mt-1">
                    {stats.correctGuesses > 0 
                      ? `${Math.round((stats.correctGuesses / (stats.correctGuesses + stats.incorrectGuesses || 1)) * 100)}%` 
                      : '0%'}
                  </p>
                </div>
              </div>

              {/* Option to continue by watching rewarded ad */}
              {!hasContinued && mode === 'survival' && lives <= 0 && (
                <div className="bg-gradient-to-br from-indigo-950 to-purple-950 border border-purple-500/30 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
                  <div className="space-y-1">
                    <p className="text-xs font-black text-purple-300 uppercase tracking-wider flex items-center gap-1">
                      <span>Second Chance</span>
                      <span className="bg-purple-600 text-[8px] text-white px-1 py-0.2 rounded font-mono font-black uppercase">Extra</span>
                    </p>
                    <p className="text-[10px] text-slate-400 max-w-xxs leading-snug">
                      Watch a 5-second promotion to gain +1 extra life and keep your score alive!
                    </p>
                  </div>
                  <button
                    onClick={watchAdToContinueSurvival}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-black text-xs rounded-xl flex items-center gap-1 animate-pulse uppercase tracking-widest shrink-0"
                    id="over-watch-ad-btn"
                  >
                    <span>🎞️ Watch</span>
                  </button>
                </div>
              )}

              {!hasContinued && mode === 'time attack' && timeLeft <= 0 && (
                <div className="bg-gradient-to-br from-indigo-950 to-purple-950 border border-purple-500/30 p-4 rounded-2xl flex flex-col sm:flex-row items-center justify-between gap-3 text-left">
                  <div className="space-y-1">
                    <p className="text-xs font-black text-purple-300 uppercase tracking-wider flex items-center gap-1">
                      <span>Second Chance</span>
                      <span className="bg-purple-600 text-[8px] text-white px-1 py-0.2 rounded font-mono font-black uppercase">Extra</span>
                    </p>
                    <p className="text-[10px] text-slate-400 max-w-xxs leading-snug">
                      Watch a 5-second promotion to gain +30 seconds of extra time and keep your score climbing!
                    </p>
                  </div>
                  <button
                    onClick={watchAdToContinueTimeAttack}
                    className="px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white font-black text-xs rounded-xl flex items-center gap-1 animate-pulse uppercase tracking-widest shrink-0"
                    id="over-watch-ad-timeattack-btn"
                  >
                    <span>🎞️ Watch</span>
                  </button>
                </div>
              )}

              {/* End recap game buttons */}
              <div className="space-y-3 pt-2">
                <button
                  onClick={() => startGameMode(mode!)}
                  className="w-full py-3 bg-slate-100 hover:bg-white text-slate-950 font-black rounded-2xl flex items-center justify-center gap-2 text-xs tracking-wider uppercase shadow-xl hover:shadow-white/5 active:scale-98 duration-100"
                  id="over-restart-btn"
                >
                  <RotateCcw className="w-4 h-4 text-slate-950" />
                  <span>Play another round</span>
                </button>
                <button
                  onClick={exitToMenu}
                  className="w-full py-2 bg-slate-950 hover:bg-slate-800 border border-slate-850 text-slate-400 hover:text-white text-[10px] font-black uppercase tracking-widest rounded-xl duration-100"
                  id="over-menu-btn"
                >
                  Quit to main menu
                </button>
              </div>

            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ---------- AD MOCK SIMULATOR MODAL ---------- */}
      {adState?.isOpen && (
        <AdMock 
          rewardType={adState.rewardType}
          onComplete={adState.onComplete}
          onClose={() => setAdState(null)}
        />
      )}

      {/* ---------- DAILY CLAIM GIFTS OVERLAY ---------- */}
      {dailyOpen && (
        <DailyRewardModal 
          stats={stats}
          onClaim={triggerDailyClaim}
          onClose={() => setDailyOpen(false)}
        />
      )}

      {/* ---------- NAME SELECTION MODAL (FIRST VISIT) ---------- */}
      {showNameModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/85 backdrop-blur-md p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl p-6 text-center space-y-6 shadow-2xl"
          >
            <div className="inline-flex p-3 rounded-2xl bg-yellow-400/10 border border-yellow-400/20 text-yellow-400 mb-2">
              <Sparkle className="w-8 h-8" />
            </div>
            <h4 className="text-2xl font-black text-white uppercase tracking-tight">Choose Your Name</h4>
            <p className="text-xs text-slate-400">Pick a cool alias for the leaderboard!</p>

            <div className="bg-slate-950 rounded-2xl p-4 border border-slate-800">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value.slice(0, 20))}
                className="w-full bg-transparent text-2xl font-black text-yellow-400 text-center outline-none"
                maxLength={20}
              />
              <button
                onClick={() => setTempName(generateRandomName())}
                className="mt-2 text-[10px] text-indigo-300 hover:text-yellow-400 uppercase font-black tracking-wider cursor-pointer"
              >
                🔄 Generate Random Name
              </button>
            </div>

            <button
              onClick={confirmName}
              className="w-full py-3 bg-yellow-400 hover:bg-yellow-300 text-indigo-950 font-black rounded-2xl uppercase text-xs tracking-widest shadow-md active:scale-98 duration-100 cursor-pointer"
            >
              Confirm Name
            </button>
          </motion.div>
        </div>
      )}

      {/* ---------- LEVEL UP AMBIENT NOTIFIER CARD ---------- */}
      <AnimatePresence>
        {animateXPEarned !== null && (
          <motion.div 
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.9 }}
            className="fixed bottom-10 z-50 bg-gradient-to-r from-emerald-500 to-teal-600 outline outline-emerald-400/20 border border-emerald-400 p-4 rounded-2xl flex items-center gap-3 text-slate-950 shadow-2xl max-w-sm font-black text-sm"
          >
            <div className="w-10 h-10 rounded-xl bg-slate-950 text-emerald-400 flex items-center justify-center">
              <Sparkles className="w-6 h-6 animate-spin" />
            </div>
            <div>
              <p className="uppercase text-[10px] text-emerald-950 tracking-wider">Level Up!</p>
              <p className="text-xs font-semibold leading-tight text-white mt-0.5">
                Congratulations! You advanced to LEVEL {stats.level}! Claim free coins.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>



    </div>
  );
}
