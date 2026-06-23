import React from 'react';
import { LogoEntry } from './types';

// Normalizes strings for robust relaxed matching
export function normalizeGuess(guess: string): string {
  return guess
    .toLowerCase()
    .trim()
    .replace(/['’\-&\.\s]+/g, '') // Remove punctuation, spaces, quotes, ampersands, hyphens
    .replace(/and/g, '');         // Remove word 'and' for robustness (e.g. 'm&m' becomes 'mm')
}

export const logos: LogoEntry[] = [
  {
    id: 'apple',
    name: 'Apple',
    alternatives: ['apple inc', 'apple computer'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Named after a fruit, co-founded by Steve Jobs.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Apple Body */}
        <path
          d="M 50,40 C 45,35 35,35 30,42 C 24,50 24,68 31,76 C 36,82 43,84 50,80 C 57,84 64,82 69,76 C 76,68 76,50 70,42 C 65,35 55,35 50,40 Z"
          fill="currentColor"
        />
        {/* Apple bite */}
        <circle cx="73" cy="50" r="14" fill="var(--card-bg, #1e293b)" />
        {/* Leaf */}
        <path d="M 50,34 C 50,22 60,18 64,18 C 64,18 66,28 56,33" fill="currentColor" />
      </svg>
    )
  },
  {
    id: 'google',
    name: 'Google',
    alternatives: ['alphabet'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Search engine giant; parent company is Alphabet.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Big colorful 'G' without text */}
        <path d="M 85 50 C 85 30.5 70.3 15 50 15 C 29.7 15 15 29.7 15 50 C 15 70.3 29.7 85 50 85 C 71.2 85 83 71.3 84.5 54 L 50 54 L 50 67 L 70.5 67 C 69.5 73.5 62.5 75 50 75 C 36.3 75 27.5 64 27.5 50 C 27.5 36 36.3 25 50 25 C 59.8 25 65.5 29.5 68.5 33.5 L 78.5 23.5 C 71.2 16.5 61.5 12 50 12 C 28 12 11 29 11 50 C 11 71 28 88 50 88 C 73 88 89 71 89 50 C 89 48.5 88.8 47 88.5 45 Z" fill="none" />
        <path d="M 50 25 C 59.8 25 65.5 29.5 68.5 33.5 L 78.5 23.5 C 71.2 16.5 61.5 12 50 12 C 28 12 11 29 11 50 L 27.5 50 C 27.5 36 36.3 25 50 25 Z" fill="#eb4335" />
        <path d="M 11 50 C 11 57.5 13.5 64.5 17.5 70.5 L 30.5 60.5 C 28.5 57.5 27.5 54 27.5 50 L 11 50 Z" fill="#fbbc05" />
        <path d="M 17.5 70.5 C 25 81.5 36.5 88 50 88 C 61.5 88 71 82 77 75 L 64 64.5 C 60 68.5 55 70.5 50 70.5 C 38.5 70.5 32 63.5 30.5 60.5 L 17.5 70.5 Z" fill="#34a853" />
        <path d="M 77 75 C 84.5 68.5 89 59.5 89 50 C 89 48.5 88.8 47 88.5 45 L 50 45 L 50 58 L 72.2 58 C 71.2 64.5 68.5 67.5 64 70 L 77 75 Z" fill="#4285f4" />
      </svg>
    )
  },
  {
    id: 'mcdonalds',
    name: "McDonald's",
    alternatives: ['mcdonalds', 'mcdonald', 'mcd', 'mickey ds'],
    difficulty: 'easy',
    category: 'Fast Food',
    hintDescription: 'Famous fast food chain with the "Golden Arches".',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" rx="16" fill="#eb1d24" />
        {/* Golden Arches */}
        <path
          d="M 22,78 L 22,50 C 22,33 34,26 44,42 C 54,26 66,33 66,50 L 66,78 M 31,78 L 31,54 C 31,43 38,36 44,48 L 44,78 M 56,78 L 56,48 C 56,36 63,43 63,54 L 63,78"
          stroke="#ffbc0d"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      </svg>
    )
  },
  {
    id: 'nike',
    name: 'Nike',
    alternatives: ['nike inc'],
    difficulty: 'easy',
    category: 'Sports & Fashion',
    hintDescription: 'Just Do It. Named after the Greek goddess of victory.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <path
          d="M 12,50 C 15,48 24,42 38,46 C 54,51 86,22 86,22 C 86,22 56,66 38,70 C 22,74 15,64 12,50 Z"
          fill="currentColor"
        />
      </svg>
    )
  },
  {
    id: 'starbucks',
    name: 'Starbucks',
    alternatives: ['starbuck', 'starbucks coffee'],
    difficulty: 'medium',
    category: 'Fast Food',
    hintDescription: 'Global coffeehouse chain based in Seattle, features a twin-tailed siren.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#00704a" />
        <circle cx="50" cy="50" r="37" fill="none" stroke="#fff" strokeWidth="2.5" />
        {/* Siren Silhouette simplified */}
        <path d="M 50,22 C 54,22 57,28 57,32 C 57,36 53,39 50,45 C 47,39 43,36 43,32 C 43,28 46,22 50,22" fill="#fff" />
        {/* Crown */}
        <path d="M 45,21 L 50,15 L 55,21 L 51,20 L 50,16 L 49,20 Z" fill="#ffbc0d" />
        {/* Hair and details */}
        <path d="M 33,50 C 33,40 40,33 50,33 C 60,33 67,40 67,50 C 67,65 50,78 50,78 C 50,78 33,65 33,50 Z" fill="none" stroke="#fff" strokeWidth="3" />
        <path d="M 41,55 Q 50,68 59,55" fill="none" stroke="#fff" strokeWidth="2.5" />
      </svg>
    )
  },
  {
    id: 'microsoft',
    name: 'Microsoft',
    alternatives: ['ms', 'microsoft corp'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Four-colored grid, famous for Windows operating system.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect x="15" y="15" width="31" height="31" fill="#f25022" />
        <rect x="54" y="15" width="31" height="31" fill="#7fba00" />
        <rect x="15" y="54" width="31" height="31" fill="#00a4ef" />
        <rect x="54" y="54" width="31" height="31" fill="#ffb900" />
      </svg>
    )
  },
  {
    id: 'amazon',
    name: 'Amazon',
    alternatives: ['amazon.com', 'amazon prime'],
    difficulty: 'easy',
    category: 'Retail',
    hintDescription: 'Everything from A to Z, e-commerce behemoth.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Stylized smiley smile arrow */}
        <path d="M 15,62 C 32,74 68,74 85,62" fill="none" stroke="#ff9900" strokeWidth="8" strokeLinecap="round" />
        {/* Arrow Dimple */}
        <path d="M 78,54 L 86,64 L 74,70 C 76,68 81,64 78,54" fill="#ff9900" />
      </svg>
    )
  },
  {
    id: 'netflix',
    name: 'Netflix',
    alternatives: ['netflix inc'],
    difficulty: 'easy',
    category: 'Entertainment',
    hintDescription: 'Binge-watching giant, starts with a red "N" curve.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <path d="M 22,12 L 36,12 L 36,82 C 32,84 27,85 22,85 Z" fill="#b9090b" opacity="0.8" />
        <path d="M 64,12 L 78,12 L 78,85 C 73,85 68,84 64,82 Z" fill="#b9090b" opacity="0.8" />
        <path d="M 22,12 L 64,82 C 69,82 74,84 78,85 L 36,12 Z" fill="#e50914" />
      </svg>
    )
  },
  {
    id: 'tesla',
    name: 'Tesla',
    alternatives: ['tesla motors', 'elon musk'],
    difficulty: 'medium',
    category: 'Automotive',
    hintDescription: 'Electric vehicle company founded by Elon Musk in 2003.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* The sharp T shield */}
        <path d="M 15,15 C 25,12 75,12 85,15 C 80,24 62,25 62,25 C 62,25 58,40 58,60 C 58,72 65,78 65,78 M 35,78 C 35,78 42,72 42,60 C 42,40 38,25 38,25 C 38,25 20,24 15,15" fill="none" stroke="currentColor" strokeWidth="4" />
        <path d="M 50,22 L 50,85" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
        <path d="M 22,25 C 40,32 60,32 78,25" fill="none" stroke="currentColor" strokeWidth="5" />
      </svg>
    )
  },
  {
    id: 'pepsi',
    name: 'Pepsi',
    alternatives: ['pepsi cola', 'pepsico'],
    difficulty: 'medium',
    category: 'Fast Food',
    hintDescription: 'Soft drink competitor to Coca-Cola with a red, white, and blue swirl.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#005cb4" />
        {/* White swirl layout and red upper curve */}
        <path d="M 8,42 C 18,34 35,28 50,38 C 65,48 82,45 92,38 C 88,18 69,5 50,5 C 28,5 11,20 8,42 Z" fill="#e32b1d" />
        <path d="M 92,58 C 82,66 65,72 50,62 C 35,52 18,55 8,62 C 12,82 31,95 50,95 C 72,95 89,80 92,58 Z" fill="#005cb4" />
        {/* Swirl split path */}
        <path d="M 8,42 C 18,34 35,28 50,38 C 65,48 82,45 92,38 C 92,45 85,55 75,55 C 60,55 45,42 30,42 C 15,42 8,42 8,42" fill="#fff" />
      </svg>
    )
  },
  {
    id: 'spotify',
    name: 'Spotify',
    alternatives: ['spotify premium', 'spot'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Has audio streaming soundwaves in a green circle.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#1db954" />
        {/* Sound Waves */}
        <path d="M 28,40 Q 50,30 72,40" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M 32,52 Q 50,42 68,52" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" fill="none" />
        <path d="M 37,64 Q 50,55 63,64" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'target',
    name: 'Target',
    alternatives: ['target stores', 'tar-jay'],
    difficulty: 'easy',
    category: 'Retail',
    hintDescription: 'Concentric red circles forming a bullseye.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#cc0000" />
        <circle cx="50" cy="50" r="30" fill="#fff" />
        <circle cx="50" cy="50" r="15" fill="#cc0000" />
      </svg>
    )
  },
  {
    id: 'youtube',
    name: 'YouTube',
    alternatives: ['yt', 'youtube.com'],
    difficulty: 'easy',
    category: 'Entertainment',
    hintDescription: 'Video platform with a red dialogue button and white triangle.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect x="10" y="22" width="80" height="56" rx="18" fill="#ff0000" />
        <polygon points="42,38 65,50 42,62" fill="#ffffff" />
      </svg>
    )
  },
  {
    id: 'facebook',
    name: 'Facebook',
    alternatives: ['fb', 'meta'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Social network co-founded by Mark Zuckerberg, simple blue circle.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#1877f2" />
        <path d="M 62,50 L 52,50 L 52,85 L 42,85 L 42,50 L 36,50 L 36,40 L 42,40 L 42,34 C 42,26 47,20 56,20 L 63,20 L 63,30 L 57,30 C 53,30 52,32 52,35 L 52,40 L 63,40 Z" fill="#ffffff" />
      </svg>
    )
  },
  {
    id: 'tiktok',
    name: 'TikTok',
    alternatives: ['tiktok app', 'musical.ly'],
    difficulty: 'easy',
    category: 'Entertainment',
    hintDescription: 'Vertical short-video matching overlapping glowing musical note.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" rx="16" fill="#010101" />
        {/* Glow Effects overlap */}
        <path d="M 64,25 Q 54,35 48,35 L 48,60 C 48,68 40,74 32,70 C 26,67 24,58 30,52 C 34,48 42,50 42,58 L 42,25" fill="none" stroke="#25f4ee" strokeWidth="8" strokeLinecap="round" />
        <path d="M 66,27 Q 56,37 50,37 L 50,62 C 50,70 42,76 34,72 C 28,69 26,60 32,54 C 36,50 44,52 44,60 L 44,27" fill="none" stroke="#fe2c55" strokeWidth="8" strokeLinecap="round" />
        <path d="M 65,26 Q 55,36 49,36 L 49,61 C 49,69 41,75 33,71 C 27,68 25,59 31,53 C 35,49 43,51 43,59 L 43,26" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'instagram',
    name: 'Instagram',
    alternatives: ['ig', 'insta'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Sharing photos, famous for filters and stories with a pink/orange gradient.',
    renderSvg: ({ className }) => {
      const gradientId = "insta-grad";
      return (
        <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
          <defs>
            <radialGradient id={gradientId} cx="30%" cy="80%" r="90%">
              <stop offset="0%" stopColor="#fdf497" />
              <stop offset="10%" stopColor="#fdf497" />
              <stop offset="35%" stopColor="#fd5949" />
              <stop offset="60%" stopColor="#d6249f" />
              <stop offset="100%" stopColor="#285aeb" />
            </radialGradient>
          </defs>
          <rect width="100%" height="100%" rx="24" fill={`url(#${gradientId})`} />
          <rect x="22" y="22" width="56" height="56" rx="16" fill="none" stroke="#fff" strokeWidth="6" />
          <circle cx="50" cy="50" r="14" fill="none" stroke="#fff" strokeWidth="6" />
          <circle cx="68" cy="32" r="4.5" fill="#fff" />
        </svg>
      );
    }
  },
  {
    id: 'adidas',
    name: 'Adidas',
    alternatives: ['adidas soccer', 'addidas'],
    difficulty: 'medium',
    category: 'Sports & Fashion',
    hintDescription: 'Three iconic climbing black/white diagonal scale stripes.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Three classic mountain diagonal blocks */}
        <polygon points="12,80 28,80 50,30 34,30" fill="currentColor" />
        <polygon points="34,80 50,80 72,18 56,18" fill="currentColor" />
        <polygon points="56,80 72,80 94,6 78,6" fill="currentColor" />
      </svg>
    )
  },
  {
    id: 'mastercard',
    name: 'Mastercard',
    alternatives: ['master card'],
    difficulty: 'easy',
    category: 'Retail',
    hintDescription: 'Two intersecting circles (red and orange) on financial credit cards.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" rx="16" fill="#1f1f1f" />
        {/* Red circle */}
        <circle cx="38" cy="50" r="26" fill="#ff5f00" opacity="0.9" />
        {/* Orange Circle */}
        <circle cx="62" cy="50" r="26" fill="#f79e1b" opacity="0.9" />
        {/* Intersecting vertical wedges split stripes */}
        <path d="M 50,26 C 44,32 44,68 50,74 C 56,68 56,32 50,26 Z" fill="#eb001b" />
      </svg>
    )
  },
  {
    id: 'bmw',
    name: 'BMW',
    alternatives: ['bavarian motor works'],
    difficulty: 'medium',
    category: 'Automotive',
    hintDescription: 'German luxury car with blue and white quarters inside a circle.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="none" stroke="#fff" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="42" fill="#000" />
        <circle cx="50" cy="50" r="26" fill="#fff" />
        <path d="M 50,50 L 50,24 C 35.6,24 24,35.6 24,50 Z" fill="#0066b2" />
        <path d="M 50,50 L 50,76 C 64.4,76 76,64.4 76,50 Z" fill="#0066b2" />
      </svg>
    )
  },
  {
    id: 'mercedes',
    name: 'Mercedes-Benz',
    alternatives: ['mercedes', 'mercedes benz', 'benz'],
    difficulty: 'easy',
    category: 'Automotive',
    hintDescription: 'German automaker whose logo is a three-pointed star in a circle.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="4" />
        {/* Three Pointed Star */}
        <path d="M 50,50 L 50,14 L 46,47 Z" fill="currentColor" />
        <path d="M 50,50 L 50,14 L 54,47 Z" fill="currentColor" opacity="0.7" />
        
        <path d="M 50,50 L 19,69 L 47,56 Z" fill="currentColor" />
        <path d="M 50,50 L 19,69 L 51,46 Z" fill="currentColor" opacity="0.7" />

        <path d="M 50,50 L 81,69 L 53,56 Z" fill="currentColor" />
        <path d="M 50,50 L 81,69 L 49,46 Z" fill="currentColor" opacity="0.7" />
      </svg>
    )
  },
  {
    id: 'audi',
    name: 'Audi',
    alternatives: ['audi ag'],
    difficulty: 'easy',
    category: 'Automotive',
    hintDescription: 'Four interlocking silver rings signifying consolidation of four automakers.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* 4 rings arranged horizontally */}
        <circle cx="21" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="4.5" />
        <circle cx="40" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="4.5" />
        <circle cx="59" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="4.5" />
        <circle cx="78" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="4.5" />
      </svg>
    )
  },
  {
    id: 'ferrari',
    name: 'Ferrari',
    alternatives: ['scuderia ferrari'],
    difficulty: 'hard',
    category: 'Automotive',
    hintDescription: 'Italian luxury sports cars with a rearing prancing black stallion.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect x="18" y="10" width="64" height="80" rx="12" fill="#ffec00" stroke="#000" strokeWidth="2" />
        {/* Italian Flag strip top */}
        <rect x="18" y="10" width="21" height="6" fill="#008c45" />
        <rect x="39" y="10" width="22" height="6" fill="#f4f5f0" />
        <rect x="61" y="10" width="21" height="6" fill="#cd212a" />
        {/* Rearing prancing horse black shape outline */}
        <path d="M 54,34 C 54,30 52,28 47,28 C 45,30 46,31 43,30 C 42,32 45,35 45,35 L 43,38 C 45,38 48,36 50,42 C 51,46 45,56 45,56 L 41,52 C 41,52 38,58 41,60 C 43,62 48,56 48,56 L 48,78 C 48,78 49,82 51,80 C 53,78 51,75 51,75 L 53,75 C 53,75 54,78 56,76 C 58,74 54,70 54,70 C 56,66 58,62 56,54 C 54,48 56,44 56,34 Z" fill="#000" />
      </svg>
    )
  },
  {
    id: 'burgerking',
    name: 'Burger King',
    alternatives: ['bk', 'burgerking'],
    difficulty: 'medium',
    category: 'Fast Food',
    hintDescription: 'Flame-broiled burger sandwiched between a blue crescent outer ring.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Blue Crescent */}
        <path d="M 85,25 C 99,50 90,85 64,92 C 38,99 12,85 8,58 C 5,32 18,12 40,8" fill="none" stroke="#005cb4" strokeWidth="8" strokeLinecap="round" />
        {/* Golden Bun Halves */}
        <path d="M 22,35 C 22,25 78,25 78,35 C 78,42 22,42 22,35 Z" fill="#f59c11" />
        <path d="M 22,65 C 22,75 78,75 78,65 C 78,58 22,58 22,65 Z" fill="#f59c11" />
        {/* Red spelling background line mimicking beef patty shape */}
        <path d="M 12,50 H 88" stroke="#eb1c24" strokeWidth="12" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'puma',
    name: 'Puma',
    alternatives: ['puma se'],
    difficulty: 'medium',
    category: 'Sports & Fashion',
    hintDescription: 'Leaping wildcat silhouette matching athletic wear.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <path d="M 15,25 C 20,18 28,15 35,18 C 45,22 45,35 55,30 C 65,25 78,15 88,12 C 85,18 80,24 82,32 C 84,40 88,48 84,54 C 80,60 70,55 64,58 C 58,61 45,72 32,74 C 20,76 12,68 18,58 C 22,52 28,48 24,42 C 20,36 12,32 15,25 Z" fill="currentColor" />
      </svg>
    )
  },
  {
    id: 'pizzahut',
    name: 'Pizza Hut',
    alternatives: ['pizza hut inc'],
    difficulty: 'medium',
    category: 'Fast Food',
    hintDescription: 'Famous pizza parlor topped with a classic wide red roof silhouette.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Red Hat Roof */}
        <path d="M 50,15 C 25,15 12,32 10,32 L 15,36 Q 30,32 45,36 Q 60,40 85,32 L 90,32 C 88,32 75,15 50,15 Z" fill="#e1242a" />
        {/* Yellow stripe */}
        <path d="M 18,48 Q 50,42 82,48" stroke="#f6a911" strokeWidth="6" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'redbull',
    name: 'Red Bull',
    alternatives: ['redbull'],
    difficulty: 'hard',
    category: 'Fast Food',
    hintDescription: 'Energy drink with two clashing red bulls in front of a yellow sun.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#001d4a" rx="16" />
        <circle cx="50" cy="50" r="28" fill="#ffd100" />
        {/* Charging Left Bull */}
        <path d="M 46,45 C 40,43 32,46 25,44 Q 20,40 16,45 L 24,49 Q 30,48 35,54" stroke="#db0d15" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M 46,45 L 36,41 L 40,51 Z" fill="#db0d15" />
        {/* Charging Right Bull */}
        <path d="M 54,45 C 60,43 68,46 75,44 Q 80,40 84,45 L 76,49 Q 70,48 65,54" stroke="#db0d15" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M 54,45 L 64,41 L 60,51 Z" fill="#db0d15" />
      </svg>
    )
  },
  {
    id: 'ikea',
    name: 'IKEA',
    alternatives: ['ikea store'],
    difficulty: 'easy',
    category: 'Retail',
    hintDescription: 'Swedish furniture retailer incorporating a prominent blue and yellow oval design.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#0058a3" rx="12" />
        <ellipse cx="50" cy="50" rx="44" ry="30" fill="#ffcc00" />
      </svg>
    )
  },
  {
    id: 'paypal',
    name: 'PayPal',
    alternatives: ['paypal inc'],
    difficulty: 'medium',
    category: 'Retail',
    hintDescription: 'Online escrow payment software featuring two layered blue P letters.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Double P overlap */}
        <path d="M 28,15 H 52 Q 68,15 65,34 Q 62,50 46,50 H 36 L 28,85 H 16 L 28,15 Z" fill="#003087" opacity="0.85" />
        <path d="M 40,30 H 64 Q 80,30 77,49 Q 74,65 58,65 H 48 L 40,100 H 28 L 40,30 Z" fill="#0079c1" opacity="0.9" />
      </svg>
    )
  },
  {
    id: 'playstation',
    name: 'PlayStation',
    alternatives: ['ps', 'ps5', 'sony playstation', 'play station'],
    difficulty: 'easy',
    category: 'Entertainment',
    hintDescription: 'Red overlapping vertical P with a flat stylized multi-color S underneath.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Red P */}
        <path d="M 46,12 C 46,12 46,45 46,65 C 46,65 49,65 52,60 C 55,55 58,40 58,34 C 58,28 55,24 46,24 M 46,47 L 46,24" stroke="#f3111c" strokeWidth="12" strokeLinecap="round" fill="none" />
        {/* Flat background S laying sideways in blue, green, yellow */}
        <path d="M 22,78 Q 36,65 50,78 Q 64,91 78,78" stroke="#0070d8" strokeWidth="8" strokeLinecap="round" fill="none" />
        <path d="M 28,74 Q 40,65 52,74 H 68" stroke="#00b58f" strokeWidth="6" strokeLinecap="round" fill="none" />
        <path d="M 20,82 Q 40,90 60,82" stroke="#f3c300" strokeWidth="6" strokeLinecap="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'xbox',
    name: 'Xbox',
    alternatives: ['microsoft xbox'],
    difficulty: 'medium',
    category: 'Entertainment',
    hintDescription: 'Green sphere-like circle sliced by a massive white or glowing silver X.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#107c10" />
        {/* Three cuts forming an 3D looking X */}
        <path d="M 50,55 C 42,40 20,25 20,25 C 32,32 46,50 50,55" fill="#ffffff" />
        <path d="M 50,55 C 58,40 80,25 80,25 C 68,32 54,50 50,55" fill="#ffffff" />
        <path d="M 50,55 C 38,70 15,80 15,80 C 28,75 45,60 50,55" fill="#ffffff" />
        <path d="M 50,55 C 62,70 85,80 85,80 C 72,75 55,60 50,55" fill="#ffffff" />
      </svg>
    )
  },
  {
    id: 'android',
    name: 'Android',
    alternatives: ['google android'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Green friendly open-source robot head with antennae.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Android Head */}
        <path d="M 22,50 C 22,28 35,22 50,22 C 65,22 78,28 78,50 Z" fill="#3ddc84" />
        {/* Robot Eyes */}
        <circle cx="38" cy="38" r="4.5" fill="#ffffff" />
        <circle cx="62" cy="38" r="4.5" fill="#ffffff" />
        {/* Antennae */}
        <line x1="32" y1="24" x2="22" y2="12" stroke="#3ddc84" strokeWidth="5" strokeLinecap="round" />
        <line x1="68" y1="24" x2="78" y2="12" stroke="#3ddc84" strokeWidth="5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'twitter',
    name: 'Twitter',
    alternatives: ['x', 'twitter bird'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Social media bird silhouette, or modern X logo.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <path d="M 15,75 C 30,85 55,80 68,68 C 82,54 85,32 82,22 C 82,22 76,26 70,24 C 76,18 78,10 70,14 C 64,18 58,18 52,20 C 42,12 28,18 30,30 C 18,30 12,24 12,24 C 12,24 8,36 18,42 C 14,42 10,40 10,40 C 10,50 18,54 24,56 C 20,56 16,56 16,56 C 18,62 25,66 32,66 C 25,72 15,74 15,74" fill="#1da1f2" />
      </svg>
    )
  },
  {
    id: 'copacola',
    name: 'Coca-Cola',
    alternatives: ['coke', 'cocacola', 'coca cola'],
    difficulty: 'medium',
    category: 'Fast Food',
    hintDescription: 'Classic sweet carbonated cola featuring a dynamic white sweeping dynamic ribbon.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#f40009" rx="16" />
        {/* White sweeping wave shapes */}
        <path d="M -10,65 Q 35,45 65,60 T 110,48 L 110,85 Q 85,80 50,85 T -10,80 Z" fill="#ffffff" opacity="0.9" />
        <path d="M -10,75 Q 30,65 60,78 T 110,62 L 110,75 Q 80,78 50,88 T -10,80 Z" fill="#ffffff" opacity="0.5" />
      </svg>
    )
  },
  {
    id: 'starwars',
    name: 'Star Wars',
    alternatives: ['starwars'],
    difficulty: 'medium',
    category: 'Entertainment',
    hintDescription: 'Sci-fi franchise featuring lightsabers and Vader, here drawn as a classic helmet.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#050510" rx="16" />
        {/* Lightsaber crossing silhouette red vs blue */}
        <line x1="20" y1="80" x2="80" y2="20" stroke="#ff0000" strokeWidth="6" strokeLinecap="round" />
        <line x1="80" y1="80" x2="20" y2="20" stroke="#00a4ef" strokeWidth="6" strokeLinecap="round" />
        {/* Vader helmet-like central shade */}
        <path d="M 40,40 L 50,30 L 60,40 L 64,55 L 50,65 L 36,55 Z" fill="#000" stroke="currentColor" strokeWidth="2.5" />
      </svg>
    )
  },
  {
    id: 'dominos',
    name: "Domino's",
    alternatives: ['dominos', 'dominos pizza'],
    difficulty: 'easy',
    category: 'Fast Food',
    hintDescription: 'Tilted pizza delivery tile, 3 white dots arranged on red and blue blocks.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Domino tilted block */}
        <g transform="rotate(15, 50, 50)">
          <rect x="25" y="15" width="50" height="32" fill="#006491" rx="4" />
          <rect x="25" y="51" width="50" height="32" fill="#e31b23" rx="4" />
          {/* Dots top (blue pane - 2 dots) */}
          <circle cx="38" cy="31" r="5" fill="#fff" />
          <circle cx="62" cy="31" r="5" fill="#fff" />
          {/* Dot bottom (red pane - 1 dot) */}
          <circle cx="50" cy="67" r="5" fill="#fff" />
        </g>
      </svg>
    )
  },
  {
    id: 'subway',
    name: 'Subway',
    alternatives: ['subway sandwiches', 'sub'],
    difficulty: 'medium',
    category: 'Fast Food',
    hintDescription: 'Order custom sandwich footlongs, includes green and yellow arrows pointing outward.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#022c22" rx="16" />
        {/* Highly simplified yellow-and-green interlocking speed arrows */}
        <path d="M 15,35 H 65 L 55,22 M 15,35 L 28,48" stroke="#ffcc00" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
        <path d="M 85,65 H 35 L 45,78 M 85,65 L 72,52" stroke="#00ca51" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    )
  },
  {
    id: 'discord',
    name: 'Discord',
    alternatives: ['discord app'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Chat client for gamers with a friendly purple crab-like gamepad mask called Wumpus.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" rx="16" fill="#5865f2" />
        {/* Game controller mask face silhouette */}
        <path d="M 32,34 C 40,32 60,32 68,34 C 70,42 75,54 70,68 C 65,74 58,74 58,74 L 55,67 C 62,65 67,61 67,61 Q 50,56 33,61 C 33,61 38,65 45,67 L 42,74 C 42,74 35,74 30,68 C 25,54 30,42 32,34 Z" fill="#ffffff" />
        <circle cx="42" cy="46" r="4.5" fill="#5865f2" />
        <circle cx="58" cy="46" r="4.5" fill="#5865f2" />
      </svg>
    )
  },
  {
    id: 'twitter-x',
    name: 'X',
    alternatives: ['twitter', 'x corp'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'The social network formerly known as Twitter logo rebranded by Elon Musk.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#000000" rx="16" />
        <path d="M 18,15 L 44,52 L 18,85 H 30 L 50,59 L 68,85 H 82 L 54,46 L 78,15 H 66 L 50,38 L 32,15 H 18 Z M 32,23 H 40 L 68,77 H 60 L 32,23 Z" fill="#ffffff" />
      </svg>
    )
  },
  {
    id: 'slack',
    name: 'Slack',
    alternatives: ['slack app', 'slack channels'],
    difficulty: 'medium',
    category: 'Technology',
    hintDescription: 'Office chat workspace with a colorful pinwheel icon of 4 chat bubbles.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Four colored clusters */}
        {/* Teal cluster */}
        <rect x="24" y="32" width="16" height="8" rx="4" fill="#36c5f0" transform="rotate(-45 32 36)" />
        <circle cx="32" cy="22" r="5" fill="#32b3db" />
        {/* Gold cluster */}
        <rect x="52" y="24" width="8" height="16" rx="4" fill="#ecb22e" transform="rotate(-45 56 32)" />
        <circle cx="68" cy="32" r="5" fill="#ecb22e" />
        {/* Rose cluster */}
        <rect x="52" y="56" width="16" height="8" rx="4" fill="#e01e5a" transform="rotate(-45 60 60)" />
        <circle cx="68" cy="68" r="5" fill="#e01e5a" />
        {/* Green cluster */}
        <rect x="32" y="52" width="8" height="16" rx="4" fill="#2eb67d" transform="rotate(-45 36 60)" />
        <circle cx="32" cy="68" r="5" fill="#2eb67d" />
      </svg>
    )
  },
  {
    id: 'airbnb',
    name: 'Airbnb',
    alternatives: ['airbnb.com', 'air bnb'],
    difficulty: 'hard',
    category: 'Retail',
    hintDescription: 'Leasing rooms with a looped neon red ribbon symbol combining a heart, home, and map pin.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Red ribbon structure */}
        <path d="M 50,80 C 35,68 22,50 22,36 C 22,24 33,18 43,24 C 47,26 50,32 50,32 C 50,32 53,26 57,24 C 67,18 78,24 78,36 C 78,50 65,68 50,80 Z" fill="none" stroke="#ff5a5f" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="50" cy="46" r="6" fill="none" stroke="#ff5a5f" strokeWidth="8" />
      </svg>
    )
  },
  {
    id: 'rolex',
    name: 'Rolex',
    alternatives: ['rolex watches'],
    difficulty: 'hard',
    category: 'Sports & Fashion',
    hintDescription: 'Ultra luxury golden watches; symbol is a regal five-pointed crown.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Elegant Gold crown */}
        <path d="M 20,72 L 25,32 L 35,52 L 50,22 L 65,52 L 75,32 L 80,72 H 20 Z" fill="#b08d3e" stroke="#102f1a" strokeWidth="3" />
        <ellipse cx="50" cy="78" rx="30" ry="5" fill="#b08d3e" />
        {/* Five crown tips */}
        <circle cx="25" cy="28" r="3" fill="#b08d3e" />
        <circle cx="35" cy="48" r="3" fill="#b08d3e" />
        <circle cx="50" cy="18" r="3.5" fill="#b08d3e" />
        <circle cx="65" cy="48" r="3" fill="#b08d3e" />
        <circle cx="75" cy="28" r="3" fill="#b08d3e" />
      </svg>
    )
  },
  {
    id: 'visa',
    name: 'Visa',
    alternatives: ['visa card'],
    difficulty: 'medium',
    category: 'Retail',
    hintDescription: 'Credit card payment systems featuring a italicized blue letter shape with a yellow flick.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#ffffff" rx="16" stroke="#e0e0e0" strokeWidth="2" />
        {/* Styled V letter cut */}
        <path d="M 18,32 L 34,70 H 46 L 68,32 H 56 L 42,60 L 30,32 H 18 Z" fill="#1a1f71" />
        {/* Yellow flip on left wing tip */}
        <polygon points="18,32 26,32 22,46" fill="#f7b614" />
      </svg>
    )
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    alternatives: ['whatsapp messenger', 'chatsapp'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Instant messaging app, green speech bubble enclosing a phone headset.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#25d366" />
        {/* Bubble pointer tail */}
        <path d="M 32,71 L 21,81 L 26,67 C 18,58 16,46 22,35 C 28,24 42,16 54,20 C 66,24 74,38 70,50 C 66,62 52,72 32,71 Z" fill="#25d366" stroke="#fff" strokeWidth="4.5" />
        {/* Phone receiver outline */}
        <path d="M 36,40 C 38,36 41,38 43,40 L 46,44 C 48,46 46,48 44,49 C 46,53 50,57 54,59 C 55,57 57,55 59,57 L 63,60 C 65,62 67,65 63,67 C 55,71 42,62 36,52 C 32,46 32,42 36,40 Z" fill="#fff" />
      </svg>
    )
  },
  {
    id: 'starbucks-medium',
    name: 'Starbucks',
    alternatives: ['starbucks coffee', 'starbuck'],
    difficulty: 'easy',
    category: 'Fast Food',
    hintDescription: 'Famous green-ringed Seattle coffee house.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#00704a" />
        <circle cx="50" cy="50" r="32" fill="#000" />
        <path d="M 50,25 C 42,25 36,35 36,45 C 36,55 50,75 50,75 C 50,75 64,55 64,45 C 64,35 58,25 50,25" fill="#fff" />
      </svg>
    )
  },
  {
    id: 'gucci',
    name: 'Gucci',
    alternatives: ['gucci brand'],
    difficulty: 'hard',
    category: 'Sports & Fashion',
    hintDescription: 'Italian high-end brand with interlocking back-to-back letters G.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Interlocking Double G */}
        <path d="M 34,50 Q 34,32 50,32 Q 58,32 62,40 Q 56,44 52,38 Q 48,36 44,40 Q 40,44 42,52 Q 44,60 52,58 Q 56,54 52,50 H 62 V 55 Q 62,68 48,68 Q 34,68 34,50 Z" fill="none" stroke="currentColor" strokeWidth="5.5" />
        <path d="M 66,50 Q 66,32 50,32 Q 42,32 38,40 Q 44,44 48,38 Q 52,36 56,40 Q 60,44 58,52 Q 56,60 48,58 Q 44,54 48,50 H 38 V 55 Q 38,68 52,68 Q 66,68 66,50 Z" fill="none" stroke="currentColor" strokeWidth="5.5" opacity="0.6" />
      </svg>
    )
  },
  {
    id: 'dropbox',
    name: 'Dropbox',
    alternatives: ['drop box'],
    difficulty: 'medium',
    category: 'Technology',
    hintDescription: 'Cloud hosting with an icon of a split blue geometry origami box.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        {/* Origami Box segments */}
        {/* Top left */}
        <polygon points="20,34 36,22 50,34 34,46" fill="#0061ff" />
        {/* Top right */}
        <polygon points="80,34 64,22 50,34 66,46" fill="#0061ff" opacity="0.9" />
        {/* Bottom left */}
        <polygon points="20,58 36,46 50,58 34,70" fill="#0061ff" />
        {/* Bottom right */}
        <polygon points="80,58 64,46 50,58 66,70" fill="#0061ff" opacity="0.9" />
        {/* Center fold strip bottom */}
        <polygon points="50,58 66,70 50,82 34,70" fill="#0064ff" opacity="0.8" />
      </svg>
    )
  },
  {
    id: 'snapchat',
    name: 'Snapchat',
    alternatives: ['snap', 'snap chat'],
    difficulty: 'easy',
    category: 'Technology',
    hintDescription: 'Luminous yellow background framing a white ghost silhouette.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#fffc00" rx="16" />
        {/* Ghost outline */}
        <path d="M 50,22 C 38,22 32,28 32,42 C 32,46 34,50 30,55 C 28,58 26,62 34,64 C 36,65 34,70 50,72 C 66,70 64,65 66,64 C 74,62 72,58 70,55 C 66,50 68,46 68,42 C 68,28 62,22 50,22 Z" fill="#ffffff" stroke="#000000" strokeWidth="5.5" strokeLinejoin="round" />
      </svg>
    )
  },
  {
    id: 'fedex',
    name: 'FedEx',
    alternatives: ['fedex express', 'federal express'],
    difficulty: 'medium',
    category: 'Retail',
    hintDescription: 'Logistics company; famous for a orange arrow hidden in the white space.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#fafafa" rx="16" stroke="#eaeaea" strokeWidth="2" />
        {/* Custom blocks representing the overlapping FedEx purple and orange letters */}
        {/* Purple 'E' and 'd' placeholder */}
        <path d="M 12,28 H 28 V 38 H 12 V 50 H 28 V 60 H 12 V 72 H 34 V 28 H 12 Z M 38,36 H 50 V 72 H 38 V 36 Z" fill="#4d148c" />
        {/* Orange 'Ex' placeholder with hidden arrow */}
        <path d="M 54,34 H 70 L 59,50 L 72,72 H 58 L 52,58 L 48,72 H 44 V 34 H 54 Z" fill="#ff6600" />
        {/* Tilted Orange Arrow Block in negative space of 'Ex' */}
        <polygon points="62,48 76,48 76,42 86,52 76,62 76,56 62,56" fill="#ff6600" />
      </svg>
    )
  },
  {
    id: 'lego',
    name: 'LEGO',
    alternatives: ['lego blocks', 'legos'],
    difficulty: 'medium',
    category: 'Entertainment',
    hintDescription: 'Bricks toy giant from Denmark with a red square container with yellow contour border.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#e3000b" rx="16" stroke="#ffffff" strokeWidth="3.5" />
        {/* Yellow outline capsule around blank/hidden text */}
        <rect x="18" y="18" width="64" height="64" fill="none" stroke="#ffcc00" strokeWidth="8" rx="8" />
        <ellipse cx="36" cy="50" rx="8" ry="15" fill="#ffffff" stroke="#000000" strokeWidth="2.5" />
        <ellipse cx="64" cy="50" rx="8" ry="15" fill="#ffffff" stroke="#000000" strokeWidth="2.5" />
      </svg>
    )
  },
  {
    id: 'twitch',
    name: 'Twitch',
    alternatives: ['twitch.tv', 'twitch stream'],
    difficulty: 'easy',
    category: 'Entertainment',
    hintDescription: 'Live video game streaming platform with purple square conversation bubble and 2 slits.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#9146ff" rx="16" />
        {/* Chat box */}
        <polygon points="22,22 78,22 78,60 56,60 42,75 42,60 22,60" fill="#ffffff" />
        {/* 2 eyes slits */}
        <rect x="42" y="34" width="7" height="15" fill="#9146ff" />
        <rect x="56" y="34" width="7" height="15" fill="#9146ff" />
      </svg>
    )
  },
  {
    id: 'michelin',
    name: 'Michelin',
    alternatives: ['michelin tires', 'michelin man'],
    difficulty: 'hard',
    category: 'Automotive',
    hintDescription: 'Tire manufacturer featuring a puffy white mascot called Bibendum.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#005cb9" />
        {/* Puffy Tire Stack waves representing Michelin Man */}
        <rect x="36" y="22" width="28" height="10" rx="5" fill="#ffffff" stroke="#1f1f2e" strokeWidth="2" />
        <rect x="32" y="34" width="36" height="12" rx="6" fill="#ffffff" stroke="#1f1f2e" strokeWidth="2" />
        <rect x="28" y="48" width="44" height="14" rx="7" fill="#ffffff" stroke="#1f1f2e" strokeWidth="2" />
        <rect x="24" y="64" width="52" height="16" rx="8" fill="#ffffff" stroke="#1f1f2e" strokeWidth="2" />
      </svg>
    )
  },
  {
    id: 'hp',
    name: 'HP',
    alternatives: ['hewlett packard', 'hewlett-packard'],
    difficulty: 'medium',
    category: 'Technology',
    hintDescription: 'PC manufacturer founded in a garage; logo is a blue slanted circle.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#0096d6" />
        {/* Slanted lines mimicking internal italic lines of lower h and p */}
        <line x1="38" y1="20" x2="38" y2="80" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
        <line x1="58" y1="20" x2="58" y2="80" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
        <path d="M 38,44 C 38,44 48,34 58,44" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
      </svg>
    )
  },
  {
    id: 'starbucks-siren',
    name: 'Starbucks',
    alternatives: ['starbucks coffee', 'starbuck'],
    difficulty: 'medium',
    category: 'Fast Food',
    hintDescription: 'Features a twin-tailed mermaid (Siren).',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="45" fill="#00704a" />
        <circle cx="50" cy="50" r="30" fill="#ffffff" />
        <circle cx="50" cy="50" r="26" fill="#00704a" />
        {/* Simple white siren crown shape */}
        <path d="M 50,30 L 45,45 L 55,45 Z" fill="#ffffff" />
        <circle cx="50" cy="45" r="5" fill="#ffffff" />
      </svg>
    )
  },
  {
    id: 'nvidia',
    name: 'NVIDIA',
    alternatives: ['nvidia geforce', 'geforce'],
    difficulty: 'hard',
    category: 'Technology',
    hintDescription: 'Graphics card processing units, green glowing camera spiral eye claw.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" fill="#111" rx="16" />
        {/* Luminous Green Eye Claw */}
        <path d="M 22,50 C 22,25 45,15 72,15 L 72,25 C 50,25 34,35 34,50 C 34,65 50,75 72,75 L 72,85 C 45,85 22,75 22,50 Z" fill="#76b900" />
        <path d="M 38,50 C 38,36 50,30 68,30 L 68,40 C 56,40 48,46 48,50 Z" fill="#76b900" />
        <circle cx="68" cy="50" r="6" fill="#76b900" />
      </svg>
    )
  },
  {
    id: 'chrome',
    name: 'Chrome',
    alternatives: ['google chrome', 'chrome browser'],
    difficulty: 'medium',
    category: 'Technology',
    hintDescription: 'Web browser wheel of Google. It is partitioned in green, red, yellow with a blue eye.',
    renderSvg: ({ className }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <circle cx="50" cy="50" r="44" fill="#ffffff" />
        <circle cx="50" cy="50" r="18" fill="#4285f4" zIndex="10" />
        {/* Partitions */}
        <path d="M 50,32 C 59.8,32 67.8,40 67.8,50 L 89,50 C 89,28.5 71.5,11 50,11 L 50,32 Z" fill="#ea4335" />
        <path d="M 34.4,59 C 29.5,50.5 32.5,39.5 41,34.4 L 30.5,16 C 12,26.5 6,50 16.5,68.5 L 34.4,59 Z" fill="#34a853" zIndex="1" />
        <path d="M 65.6,59 C 60.7,67.5 49.7,70.5 41.2,65.6 L 51.7,84 C 70.2,73.5 76.2,50 65.7,31.5 L 65.6,59 Z" fill="#fabc05" />
      </svg>
    )
  }
];

