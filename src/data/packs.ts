import { Pack } from '../types/game';

export const availablePacks: Pack[] = [
  {
    id: 'bronze-pack',
    tier: 'bronze',
    name: 'Bronze Pack',
    price: 100,
    cardCount: 5,
    odds: {
      common: 70,
      rare: 25,
      epic: 4.5,
      legendary: 0.5
    }
  },
  {
    id: 'silver-pack',
    tier: 'silver',
    name: 'Silver Pack',
    price: 250,
    cardCount: 5,
    odds: {
      common: 40,
      rare: 45,
      epic: 13,
      legendary: 2
    }
  },
  {
    id: 'gold-pack',
    tier: 'gold',
    name: 'Gold Pack',
    price: 500,
    cardCount: 5,
    odds: {
      common: 20,
      rare: 50,
      epic: 25,
      legendary: 5
    }
  }
];

export const getPackByTier = (tier: string) => {
  return availablePacks.find(pack => pack.tier === tier);
};