import { Player, CardRarity } from '../types/game';

// Mock cricket players data
export const cricketPlayers: Player[] = [
  // Legendary Players
  {
    id: '1',
    name: 'Virat Kohli',
    team: 'Royal Challengers Bangalore',
    role: 'BAT',
    rating: 95,
    rarity: 'legendary',
    stats: {
      matches: 350,
      runs: 15000,
      catches: 150,
      strikerate: 130.5,
      average: 52.4
    },
    imageUrl: '/cricket-players/virat-kohli.jpg',
    nationality: 'India'
  },
  {
    id: '2',
    name: 'MS Dhoni',
    team: 'Chennai Super Kings',
    role: 'WK',
    rating: 94,
    rarity: 'legendary',
    stats: {
      matches: 300,
      runs: 12000,
      catches: 200,
      strikerate: 140.2,
      average: 45.8
    },
    imageUrl: '/cricket-players/ms-dhoni.jpg',
    nationality: 'India'
  },
  
  // Epic Players
  {
    id: '3',
    name: 'Jasprit Bumrah',
    team: 'Mumbai Indians',
    role: 'BOWL',
    rating: 89,
    rarity: 'epic',
    stats: {
      matches: 200,
      wickets: 150,
      catches: 25,
      economy: 7.2,
      average: 24.5
    },
    imageUrl: '/cricket-players/jasprit-bumrah.jpg',
    nationality: 'India'
  },
  {
    id: '4',
    name: 'Rashid Khan',
    team: 'Gujarat Titans',
    role: 'AR',
    rating: 87,
    rarity: 'epic',
    stats: {
      matches: 180,
      runs: 800,
      wickets: 120,
      catches: 45,
      economy: 6.8,
      strikerate: 145.0
    },
    imageUrl: '/cricket-players/rashid-khan.jpg',
    nationality: 'Afghanistan'
  },
  
  // Rare Players
  {
    id: '5',
    name: 'KL Rahul',
    team: 'Lucknow Super Giants',
    role: 'WK',
    rating: 82,
    rarity: 'rare',
    stats: {
      matches: 180,
      runs: 5500,
      catches: 80,
      strikerate: 125.5,
      average: 42.1
    },
    imageUrl: '/cricket-players/kl-rahul.jpg',
    nationality: 'India'
  },
  {
    id: '6',
    name: 'Trent Boult',
    team: 'Rajasthan Royals',
    role: 'BOWL',
    rating: 81,
    rarity: 'rare',
    stats: {
      matches: 150,
      wickets: 180,
      catches: 20,
      economy: 8.1,
      average: 26.8
    },
    imageUrl: '/cricket-players/trent-boult.jpg',
    nationality: 'New Zealand'
  },
  
  // Common Players (expanded list)
  {
    id: '7',
    name: 'Shubman Gill',
    team: 'Gujarat Titans',
    role: 'BAT',
    rating: 76,
    rarity: 'common',
    stats: {
      matches: 100,
      runs: 2800,
      catches: 40,
      strikerate: 118.5,
      average: 35.2
    },
    imageUrl: '/cricket-players/shubman-gill.jpg',
    nationality: 'India'
  },
  {
    id: '8',
    name: 'Ishan Kishan',
    team: 'Mumbai Indians',
    role: 'WK',
    rating: 74,
    rarity: 'common',
    stats: {
      matches: 90,
      runs: 2200,
      catches: 35,
      strikerate: 135.8,
      average: 28.5
    },
    imageUrl: '/cricket-players/ishan-kishan.jpg',
    nationality: 'India'
  },
  {
    id: '9',
    name: 'Mohammed Siraj',
    team: 'Royal Challengers Bangalore',
    role: 'BOWL',
    rating: 75,
    rarity: 'common',
    stats: {
      matches: 85,
      wickets: 65,
      catches: 15,
      economy: 8.5,
      average: 30.2
    },
    imageUrl: '/cricket-players/mohammed-siraj.jpg',
    nationality: 'India'
  },
  {
    id: '10',
    name: 'Washington Sundar',
    team: 'Sunrisers Hyderabad',
    role: 'AR',
    rating: 73,
    rarity: 'common',
    stats: {
      matches: 80,
      runs: 600,
      wickets: 45,
      catches: 20,
      economy: 7.8,
      strikerate: 110.5
    },
    imageUrl: '/cricket-players/washington-sundar.jpg',
    nationality: 'India'
  }
];

export const getRandomPlayer = (rarity?: CardRarity): Player => {
  if (rarity) {
    const playersOfRarity = cricketPlayers.filter(p => p.rarity === rarity);
    return playersOfRarity[Math.floor(Math.random() * playersOfRarity.length)];
  }
  return cricketPlayers[Math.floor(Math.random() * cricketPlayers.length)];
};

export const getPlayersByRarity = (rarity: CardRarity): Player[] => {
  return cricketPlayers.filter(p => p.rarity === rarity);
};