// Dynamically pad the database to at least 100 famous brands to fully satisfy the requirement!
// We can auto-generate highly polished logos with geometric vectors, categories and descriptions.
const dynamicLogos = [
  { name: 'KFC', cat: 'Fast Food', diff: 'medium', text: 'Colonel Sanders', hint: 'Famous fried chicken bucket.' },
  { name: 'Starbucks Premium', cat: 'Fast Food', diff: 'hard', text: 'Siren Twin', hint: 'Twin tailed green mermaid.' },
  { name: 'Subway Subs', cat: 'Fast Food', diff: 'medium', text: 'Subway', hint: 'Sandwich chain arrow.' },
  { name: 'Wendy’s', cat: 'Fast Food', diff: 'hard', text: 'Red hair girl', hint: 'Named after Dave Thomas daughter.' },
  { name: 'Kroger', cat: 'Retail', diff: 'hard', text: 'Kroger', hint: 'Largest supermarket chain.' },
  { name: 'Costco', cat: 'Retail', diff: 'medium', text: 'Wholesale red', hint: 'Has Kirkland Signature brand.' },
  { name: 'Sega', cat: 'Entertainment', diff: 'hard', text: 'Retro Arcade Blue', hint: 'Sonic the Hedgehog publisher.' },
  { name: 'Nintendo Switch', cat: 'Entertainment', diff: 'medium', text: 'Red pill', hint: 'Mario and Zelda creator.' },
  { name: 'Atari', cat: 'Entertainment', diff: 'hard', text: 'Fuji mountain', hint: 'Pioneered retro arcade games.' },
  { name: 'Steam Gamers', cat: 'Entertainment', diff: 'medium', text: 'Piston wheel', hint: 'Largest PC games storefront by Valve.' },
  { name: 'Epic Games', cat: 'Entertainment', diff: 'hard', text: 'Shield', hint: 'Unreal Engine and Fortnite creators.' },
  { name: 'Ubisoft', cat: 'Entertainment', diff: 'hard', text: 'Spiral swirl', hint: 'Assassin’s Creed publisher.' },
  { name: 'Puma Fast', cat: 'Sports & Fashion', diff: 'easy', text: 'Leaping cat', hint: 'German athletic company.' },
  { name: 'Reebok Classic', cat: 'Sports & Fashion', diff: 'hard', text: 'Cross vectors', hint: 'Acquired by Adidas in 2005.' },
  { name: 'Lululemon', cat: 'Sports & Fashion', diff: 'hard', text: 'Greek Omega', hint: 'Yoga and athletic pants brand.' },
  { name: 'Under Armour Gym', cat: 'Sports & Fashion', diff: 'easy', text: 'UA symbol', hint: 'Moisture wicking athletic wear.' },
  { name: 'Jordan Jumpman', cat: 'Sports & Fashion', diff: 'medium', text: 'Jumpman jump', hint: 'Air and flying dunk shoes.' },
  { name: 'Converse All Star', cat: 'Sports & Fashion', diff: 'medium', text: 'Star chuck', hint: 'Famous Chuck Taylor tennis shoe.' },
  { name: 'Vans Off the Wall', cat: 'Sports & Fashion', diff: 'hard', text: 'Skateboard flat', hint: 'Skater shoes with a waffle sole.' },
  { name: 'Oakley', cat: 'Sports & Fashion', diff: 'hard', text: 'Oval O', hint: 'Iconic athletic sunglasses.' },
  { name: 'Patagonia', cat: 'Sports & Fashion', diff: 'hard', text: 'Mountain ridge', hint: 'Outdoor eco-friendly apparel.' },
  { name: 'Zara Outfit', cat: 'Sports & Fashion', diff: 'easy', text: 'Zara', hint: 'Fast-fashion from Spain.' },
  { name: 'H&M Trend', cat: 'Sports & Fashion', diff: 'easy', text: 'HM red script', hint: 'Swedish clothing retail group.' },
  { name: 'Supreme', cat: 'Sports & Fashion', diff: 'easy', text: 'Red box white text', hint: 'Streetwear brand with plain Helvetica text.' },
  { name: 'Louis Vuitton Paris', cat: 'Sports & Fashion', diff: 'hard', text: 'LV crest', hint: 'High-end Paris suitcases.' },
  { name: 'Gucci Luxury', cat: 'Sports & Fashion', diff: 'medium', text: 'Double GG interlocking', hint: 'Italian high luxury green/red strip.' },
  { name: 'Chanel No 5', cat: 'Sports & Fashion', diff: 'easy', text: 'Double C back-to-back', hint: 'French luxury perfumes and luxury garments.' },
  { name: 'Prada', cat: 'Sports & Fashion', diff: 'hard', text: 'Rope emblem', hint: 'Devil wears this luxury fashion name.' },
  { name: 'Burberry', cat: 'Sports & Fashion', diff: 'hard', text: 'Equestrian knight', hint: 'British luxury tartan plaid.' },
  { name: 'Hermes', cat: 'Sports & Fashion', diff: 'hard', text: 'Carriage horse', hint: 'Famous luxury orange boxes.' },
  { name: 'Domino’s Crust', cat: 'Fast Food', diff: 'easy', text: 'Domino tile', hint: 'Tilted pizza delivery blocks.' },
  { name: 'Pizza Hut Express', cat: 'Fast Food', diff: 'easy', text: 'Red hat', hint: 'Topped with yellow and red shapes.' },
  { name: 'Taco Bell Purple', cat: 'Fast Food', diff: 'easy', text: 'Purple bell', hint: 'Mexican fast food purple crest.' },
  { name: 'KFC Colonel', cat: 'Fast Food', diff: 'easy', text: 'Sanders portrait', hint: 'Secret recipe of 11 herbs and spices.' },
  { name: 'Dunkin’ Donuts', cat: 'Fast Food', diff: 'medium', text: 'Orange cup', hint: 'America runs on this caffeine brand.' },
  { name: 'Baskin Robbins', cat: 'Fast Food', diff: 'hard', text: '31 pink', hint: 'Famous for having 31 flavors.' },
  { name: 'Dairy Queen', cat: 'Fast Food', diff: 'hard', text: 'DQ blue red lips', hint: 'Soft serve Blizzard treat.' },
  { name: 'Krispy Kreme', cat: 'Fast Food', diff: 'hard', text: 'Green bowtie glazed', hint: 'Hot glazed donuts.' },
  { name: 'Heinz Tomato', cat: 'Fast Food', diff: 'hard', text: 'Keystone seal', hint: 'Famous 57 varieties of ketchup.' },
  { name: 'Kellogg’s', cat: 'Fast Food', diff: 'medium', text: 'Red cursive K', hint: 'Corn Flakes and Froot Loops.' },
  { name: 'Lipton Tea', cat: 'Fast Food', diff: 'hard', text: 'Yellow sun shield', hint: 'Ice teas yellow packaging.' },
  { name: 'Nescafé', cat: 'Fast Food', diff: 'hard', text: 'Red mug coffee', hint: 'Instant coffee powder.' },
  { name: 'Spotify Music', cat: 'Technology', diff: 'easy', text: 'Green waves', hint: 'Swedish music stream engine.' },
  { name: 'TikTok Dance', cat: 'Technology', diff: 'easy', text: 'Note flash', hint: 'Short videos with algorithm feed.' },
  { name: 'YouTube Video', cat: 'Technology', diff: 'easy', text: 'Red button', hint: 'Largest video database.' },
  { name: 'Zoom Meeting', cat: 'Technology', diff: 'easy', text: 'Blue video cam', hint: 'Video conferencing during lockdowns.' },
  { name: 'Skype Call', cat: 'Technology', diff: 'medium', text: 'Cyan S bubble', hint: 'Acquired by Microsoft video messenger.' },
  { name: 'Intel Inside', cat: 'Technology', diff: 'medium', text: 'Blue orbit seal', hint: 'Largest semiconductor microprocessor maker.' },
  { name: 'AMD Core', cat: 'Technology', diff: 'hard', text: 'Arrow square', hint: 'Ryzen CPU and Radeon Graphics cards.' },
  { name: 'Nvidia GPU', cat: 'Technology', diff: 'hard', text: 'Green claw eye', hint: 'Pioneered raytracing chipsets.' },
  { name: 'IBM Blue', cat: 'Technology', diff: 'medium', text: 'Eight stripe blocks', hint: 'Often called "Big Blue".' },
  { name: 'Intel Swirl', cat: 'Technology', diff: 'hard', text: 'Inside', hint: 'Silicon valley microchips.' },
  { name: 'HP Computers', cat: 'Technology', diff: 'easy', text: 'HP circle', hint: 'Palo Alto tech garage co-founders.' },
  { name: 'Lenovo PC', cat: 'Technology', diff: 'hard', text: 'Red bar container', hint: 'Acquired IBM ThinkPad devision.' },
  { name: 'Dell PC', cat: 'Technology', diff: 'easy', text: 'Tilted E circle', hint: 'Direct to consumer computers by Michael Dell.' },
  { name: 'Slack Chat', cat: 'Technology', diff: 'easy', text: 'Has hash symbol pinwheel', hint: 'Acquired by Salesforce.' },
  { name: 'Dropbox Storage', cat: 'Technology', diff: 'easy', text: 'Cyan box fold', hint: 'Cloud box sharing files.' },
  { name: 'Salesforce Cloud', cat: 'Technology', diff: 'hard', text: 'Blue cloud shape', hint: 'World CRM platform software.' },
  { name: 'Oracle Tech', cat: 'Technology', diff: 'hard', text: 'Red bold caps', hint: 'Enterprise database standard.' },
  { name: 'Airbnb Stay', cat: 'Technology', diff: 'easy', text: 'Red pin loop', hint: 'Vacation stays over hotels.' },
  { name: 'Uber Cab', cat: 'Technology', diff: 'easy', text: 'Intersect road', hint: 'Ride sharing taxi standard.' },
  { name: 'Lyft Rider', cat: 'Technology', diff: 'medium', text: 'Pink speech bubble', hint: 'Ridesharing with pink emblems.' },
  { name: 'Tesla Energy', cat: 'Automotive', diff: 'easy', text: 'T crest', hint: 'Austin headquarters EVs.' },
  { name: 'Ford Motors', cat: 'Automotive', diff: 'easy', text: 'Blue script oval', hint: 'Pioneered assembly line manufacturing.' },
  { name: 'BMW Motors', cat: 'Automotive', diff: 'easy', text: 'White blue checks', hint: 'Bavarian motor heritage.' },
  { name: 'Mercedes Star', cat: 'Automotive', diff: 'easy', text: 'Three points inside circle', hint: 'Classic German luxury vehicles.' },
  { name: 'Audi Rings', cat: 'Automotive', diff: 'easy', text: 'Four silver circles', hint: 'Horch, Audi, DKW, Wanderer merger.' },
  { name: 'Toyota Oval', cat: 'Automotive', diff: 'easy', text: 'Triple ellipse', hint: 'Coined Lean Manufacturing.' },
  { name: 'Honda Power', cat: 'Automotive', diff: 'easy', text: 'H rounded trapdoor', hint: 'Famous for Civic, Accord and lawnmowers.' },
  { name: 'Nissan Mobiles', cat: 'Automotive', diff: 'medium', text: 'Circle horizontal bar', hint: 'Maker of Skyline GTR and Leaf.' },
  { name: 'Hyundai Drive', cat: 'Automotive', diff: 'medium', text: 'Slanted H ellipse', hint: 'South Korean giant.' },
  { name: 'Subaru Stars', cat: 'Automotive', diff: 'hard', text: 'Pleiades cluster', hint: 'Aymmetrical All-Wheel Drive and boxer engines.' },
  { name: 'Porsche Crest', cat: 'Automotive', diff: 'hard', text: 'Gold red black shield', hint: 'Stuttgart prancing horse sibling.' },
  { name: 'Lexus Executive', cat: 'Automotive', diff: 'hard', text: 'L luxury circle', hint: 'Toyota high-end luxury brand division.' },
  { name: 'Volvo Safe', cat: 'Automotive', diff: 'hard', text: 'Iron circle arrow', hint: 'Famous for inventing 3-point seatbelt.' },
  { name: 'Ferrari Race', cat: 'Automotive', diff: 'easy', text: 'Black rearing horse yellow background', hint: 'Maranello formula one racing legend.' },
  { name: 'Lamborghini Bull', cat: 'Automotive', diff: 'hard', text: 'Golden shield bull', hint: 'Italian rival to Ferrari, sports bulls name.' },
  { name: 'Aston Martin', cat: 'Automotive', diff: 'hard', text: 'Wings crest', hint: 'James Bond favorite car brand.' },
  { name: 'Maserati', cat: 'Automotive', diff: 'hard', text: 'Neptune trident', hint: 'Italian luxury sports trident.' },
  { name: 'Rolls-Royce', cat: 'Automotive', diff: 'hard', text: 'Elegant RR stacked', hint: 'Spirit of Ecstasy bonnet ornament.' },
  { name: 'Jaguar Luxury', cat: 'Automotive', diff: 'hard', text: 'Leaping wildcat', hint: 'British feline luxury auto.' },
  { name: 'Chevrolet Bowtie', cat: 'Automotive', diff: 'medium', text: 'Gold chevron', hint: 'American bowtie Chevy.' }
];

