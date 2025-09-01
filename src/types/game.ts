export type CardRarity = 'common' | 'rare' | 'epic' | 'legendary';
export type PackTier = 'bronze' | 'silver' | 'gold';
export type PlayerRole = 'BAT' | 'BOWL' | 'AR' | 'WK'; // Batsman, Bowler, All-Rounder, Wicket Keeper

export interface Player {
  id: string;
  name: string;
  team: string;
  role: PlayerRole;
  rating: number;
  rarity: CardRarity;
  stats: {
    matches: number;
    runs?: number;
    wickets?: number;
    catches?: number;
    strikerate?: number;
    average?: number;
    economy?: number;
  };
  imageUrl: string;
  nationality: string;
}

export interface Card {
  id: string;
  player: Player;
  rarity: CardRarity;
  packTier: PackTier;
  obtainedAt: Date;
}

export interface Pack {
  id: string;
  tier: PackTier;
  name: string;
  price: number;
  cardCount: number;
  odds: {
    common: number;
    rare: number;
    epic: number;
    legendary: number;
  };
  imageUrl?: string;
}

export interface PackOpeningResult {
  cards: Card[];
  duplicateCount: number;
  bestRarity: CardRarity;
  totalValue: number;
}

export interface GameState {
  coins: number;
  packs: Pack[];
  inventory: Card[];
  isOpeningPack: boolean;
  openingAnimation: {
    isPlaying: boolean;
    stage: 'shake' | 'glow' | 'flip' | 'reveal' | 'complete';
    currentCard: number;
  };
  soundEnabled: boolean;
}