import { motion } from 'framer-motion';
import { Card as CardType, CardRarity, PlayerRole } from '../types/game';
import { Badge } from './ui/badge';
import { cn } from '../lib/utils';

interface CardProps {
  card: CardType;
  isRevealing?: boolean;
  revealDelay?: number;
  onClick?: () => void;
  size?: 'sm' | 'md' | 'lg';
}

const rarityColors: Record<CardRarity, string> = {
  common: 'card-common',
  rare: 'card-rare', 
  epic: 'card-epic',
  legendary: 'card-legendary'
};

const rarityLabels: Record<CardRarity, string> = {
  common: 'Common',
  rare: 'Rare',
  epic: 'Epic', 
  legendary: 'Legendary'
};

const roleColors: Record<PlayerRole, string> = {
  BAT: 'bg-blue-600',
  BOWL: 'bg-red-600', 
  AR: 'bg-purple-600',
  WK: 'bg-green-600'
};

const sizeClasses = {
  sm: 'w-32 h-44',
  md: 'w-40 h-56', 
  lg: 'w-48 h-68'
};

export function Card({ card, isRevealing = false, revealDelay = 0, onClick, size = 'md' }: CardProps) {
  const { player, rarity } = card;

  const cardMotion = {
    initial: isRevealing ? { 
      rotateY: 180, 
      scale: 0.8,
      opacity: 0 
    } : {},
    animate: isRevealing ? { 
      rotateY: 0, 
      scale: 1,
      opacity: 1 
    } : {},
    transition: {
      duration: 0.8,
      delay: revealDelay,
      ease: "easeOut" as const
    }
  };

  return (
    <motion.div
      {...cardMotion}
      className={cn(
        'relative rounded-xl overflow-hidden cursor-pointer transform-gpu',
        'border-2 shadow-lg backdrop-blur-sm',
        rarityColors[rarity],
        sizeClasses[size],
        'hover:scale-105 transition-transform duration-200',
        rarity === 'legendary' && 'animate-pulse-slow'
      )}
      onClick={onClick}
      whileHover={{ y: -5 }}
      whileTap={{ scale: 0.95 }}
    >
      {/* Background gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
      
      {/* Player image */}
      <div className="absolute inset-0">
        <img
          src={player.imageUrl}
          alt={player.name}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Card content */}
      <div className="relative z-20 h-full flex flex-col justify-end p-3 text-white">
        {/* Rarity badge */}
        <div className="absolute top-2 right-2">
          <Badge 
            variant="secondary" 
            className={cn(
              'text-xs font-bold',
              rarity === 'legendary' && 'text-gradient-legendary',
              rarity === 'epic' && 'text-purple-200',
              rarity === 'rare' && 'text-blue-200'
            )}
          >
            {rarityLabels[rarity]}
          </Badge>
        </div>

        {/* Rating badge */}
        <div className="absolute top-2 left-2">
          <div className={cn(
            'w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold',
            'bg-gradient-to-r from-gold to-gold-glow text-black'
          )}>
            {player.rating}
          </div>
        </div>

        {/* Player info */}
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <Badge className={cn('text-xs px-2 py-0.5', roleColors[player.role])}>
              {player.role}
            </Badge>
          </div>
          
          <h3 className="font-bold text-sm leading-tight">{player.name}</h3>
          <p className="text-xs opacity-90 truncate">{player.team}</p>
          
          {/* Key stats */}
          <div className="text-xs space-y-0.5 mt-2">
            {player.role === 'BAT' || player.role === 'WK' ? (
              <div className="flex justify-between">
                <span>Runs: {player.stats.runs?.toLocaleString()}</span>
                <span>Avg: {player.stats.average}</span>
              </div>
            ) : (
              <div className="flex justify-between">
                <span>Wickets: {player.stats.wickets}</span>
                <span>Eco: {player.stats.economy}</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Sparkle effect for legendary cards */}
      {rarity === 'legendary' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-4 right-4 w-2 h-2 bg-gold rounded-full animate-sparkle" />
          <div className="absolute bottom-4 left-4 w-1 h-1 bg-gold rounded-full animate-sparkle" style={{ animationDelay: '0.5s' }} />
          <div className="absolute top-1/2 left-2 w-1.5 h-1.5 bg-gold rounded-full animate-sparkle" style={{ animationDelay: '1s' }} />
        </div>
      )}
    </motion.div>
  );
}