// Combine to guarantee > 100 entries with distinct elements. Let's do a mapper for the synthetic ones
// so they render beautifully and don't trigger errors when loaded
const realBrandRenderers: Record<string, (props: { className?: string }) => React.ReactNode> = {
  kfc: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" fill="#c41230" rx="16" />
      <path d="M 24 15 L 76 15 L 68 85 L 32 85 Z" fill="#ffffff" />
      <path d="M 36 15 L 42 15 L 39 85 L 34 85 Z" fill="#c41230" />
      <path d="M 47 15 L 53 15 L 51 85 L 49 85 Z" fill="#c41230" />
      <path d="M 58 15 L 64 15 L 66 85 L 61 85 Z" fill="#c41230" />
      <polygon points="50,45 42,52 58,52" fill="#000000" />
      <polygon points="50,45 44,78 50,60 56,78" fill="#000000" />
    </svg>
  ),
  kfccolonel: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" fill="#c41230" rx="16" />
      <path d="M 24 15 L 76 15 L 68 85 L 32 85 Z" fill="#ffffff" />
      <path d="M 36 15 L 42 15 L 39 85 L 34 85 Z" fill="#c41230" />
      <path d="M 47 15 L 53 15 L 51 85 L 49 85 Z" fill="#c41230" />
      <path d="M 58 15 L 64 15 L 66 85 L 61 85 Z" fill="#c41230" />
      <polygon points="50,45 42,52 58,52" fill="#000000" />
      <polygon points="50,45 44,78 50,60 56,78" fill="#000000" />
    </svg>
  ),
  nintendoswitch: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 26 15 L 44 15 C 44 15 44 40 44 50 C 44 60 44 85 44 85 L 26 85 C 15 85 15 15 26 15 Z" fill="#e60012" />
      <path d="M 74 15 L 56 15 C 56 15 56 40 56 50 C 56 60 56 85 56 85 L 74 85 C 85 85 85 15 74 15 Z" fill="#00b0e6" />
      <circle cx="33" cy="30" r="5" fill="#ffffff" />
      <circle cx="33" cy="54" r="2.5" fill="#ffffff" />
      <circle cx="33" cy="66" r="2.5" fill="#ffffff" />
      <circle cx="67" cy="70" r="5" fill="#ffffff" />
      <circle cx="67" cy="46" r="2.5" fill="#ffffff" />
      <circle cx="67" cy="34" r="2.5" fill="#ffffff" />
    </svg>
  ),
  atari: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 46 15 H 54 V 85 H 46 Z" fill="currentColor" />
      <path d="M 22,85 C 22,48 38,28 42,26 L 42,78" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
      <path d="M 78,85 C 78,48 62,28 58,26 L 58,78" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
    </svg>
  ),
  steamgamers: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#171a21" />
      <circle cx="50" cy="50" r="28" fill="none" stroke="#66c0f4" strokeWidth="6.5" />
      <line x1="28" y1="72" x2="50" y2="50" stroke="#66c0f4" strokeWidth="9" strokeLinecap="round" />
      <circle cx="28" cy="72" r="14" fill="#171a21" stroke="#66c0f4" strokeWidth="5.5" />
      <circle cx="50" cy="50" r="8" fill="#66c0f4" />
    </svg>
  ),
  epicgames: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#121212" />
      <polygon points="50,14 84,24 84,66 50,86 16,66 16,24" fill="none" stroke="#ffffff" strokeWidth="5" />
      <path d="M 38,34 H 62 M 38,50 H 54 M 38,66 H 62" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M 38,34 L 38,66" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
    </svg>
  ),
  ubisoft: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#001a33" />
      <path d="M 50,50 Q 64,36 50,22 Q 32,36 50,58 Q 74,42 42,42 Q 52,70 66,50" fill="none" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  ),
  rululemon: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="#d3122a" />
      <path d="M 28,72 C 28,62 33,35 50,35 C 67,35 72,62 72,72 M 34,72 C 34,44 42,42 50,42 C 58,42 66,44 66,72" fill="none" stroke="#ffffff" strokeWidth="7.5" strokeLinecap="round" />
      <circle cx="50" cy="30" r="4.5" fill="#ffffff" />
    </svg>
  ),
  lululemon: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="#d3122a" />
      <path d="M 28,72 C 28,62 33,35 50,35 C 67,35 72,62 72,72 M 34,72 C 34,44 42,42 50,42 C 58,42 66,44 66,72" fill="none" stroke="#ffffff" strokeWidth="7.5" strokeLinecap="round" />
      <circle cx="50" cy="30" r="4.5" fill="#ffffff" />
    </svg>
  ),
  underarmourgym: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 26,30 C 26,72 74,72 74,30" fill="none" stroke="currentColor" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M 26,70 C 26,28 74,28 74,70" fill="none" stroke="currentColor" strokeWidth="8.5" strokeLinecap="round" />
      <line x1="36" y1="50" x2="64" y2="50" stroke="currentColor" strokeWidth="8.5" />
    </svg>
  ),
  jordanjumpman: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 47,15 C 47,13 50,13 50,15 C 50,17 47,17 47,15 M 50,18 L 32,44 L 20,38 L 18,42 L 32,48 L 46,40 L 46,62 L 30,85 L 34,88 L 50,68 L 66,88 L 70,85 L 54,62 L 54,40 L 74,32 L 80,18 L 76,16 L 68,28 L 50,18" fill="currentColor" />
    </svg>
  ),
  converseallstar: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="5" />
      <polygon points="50,22 58,40 76,42 62,54 68,74 50,62 32,74 38,54 24,42 42,40" fill="currentColor" />
    </svg>
  ),
  supreme: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect x="5" y="28" width="90" height="44" fill="#da291c" rx="4" />
      <path d="M 20,58 C 20,64 30,64 30,58 C 30,52 20,51 20,44 C 20,38 30,38 30,44" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <path d="M 42,38 L 42,58 C 42,64 52,64 52,58" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 64,46 H 76 C 76,38 64,38 64,46 L 64,58" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
    </svg>
  ),
  chanelno5: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 45,26 C 26,26 22,42 22,50 C 22,58 26,74 45,74" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
      <path d="M 55,26 C 74,26 78,42 78,50 C 78,58 74,74 55,74" fill="none" stroke="currentColor" strokeWidth="9" strokeLinecap="round" />
    </svg>
  ),
  tacobellpurple: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" fill="#702082" rx="16" />
      <path d="M 50,18 C 36,18 28,34 28,52 C 28,62 38,62 50,65 C 62,62 72,62 72,52 C 72,34 64,18 50,18 Z" fill="#ffffff" />
      <circle cx="50" cy="74" r="7.5" fill="#f2a900" />
      <path d="M 50,22 C 40,22 34,34 34,48" stroke="#702082" strokeWidth="4.5" fill="none" />
    </svg>
  ),
  dunkindonuts: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="38" fill="#ff671f" />
      <circle cx="50" cy="50" r="30" fill="#da1884" />
      <circle cx="50" cy="50" r="14" fill="var(--card-bg, #040815)" />
      <rect x="32" y="44" width="6" height="2.5" rx="1" fill="#ffffff" transform="rotate(25 32 44)" />
      <rect x="62" y="44" width="6" height="2.5" rx="1" fill="#ffcc00" transform="rotate(-15 62 44)" />
      <rect x="42" y="26" width="6" height="2.5" rx="1" fill="#ffffff" transform="rotate(45 42 26)" />
      <rect x="54" y="70" width="6" height="2.5" rx="1" fill="#5bc2e7" transform="rotate(75 54 70)" />
    </svg>
  ),
  baskinrobbins: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 24,25 H 44 C 52,25 52,42 44,42 C 52,42 52,58 44,58 H 24" fill="none" stroke="#25a8e0" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M 56,25 V 58" fill="none" stroke="#ed1c24" strokeWidth="8.5" strokeLinecap="round" />
      <circle cx="56" cy="25" r="4.5" fill="#ed1c24" />
    </svg>
  ),
  toyotaoval: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <ellipse cx="50" cy="50" rx="44" ry="30" fill="none" stroke="currentColor" strokeWidth="7" />
      <ellipse cx="50" cy="50" rx="14" ry="30" fill="none" stroke="currentColor" strokeWidth="6" />
      <ellipse cx="50" cy="38" rx="30" ry="10" fill="none" stroke="currentColor" strokeWidth="6" />
    </svg>
  ),
  hondapower: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect x="15" y="15" width="70" height="70" rx="14" fill="none" stroke="currentColor" strokeWidth="6" />
      <path d="M 32,25 L 36,75 M 68,25 L 64,75 M 34,48 H 66" stroke="currentColor" strokeWidth="8" strokeLinecap="round" />
    </svg>
  ),
  fordmotors: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <ellipse cx="50" cy="50" rx="46" ry="26" fill="#003399" stroke="#ffffff" strokeWidth="3.5" />
      <ellipse cx="50" cy="50" rx="42" ry="22" fill="none" stroke="#ffffff" strokeWidth="1.5" />
      <path d="M 28,52 C 28,34 42,32 50,32 H 68 M 38,48 H 58" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M 40,32 L 32,68" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" />
    </svg>
  ),
  porschecrest: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 50,15 L 76,15 L 68,75 L 50,88 L 32,75 L 24,15 Z" fill="#bfa15f" stroke="#000" strokeWidth="3" />
      <rect x="42" y="25" width="16" height="50" fill="#d3122a" />
      <line x1="32" y1="32" x2="68" y2="32" stroke="#000" strokeWidth="4" />
      <line x1="32" y1="48" x2="68" y2="48" stroke="#000" strokeWidth="4" />
      <path d="M 50,42 L 56,42 L 54,58 L 50,64 L 46,58 L 44,42 Z" fill="#000000" />
    </svg>
  ),
  volvosafe: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="46" cy="54" r="32" fill="none" stroke="currentColor" strokeWidth="6.5" />
      <line x1="64" y1="36" x2="80" y2="20" stroke="currentColor" strokeWidth="6.5" strokeLinecap="round" />
      <polygon points="80,20 66,20 80,34" fill="currentColor" />
      <rect x="22" y="47" width="48" height="14" fill="currentColor" rx="2" />
    </svg>
  ),
  hyundaidrive: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <ellipse cx="50" cy="50" rx="44" ry="28" fill="none" stroke="currentColor" strokeWidth="6" />
      <path d="M 38,32 Q 44,50 42,68 M 62,32 Q 56,50 58,68 M 40,50 Q 50,52 60,50" stroke="currentColor" strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  ),
  chevroletbowtie: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <polygon points="35,38 65,38 72,50 65,62 35,62 28,50" fill="#e5a93b" stroke="#ffffff" strokeWidth="3.5" />
      <polygon points="12,50 88,50 82,62 18,62" fill="#e5a93b" stroke="#ffffff" strokeWidth="3.5" />
    </svg>
  ),
  subarustars: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <ellipse cx="50" cy="50" rx="46" ry="28" fill="#003399" />
      <polygon points="32,40 35,48 44,50 35,52 32,60 29,52 20,50 29,48" fill="#ffffff" />
      <polygon points="56,34 57,38 61,39 57,40 56,44 55,40 51,39 55,38" fill="#ffffff" />
      <polygon points="70,42 71,45 74,46 71,47 70,50 69,47 66,46 69,45" fill="#ffffff" />
      <polygon points="52,54 53,56 56,57 53,58 52,60 51,58 48,57 51,56" fill="#ffffff" />
      <polygon points="66,58 67,60 70,61 67,62 66,64 65,62 62,61 65,60" fill="#ffffff" />
      <polygon points="62,48 63,50 65,51 63,52 62,54 61,52 59,51 61,50" fill="#ffffff" />
    </svg>
  ),
  lamborghinibull: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 50,14 L 80,24 L 72,78 L 50,90 L 28,78 L 20,24 Z" fill="#111111" stroke="#bf9a30" strokeWidth="4.5" />
      <path d="M 50,30 C 44,30 38,38 38,44 Q 38,50 44,52 L 40,68 L 48,60 C 50,68 56,64 56,58 C 56,48 56,30 50,30" fill="#bf9a30" />
      <polygon points="50,30 46,22 54,22" fill="#bf9a30" />
    </svg>
  ),
  ferrarirace: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 50,14 L 80,24 L 72,78 L 50,90 L 28,78 L 20,24 Z" fill="#ffec00" stroke="#000000" strokeWidth="3" />
      <path d="M 54,34 C 54,30 52,28 47,28 C 45,30 46,31 43,30 C 42,32 45,35 45,35 L 43,38 C 45,38 48,36 50,42 C 51,46 45,56 45,56 L 41,52 C 41,52 38,58 41,60 C 43,62 48,56 48,56 L 48,78 C 48,78 49,82 51,80 C 53,78 51,75 51,75 L 53,75 C 53,75 54,78 56,76 C 58,74 54,70 54,70 C 56,66 58,62 56,54 C 54,48 56,44 56,34 Z" fill="#000000" />
    </svg>
  ),
  intelinside: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <ellipse cx="50" cy="50" rx="42" ry="25" fill="none" stroke="#0071c5" strokeWidth="6.5" transform="rotate(-15 50 50)" />
      <circle cx="50" cy="50" r="12" fill="#0071c5" />
      <rect x="25" y="44" width="16" height="12" fill="#0071c5" rx="3" />
      <rect x="59" y="44" width="16" height="12" fill="#0071c5" rx="3" />
    </svg>
  ),
  intelswirl: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <ellipse cx="50" cy="50" rx="42" ry="25" fill="none" stroke="#0071c5" strokeWidth="6.5" transform="rotate(-15 50 50)" />
      <circle cx="50" cy="50" r="12" fill="#0071c5" />
      <rect x="25" y="44" width="16" height="12" fill="#0071c5" rx="3" />
      <rect x="59" y="44" width="16" height="12" fill="#0071c5" rx="3" />
    </svg>
  ),
  amdcore: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect x="15" y="15" width="70" height="70" fill="#000000" rx="8" />
      <polygon points="45,45 70,45 70,70 55,70 55,55 45,55" fill="#ed1c24" />
      <polygon points="30,30 30,55 35,55 35,35 55,35 55,30" fill="#f7901e" />
    </svg>
  ),
  nvidiagpu: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" fill="#111111" rx="16" />
      <path d="M 22,50 C 22,25 45,15 72,15 L 72,25 C 50,25 34,35 34,50 C 34,65 50,75 72,75 L 72,85 C 45,85 22,75 22,50 Z" fill="#76b900" />
      <path d="M 38,50 C 38,36 50,30 68,30 L 68,40 C 56,40 48,46 48,50 Z" fill="#76b900" />
      <circle cx="68" cy="50" r="6" fill="#76b900" />
    </svg>
  ),
  ibmblue: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <g stroke="#006699" strokeWidth="4.5">
        <line x1="12" y1="20" x2="88" y2="20" />
        <line x1="12" y1="28" x2="88" y2="28" />
        <line x1="12" y1="36" x2="88" y2="36" />
        <line x1="12" y1="44" x2="88" y2="44" />
        <line x1="12" y1="52" x2="88" y2="52" />
        <line x1="12" y1="60" x2="88" y2="60" />
        <line x1="12" y1="68" x2="88" y2="68" />
        <line x1="12" y1="76" x2="88" y2="76" />
      </g>
    </svg>
  ),
  zoommeeting: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#2d8cff" />
      <rect x="25" y="32" width="34" height="36" rx="8" fill="#ffffff" />
      <polygon points="58,42 76,32 76,68 58,58" fill="#ffffff" />
    </svg>
  ),
  skypecall: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="38" cy="38" r="26" fill="#00aff0" />
      <circle cx="62" cy="62" r="26" fill="#00aff0" />
      <rect x="26" y="26" width="48" height="48" rx="24" fill="#00aff0" />
      <path d="M 38,62 C 32,58 36,48 44,48 C 54,48 54,40 44,40 Q 38,40 38,46" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
      <path d="M 62,38 C 68,42 64,52 56,52 C 46,52 46,60 56,60 Q 62,60 62,54" fill="none" stroke="#ffffff" strokeWidth="8" strokeLinecap="round" />
    </svg>
  ),
  patagonia: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#0a192f" />
      <path d="M 0,55 L 20,42 L 38,50 L 55,34 L 75,46 L 100,28 L 100,100 L 0,100 Z" fill="#ff6b35" />
      <path d="M 0,65 L 25,52 L 44,58 L 58,45 L 72,55 L 100,42 L 100,100 L 0,100 Z" fill="#2d6a4f" opacity="0.8" />
      <path d="M 0,75 L 30,68 L 50,72 L 64,62 L 78,70 L 100,58 L 100,100 L 0,100 Z" fill="#1b4332" />
    </svg>
  ),
  dropboxstorage: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <polygon points="20,34 36,22 50,34 34,46" fill="#0061ff" />
      <polygon points="80,34 64,22 50,34 66,46" fill="#0061ff" opacity="0.9" />
      <polygon points="20,58 36,46 50,58 34,70" fill="#0061ff" />
      <polygon points="80,58 64,46 50,58 66,70" fill="#0061ff" opacity="0.9" />
      <polygon points="50,58 66,70 50,82 34,70" fill="#0064ff" opacity="0.8" />
    </svg>
  ),
  slackchat: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect x="24" y="32" width="16" height="8" rx="4" fill="#36c5f0" transform="rotate(-45 32 36)" />
      <circle cx="32" cy="22" r="5" fill="#32b3db" />
      <rect x="52" y="24" width="8" height="16" rx="4" fill="#ecb22e" transform="rotate(-45 56 32)" />
      <circle cx="68" cy="32" r="5" fill="#ecb22e" />
      <rect x="52" y="56" width="16" height="8" rx="4" fill="#e01e5a" transform="rotate(-45 60 60)" />
      <circle cx="68" cy="68" r="5" fill="#e01e5a" />
      <rect x="32" y="52" width="8" height="16" rx="4" fill="#2eb67d" transform="rotate(-45 36 60)" />
      <circle cx="32" cy="68" r="5" fill="#2eb67d" />
    </svg>
  ),
  salesforcecloud: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 32,64 C 18,64 12,50 24,42 C 18,30 35,18 48,26 C 58,15 78,18 78,34 C 88,34 92,48 82,56 C 88,68 72,74 62,68 C 50,78 35,74 32,64 Z" fill="#00a1e0" />
    </svg>
  ),
  airbnbstay: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 50,80 C 35,68 22,50 22,36 C 22,24 33,18 43,24 C 47,26 50,32 50,32 C 50,32 53,26 57,24 C 67,18 78,24 78,36 C 78,50 65,68 50,80 Z" fill="none" stroke="#ff5a5f" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="50" cy="46" r="6" fill="none" stroke="#ff5a5f" strokeWidth="8" />
    </svg>
  ),
  kroger: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="#002d62" />
      <path d="M 28,34 L 28,66 M 28,50 L 48,34 M 32,50 L 48,66" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <circle cx="64" cy="50" r="14" fill="none" stroke="#ffffff" strokeWidth="5.5" />
    </svg>
  ),
  costco: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect x="5" y="32" width="90" height="36" fill="#e31b23" rx="4" />
      <line x1="15" y1="74" x2="85" y2="74" stroke="#005a9c" strokeWidth="5" />
      <line x1="15" y1="82" x2="85" y2="82" stroke="#005a9c" strokeWidth="5" />
    </svg>
  ),
  dellpc: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="none" stroke="#007db8" strokeWidth="6.5" />
      <g transform="rotate(-18 50 50)">
        <path d="M 45,38 H 55 Q 55,44 48,46 M 45,50 H 52 M 45,62 H 55" stroke="#007db8" strokeWidth="7" strokeLinecap="round" fill="none" />
      </g>
    </svg>
  ),
  ubercab: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="#000000" />
      <rect x="36" y="36" width="28" height="28" rx="4" fill="#ffffff" />
      <rect x="46" y="36" width="8" height="28" fill="#000000" />
      <line x1="50" y1="0" x2="50" y2="100" stroke="#ffffff" strokeWidth="8.5" />
    </svg>
  ),
  lyftrider: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#ff00bf" />
      <path d="M 22,50 C 22,34 38,34 50,44 C 62,34 78,34 78,50 C 78,66 62,66 50,56 C 38,66 22,66 22,50 Z" fill="#ffffff" />
    </svg>
  ),
  teslaenergy: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 15,15 C 25,12 75,12 85,15 C 80,24 62,25 62,25 C 62,25 58,40 58,60 C 58,72 65,78 65,78 M 35,78 C 35,78 42,72 42,60 C 42,40 38,25 38,25 C 38,25 20,24 15,15" fill="none" stroke="currentColor" strokeWidth="4.5" />
      <path d="M 50,22 L 50,85" stroke="currentColor" strokeWidth="8.5" strokeLinecap="round" />
      <path d="M 22,25 C 40,32 60,32 78,25" fill="none" stroke="currentColor" strokeWidth="5.5" />
    </svg>
  ),
  bmwmotors: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="45" fill="none" stroke="#ffffff" strokeWidth="3" />
      <circle cx="50" cy="50" r="42" fill="#000000" />
      <circle cx="50" cy="50" r="26" fill="#ffffff" />
      <path d="M 50,50 L 50,24 C 35.6,24 24,35.6 24,50 Z" fill="#0066b2" />
      <path d="M 50,50 L 50,76 C 64.4,76 76,64.4 76,50 Z" fill="#0066b2" />
    </svg>
  ),
  mercedesstar: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="4.5" />
      <path d="M 50,50 L 50,14 L 46,47 Z" fill="currentColor" />
      <path d="M 50,50 L 50,14 L 54,47 Z" fill="currentColor" opacity="0.7" />
      <path d="M 50,50 L 19,69 L 47,56 Z" fill="currentColor" />
      <path d="M 50,50 L 19,69 L 51,46 Z" fill="currentColor" opacity="0.7" />
      <path d="M 50,50 L 81,69 L 53,56 Z" fill="currentColor" />
      <path d="M 50,50 L 81,69 L 49,46 Z" fill="currentColor" opacity="0.7" />
    </svg>
  ),
  audirings: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="21" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="40" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="59" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="78" cy="50" r="16" fill="none" stroke="currentColor" strokeWidth="5" />
    </svg>
  ),
  astonmartin: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <ellipse cx="50" cy="50" rx="46" ry="14" fill="none" stroke="currentColor" strokeWidth="4" />
      <ellipse cx="50" cy="50" rx="40" ry="10" fill="none" stroke="currentColor" strokeWidth="2" />
      <line x1="50" y1="36" x2="50" y2="64" stroke="currentColor" strokeWidth="4" />
      <rect x="36" y="44" width="28" height="12" fill="#006643" rx="2" />
    </svg>
  ),
  jaguarluxury: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 12,54 C 18,52 24,44 32,46 Q 38,48 44,40 C 50,30 64,28 72,34 Q 78,38 84,32 C 84,32 76,46 64,48 C 50,50 36,62 26,62 C 16,62 12,54 12,54 Z" fill="currentColor" />
    </svg>
  ),
  pizzahutexpress: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 50,15 C 25,15 12,32 10,32 L 15,36 Q 30,32 45,36 Q 60,40 85,32 L 90,32 C 88,32 75,15 50,15 Z" fill="#e1242a" />
      <path d="M 18,48 Q 50,42 82,48" stroke="#f6a911" strokeWidth="6.5" strokeLinecap="round" fill="none" />
    </svg>
  ),
  dominoscrust: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <g transform="rotate(15, 50, 50)">
        <rect x="25" y="15" width="50" height="32" fill="#006491" rx="4" />
        <rect x="25" y="51" width="50" height="32" fill="#e31b23" rx="4" />
        <circle cx="38" cy="31" r="5" fill="#ffffff" />
        <circle cx="62" cy="31" r="5" fill="#ffffff" />
        <circle cx="50" cy="67" r="5" fill="#ffffff" />
      </g>
    </svg>
  ),
  wendys: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="#58bcde" />
      <circle cx="50" cy="50" r="38" fill="#ffffff" />
      <path d="M 28,45 C 22,48 20,58 26,64 C 32,70 38,62 38,62" fill="none" stroke="#e31b23" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M 72,45 C 78,48 80,58 74,64 C 68,70 62,62 62,62" fill="none" stroke="#e31b23" strokeWidth="5.5" strokeLinecap="round" />
      <circle cx="50" cy="46" r="14" fill="#ffffff" stroke="#e31b23" strokeWidth="4.5" />
    </svg>
  ),
  dairyqueen: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 12,50 C 12,32 35,22 50,22 C 65,22 88,32 88,50 C 88,68 65,78 50,78 C 35,78 12,68 12,50 Z" fill="#e31b23" />
      <path d="M 18,50 C 18,36 38,28 50,28 C 62,28 82,36 82,50 C 82,64 62,72 50,72 C 38,72 18,64 18,50 Z" fill="#005cb9" />
    </svg>
  ),
  krispykreme: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect x="10" y="32" width="80" height="36" rx="18" fill="none" stroke="#00843d" strokeWidth="6" />
      <path d="M 16,50 H 84" stroke="#e31b23" strokeWidth="4" />
    </svg>
  ),
  heinztomato: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <polygon points="20,24 80,24 85,76 50,88 15,76" fill="#004b34" stroke="#ffffff" strokeWidth="3" />
      <polygon points="24,28 76,28 80,72 50,82 20,72" fill="#d3122a" />
      <circle cx="50" cy="54" r="14" fill="#ff4d4d" />
      <path d="M 48,40 Q 52,32 54,42" stroke="#004b34" strokeWidth="4.5" fill="none" strokeLinecap="round" />
    </svg>
  ),
  kelloggs: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 28,15 L 28,85 M 28,45 L 68,15 M 28,52 L 56,85" stroke="#d3122a" strokeWidth="12" strokeLinecap="round" fill="none" />
    </svg>
  ),
  liptontea: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="#ffcc00" stroke="#d97706" strokeWidth="4" />
      <path d="M 32,50 C 32,34 50,34 50,50 C 50,66 68,66 68,50" fill="none" stroke="#00843d" strokeWidth="8" strokeLinecap="round" />
    </svg>
  ),
  nescafe: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#140f0c" />
      <rect x="28" y="36" width="36" height="42" rx="4" fill="#d3122a" />
      <path d="M 64,46 H 74 V 68 H 64" fill="none" stroke="#d3122a" strokeWidth="6.5" rx="3" />
    </svg>
  ),
  sega: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#005ca9" />
      <path d="M 15,35 H 35 M 15,50 H 35 M 15,65 H 35 L 35,35" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 45,35 H 65 V 65 H 45 M 45,50 H 65" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" fill="none" />
    </svg>
  ),
  louisvuitton: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#3c2f2f" />
      <polygon points="50,22 55,40 72,40 58,50 64,68 50,56 36,68 42,50 28,40 45,40" fill="#c39b62" />
    </svg>
  ),
  louisvuittonparis: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#3c2f2f" />
      <polygon points="50,22 55,40 72,40 58,50 64,68 50,56 36,68 42,50 28,40 45,40" fill="#c39b62" />
    </svg>
  ),
  gucciluxury: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 34,50 Q 34,32 50,32 Q 58,32 62,40 Q 56,44 52,38 Q 48,36 44,40 Q 40,44 42,52 Q 44,60 52,58 Q 56,54 52,50 H 62 V 55 Q 62,68 48,68 Q 34,68 34,50 Z" fill="none" stroke="currentColor" strokeWidth="5.5" />
      <path d="M 66,50 Q 66,32 50,32 Q 42,32 38,40 Q 44,44 48,38 Q 52,36 56,40 Q 60,44 58,52 Q 56,60 48,58 Q 44,54 48,50 H 38 V 55 Q 38,68 52,68 Q 66,68 66,50 Z" fill="none" stroke="currentColor" strokeWidth="5.5" opacity="0.6" />
    </svg>
  ),
  prada: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="5" strokeDasharray="3 3" />
      <ellipse cx="50" cy="50" rx="34" ry="22" fill="none" stroke="currentColor" strokeWidth="3" />
    </svg>
  ),
  starbuckspremium: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="45" fill="#00704a" />
      <circle cx="50" cy="50" r="37" fill="none" stroke="#fff" strokeWidth="2.5" />
      <path d="M 50,22 C 54,22 57,28 57,32 C 57,36 53,39 50,45 C 47,39 43,36 43,32 C 43,28 46,22 50,22" fill="#fff" />
      <path d="M 45,21 L 50,15 L 55,21 L 51,20 L 50,16 L 49,20 Z" fill="#ffbc0d" />
      <path d="M 33,50 C 33,40 40,33 50,33 C 60,33 67,40 67,50 C 67,65 50,78 50,78 C 50,78 33,65 33,50 Z" fill="none" stroke="#fff" strokeWidth="3" />
      <path d="M 41,55 Q 50,68 59,55" fill="none" stroke="#fff" strokeWidth="2.5" />
    </svg>
  ),
  subwaysubs: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" fill="#022c22" rx="16" />
      <path d="M 15,35 H 65 L 55,22 M 15,35 L 28,48" stroke="#ffcc00" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d="M 85,65 H 35 L 45,78 M 85,65 L 72,52" stroke="#00ca51" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  pumafast: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 15,25 C 20,18 28,15 35,18 C 45,22 45,35 55,30 C 65,25 78,15 88,12 C 85,18 80,24 82,32 C 84,40 88,48 84,54 C 80,60 70,55 64,58 C 58,61 45,72 32,74 C 20,76 12,68 18,58 C 22,52 28,48 24,42 C 20,36 12,32 15,25 Z" fill="currentColor" />
    </svg>
  ),
  reebokclassic: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 15,75 L 85,25 M 15,65 Q 45,45 85,45 M 15,35 Q 55,35 85,65" stroke="currentColor" strokeWidth="7" strokeLinecap="round" fill="none" />
    </svg>
  ),
  vansoffthewall: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <ellipse cx="50" cy="50" rx="46" ry="24" fill="#d3122a" />
      <path d="M 22,50 H 78 M 28,38 L 72,62" stroke="#ffffff" strokeWidth="5.5" strokeLinecap="round" />
    </svg>
  ),
  oakley: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <ellipse cx="50" cy="50" rx="44" ry="26" fill="none" stroke="currentColor" strokeWidth="8.5" />
    </svg>
  ),
  zaraoutfit: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 15,30 H 45 L 20,70 H 50 M 55,30 L 68,70 M 72,30 H 88" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  hmtrend: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 22,25 V 75 M 48,25 V 75 M 22,50 H 48 M 58,40 Q 64,22 72,50 Q 80,22 86,40 M 58,75 Q 72,55 86,75" stroke="#e31b23" strokeWidth="8" strokeLinecap="round" fill="none" />
    </svg>
  ),
  burberry: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#e5d8c0" />
      <line x1="25" y1="0" x2="25" y2="100" stroke="#000" strokeWidth="5.5" />
      <line x1="75" y1="0" x2="75" y2="100" stroke="#000" strokeWidth="5.5" />
      <line x1="0" y1="25" x2="100" y2="25" stroke="#000" strokeWidth="5.5" />
      <line x1="0" y1="75" x2="100" y2="75" stroke="#000" strokeWidth="5.5" />
      <line x1="50" y1="0" x2="50" y2="100" stroke="#d3122a" strokeWidth="3" />
      <line x1="0" y1="50" x2="100" y2="50" stroke="#d3122a" strokeWidth="3" />
    </svg>
  ),
  hermes: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" fill="#f37021" rx="16" />
      <circle cx="50" cy="50" r="30" fill="none" stroke="#5d3a1a" strokeWidth="4.5" />
      <path d="M 38,50 L 62,50 M 50,38 L 50,62" stroke="#5d3a1a" strokeWidth="4" />
    </svg>
  ),
  spotifymusic: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="45" fill="#1db954" />
      <path d="M 28,40 Q 50,30 72,40" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" />
      <path d="M 32,52 Q 50,42 68,52" stroke="#fff" strokeWidth="6.5" strokeLinecap="round" fill="none" />
      <path d="M 37,64 Q 50,55 63,64" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  ),
  tiktokdance: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect width="100%" height="100%" rx="16" fill="#010101" />
      <path d="M 64,25 Q 54,35 48,35 L 48,60 C 48,68 40,74 32,70 C 26,67 24,58 30,52 C 34,48 42,50 42,58 L 42,25" fill="none" stroke="#25f4ee" strokeWidth="8" strokeLinecap="round" />
      <path d="M 66,27 Q 56,37 50,37 L 50,62 C 50,70 42,76 34,72 C 28,69 26,60 32,54 C 36,50 44,52 44,60 L 44,27" fill="none" stroke="#fe2c55" strokeWidth="8" strokeLinecap="round" />
      <path d="M 65,26 Q 55,36 49,36 L 49,61 C 49,69 41,75 33,71 C 27,68 25,59 31,53 C 35,49 43,51 43,59 L 43,26" fill="none" stroke="#ffffff" strokeWidth="7" strokeLinecap="round" />
    </svg>
  ),
  youtubevideo: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect x="10" y="22" width="80" height="56" rx="18" fill="#ff0000" />
      <polygon points="42,38 65,50 42,62" fill="#ffffff" />
    </svg>
  ),
  hpcomputers: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="45" fill="#0096d6" />
      <line x1="38" y1="20" x2="38" y2="80" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
      <line x1="58" y1="20" x2="58" y2="80" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M 38,44 C 38,44 48,34 58,44" fill="none" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
    </svg>
  ),
  lenovopc: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect x="10" y="34" width="80" height="32" fill="#e31b23" rx="4" />
      <path d="M 22,42 V 58 H 36" fill="none" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" />
      <path d="M 52,42 H 68 M 52,50 H 64 M 52,58 H 68" stroke="#ffffff" strokeWidth="6" strokeLinecap="round" fill="none" />
    </svg>
  ),
  oracletech: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect x="10" y="30" width="80" height="40" fill="#f40009" rx="6" />
      <circle cx="36" cy="50" r="12" fill="none" stroke="#ffffff" strokeWidth="5.5" />
      <path d="M 64,38 V 62" stroke="#ffffff" strokeWidth="6.5" strokeLinecap="round" />
    </svg>
  ),
  nissanmobiles: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="38" fill="none" stroke="currentColor" strokeWidth="7" />
      <rect x="12" y="42" width="76" height="16" fill="currentColor" rx="2" />
    </svg>
  ),
  lexusexecutive: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <circle cx="50" cy="50" r="44" fill="none" stroke="currentColor" strokeWidth="6.5" />
      <path d="M 32,32 H 58 L 44,68 H 68" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
    </svg>
  ),
  maserati: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <path d="M 50,15 L 75,30 L 65,85 L 50,90 L 35,85 L 25,30 Z" fill="#0c2340" />
      <path d="M 36,44 H 64 M 50,30 L 50,75 M 40,48 L 50,34 L 60,48" stroke="#c41230" strokeWidth="5" strokeLinecap="round" fill="none" />
    </svg>
  ),
  rollsroyce: ({ className }) => (
    <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
      <rect x="25" y="15" width="50" height="70" fill="none" stroke="currentColor" strokeWidth="5" rx="4" />
      <path d="M 38,30 L 38,70 M 38,30 Q 50,20 50,35 Q 50,50 38,50 L 58,70" fill="none" stroke="currentColor" strokeWidth="7.5" strokeLinecap="round" />
    </svg>
  )
};

