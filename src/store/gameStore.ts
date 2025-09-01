import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { GameState, Card, Pack, PackOpeningResult, CardRarity } from '../types/game';
import { availablePacks } from '../data/packs';
import { getRandomPlayer } from '../data/players';

interface GameStore extends GameState {
  // Actions
  buyPack: (packId: string) => boolean;
  openPack: (pack: Pack) => Promise<PackOpeningResult>;
  addCoins: (amount: number) => void;
  toggleSound: () => void;
  setOpeningAnimation: (animation: Partial<GameState['openingAnimation']>) => void;
  resetOpeningAnimation: () => void;
  // Inventory management
  getInventoryByRarity: (rarity: CardRarity) => Card[];
  getCardCount: () => number;
  getDuplicateCount: (playerId: string) => number;
}

const generateCardFromRarity = (rarity: CardRarity, packTier: Pack['tier']): Card => {
  const player = getRandomPlayer(rarity);
  return {
    id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
    player,
    rarity,
    packTier,
    obtainedAt: new Date()
  };
};

const determineCardRarity = (odds: Pack['odds']): CardRarity => {
  const random = Math.random() * 100;
  let cumulative = 0;
  
  for (const [rarity, percentage] of Object.entries(odds)) {
    cumulative += percentage;
    if (random <= cumulative) {
      return rarity as CardRarity;
    }
  }
  
  return 'common'; // Fallback
};

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      // Initial state
      coins: 1000,
      packs: availablePacks,
      inventory: [],
      isOpeningPack: false,
      openingAnimation: {
        isPlaying: false,
        stage: 'shake',
        currentCard: 0
      },
      soundEnabled: true,

      // Actions
      buyPack: (packId: string) => {
        const state = get();
        const pack = state.packs.find(p => p.id === packId);
        
        if (!pack || state.coins < pack.price) {
          return false;
        }
        
        set({ coins: state.coins - pack.price });
        return true;
      },

      openPack: async (pack: Pack): Promise<PackOpeningResult> => {
        const state = get();
        
        set({ 
          isOpeningPack: true,
          openingAnimation: { isPlaying: true, stage: 'shake', currentCard: 0 }
        });

        // Generate cards based on pack odds
        const cards: Card[] = [];
        const rarities: CardRarity[] = [];
        
        for (let i = 0; i < pack.cardCount; i++) {
          const rarity = determineCardRarity(pack.odds);
          rarities.push(rarity);
          cards.push(generateCardFromRarity(rarity, pack.tier));
        }

        // Calculate result stats
        const duplicateCount = cards.reduce((count, card) => {
          const existingCount = state.inventory.filter(
            existing => existing.player.id === card.player.id
          ).length;
          return count + (existingCount > 0 ? 1 : 0);
        }, 0);

        const rarityOrder: Record<CardRarity, number> = {
          common: 0,
          rare: 1,
          epic: 2,
          legendary: 3
        };

        const bestRarity = cards.reduce((best, card) => {
          return rarityOrder[card.rarity] > rarityOrder[best] ? card.rarity : best;
        }, 'common' as CardRarity);

        const cardValues: Record<CardRarity, number> = {
          common: 10,
          rare: 50,
          epic: 200,
          legendary: 1000
        };

        const totalValue = cards.reduce((sum, card) => {
          return sum + cardValues[card.rarity];
        }, 0);

        // Add cards to inventory
        set({ 
          inventory: [...state.inventory, ...cards],
          isOpeningPack: false 
        });

        return {
          cards,
          duplicateCount,
          bestRarity,
          totalValue
        };
      },

      addCoins: (amount: number) => {
        const state = get();
        set({ coins: state.coins + amount });
      },

      toggleSound: () => {
        const state = get();
        set({ soundEnabled: !state.soundEnabled });
      },

      setOpeningAnimation: (animation) => {
        const state = get();
        set({ 
          openingAnimation: { ...state.openingAnimation, ...animation }
        });
      },

      resetOpeningAnimation: () => {
        set({
          openingAnimation: {
            isPlaying: false,
            stage: 'shake',
            currentCard: 0
          }
        });
      },

      // Inventory utilities
      getInventoryByRarity: (rarity: CardRarity) => {
        const state = get();
        return state.inventory.filter(card => card.rarity === rarity);
      },

      getCardCount: () => {
        const state = get();
        return state.inventory.length;
      },

      getDuplicateCount: (playerId: string) => {
        const state = get();
        return state.inventory.filter(card => card.player.id === playerId).length;
      }
    }),
    {
      name: 'cricket-card-game-storage',
      // Only persist certain fields
      partialize: (state) => ({
        coins: state.coins,
        inventory: state.inventory,
        soundEnabled: state.soundEnabled
      })
    }
  )
);