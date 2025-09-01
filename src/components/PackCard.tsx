import { motion } from 'framer-motion';
import { Pack } from '../types/game';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Coins, Info } from 'lucide-react';
import { cn } from '../lib/utils';
import { useSounds } from '../hooks/useSounds';
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from './ui/tooltip';

interface PackCardProps {
  pack: Pack;
  onBuy: (pack: Pack) => void;
  canAfford: boolean;
  isShaking?: boolean;
}

const packStyles = {
  bronze: 'pack-bronze',
  silver: 'pack-silver',
  gold: 'pack-gold'
};

const packDescriptions = {
  bronze: 'Basic pack with decent odds for rare cards',
  silver: 'Improved odds with guaranteed rare or better',
  gold: 'Premium pack with high epic and legendary rates'
};

export function PackCard({ pack, onBuy, canAfford, isShaking = false }: PackCardProps) {
  const { playButtonClick } = useSounds();

  const handleBuy = () => {
    if (canAfford) {
      playButtonClick();
      onBuy(pack);
    }
  };
  return (
    <TooltipProvider>
      <motion.div
        className={cn(
          'relative rounded-2xl p-6 glass border-2',
          packStyles[pack.tier],
          'hover:shadow-2xl transition-all duration-300',
          isShaking && 'pack-shake'
        )}
        whileHover={{ scale: 1.02, y: -5 }}
        whileTap={{ scale: 0.98 }}
      >
        {/* Pack tier badge */}
        <div className="absolute top-4 right-4">
          <Badge 
            variant="secondary" 
            className={cn(
              'capitalize font-bold text-xs',
              pack.tier === 'gold' && 'text-gradient-gold',
              pack.tier === 'silver' && 'text-slate-300'
            )}
          >
            {pack.tier}
          </Badge>
        </div>

        {/* Pack image/icon */}
        <div className="relative mb-6">
          <div className={cn(
            'w-24 h-32 mx-auto rounded-lg flex items-center justify-center',
            'bg-gradient-to-br from-white/20 to-white/5 border border-white/20',
            pack.tier === 'gold' && 'shadow-gold-glow/20 shadow-lg'
          )}>
            <div className="text-4xl">📦</div>
          </div>
          
          {/* Glow effect for gold packs */}
          {pack.tier === 'gold' && (
            <div className="absolute inset-0 rounded-lg pack-glow -z-10" />
          )}
        </div>

        {/* Pack info */}
        <div className="text-center space-y-3">
          <h3 className={cn(
            'text-xl font-bold',
            pack.tier === 'gold' && 'text-gradient-gold'
          )}>
            {pack.name}
          </h3>
          
          <p className="text-sm text-muted-foreground">
            {packDescriptions[pack.tier]}
          </p>

          <div className="flex justify-center items-center gap-2 text-sm">
            <span>{pack.cardCount} cards</span>
            <span className="w-1 h-1 bg-muted-foreground rounded-full" />
            <Tooltip>
              <TooltipTrigger asChild>
                <button className="flex items-center gap-1 text-muted-foreground hover:text-foreground">
                  <Info className="w-3 h-3" />
                  Odds
                </button>
              </TooltipTrigger>
              <TooltipContent className="p-3">
                <div className="space-y-1 text-xs">
                  <div className="flex justify-between gap-4">
                    <span>Common:</span>
                    <span>{pack.odds.common}%</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Rare:</span>
                    <span>{pack.odds.rare}%</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Epic:</span>
                    <span>{pack.odds.epic}%</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span>Legendary:</span>
                    <span>{pack.odds.legendary}%</span>
                  </div>
                </div>
              </TooltipContent>
            </Tooltip>
          </div>

          {/* Price and buy button */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-center gap-1 text-lg font-bold text-accent">
              <Coins className="w-4 h-4" />
              {pack.price.toLocaleString()}
            </div>
            
            <Button 
              onClick={handleBuy}
              disabled={!canAfford}
              className={cn(
                'w-full font-semibold',
                pack.tier === 'gold' && 'bg-gradient-to-r from-gold to-gold-glow text-black hover:from-gold-glow hover:to-gold',
                pack.tier === 'silver' && 'bg-gradient-to-r from-silver to-silver-glow text-black hover:from-silver-glow hover:to-silver',
                !canAfford && 'opacity-50 cursor-not-allowed'
              )}
              variant={pack.tier === 'bronze' ? 'default' : 'secondary'}
            >
              {canAfford ? 'Open Pack' : 'Insufficient Coins'}
            </Button>
          </div>
        </div>

        {/* Premium glow overlay for gold packs */}
        {pack.tier === 'gold' && (
          <div className="absolute inset-0 rounded-2xl bg-gradient-to-t from-gold/10 via-transparent to-gold/5 pointer-events-none" />
        )}
      </motion.div>
    </TooltipProvider>
  );
}