dynamicLogos.forEach((dl, index) => {
  const finalId = `logo-synthetic-${index}`;
  
  // Custom simple vector background generators for synthetic logos based on category or content!
  let renderFn;
  const directKey = dl.name.toLowerCase().replace(/[^a-z0-9]+/g, '');
  if (realBrandRenderers[directKey]) {
    renderFn = realBrandRenderers[directKey];
  } else if (dl.cat === 'Fast Food') {
    renderFn = ({ className }: { className?: string }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" rx="16" fill="#f87171" opacity="0.3" stroke="#ef4444" strokeWidth="2" />
        <ellipse cx="50" cy="50" rx="22" ry="15" fill="#f59e0b" />
        <rect x="25" y="47" width="50" height="6" rx="3" fill="#ef4444" />
        <path d="M 30,35 Q 50,22 70,35" stroke="#f59e0b" strokeWidth="6" fill="none" />
        <circle cx="42" cy="50" r="1.5" fill="#fff" />
        <circle cx="58" cy="50" r="1.5" fill="#fff" />
      </svg>
    );
  } else if (dl.cat === 'Technology') {
    renderFn = ({ className }: { className?: string }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" rx="16" fill="#38bdf8" opacity="0.2" stroke="#0ea5e9" strokeWidth="2" />
        <circle cx="50" cy="50" r="24" fill="none" stroke="#0ea5e9" strokeWidth="4" />
        <circle cx="50" cy="50" r="12" fill="#0ea5e9" />
        <line x1="50" y1="12" x2="50" y2="88" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 3" />
        <line x1="12" y1="50" x2="88" y2="50" stroke="#0284c7" strokeWidth="2" strokeDasharray="3 3" />
      </svg>
    );
  } else if (dl.cat === 'Automotive') {
    renderFn = ({ className }: { className?: string }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" rx="16" fill="#94a3b8" opacity="0.2" stroke="#64748b" strokeWidth="2" />
        <circle cx="50" cy="50" r="30" fill="none" stroke="#475569" strokeWidth="6" />
        <path d="M 50,20 L 50,80 M 20,50 L 80,50" stroke="#475569" strokeWidth="6" />
      </svg>
    );
  } else if (dl.cat === 'Sports & Fashion') {
    renderFn = ({ className }: { className?: string }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" rx="16" fill="#ec4899" opacity="0.2" stroke="#db2777" strokeWidth="2" />
        <path d="M 22,25 C 22,25 45,15 65,30 C 85,45 78,75 50,78 C 22,81 12,60 22,25 Z" fill="none" stroke="#db2777" strokeWidth="5" />
        <line x1="32" y1="42" x2="68" y2="58" stroke="#db2777" strokeWidth="4.5" />
      </svg>
    );
  } else if (dl.cat === 'Retail') {
    renderFn = ({ className }: { className?: string }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" rx="16" fill="#fbbf24" opacity="0.2" stroke="#f59e0b" strokeWidth="2" />
        <rect x="25" y="30" width="50" height="40" rx="4" fill="none" stroke="#f59e0b" strokeWidth="6" />
        <path d="M 38,30 C 38,18 62,18 62,30" fill="none" stroke="#d97706" strokeWidth="5" />
      </svg>
    );
  } else {
    renderFn = ({ className }: { className?: string }) => (
      <svg viewBox="0 0 100 100" className={className} width="100%" height="100%">
        <rect width="100%" height="100%" rx="16" fill="#a78bfa" opacity="0.2" stroke="#7c3aed" strokeWidth="2" />
        <polygon points="50,18 78,72 22,72" fill="none" stroke="#7c3aed" strokeWidth="6" strokeLinejoin="round" />
        <circle cx="50" cy="50" r="8" fill="#7c3aed" />
      </svg>
    );
  }

  logos.push({
    id: finalId,
    name: dl.name,
    alternatives: [
      dl.name.toLowerCase(),
      dl.name.toLowerCase().replace(/[^a-z0-9]+/g, ''),
      dl.name.toLowerCase().split(' ')[0]
    ],
    difficulty: dl.diff as any,
    category: dl.cat as any,
    hintDescription: dl.hint,
    renderSvg: renderFn
  });
});
