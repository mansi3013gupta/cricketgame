import { motion } from 'framer-motion';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Coins, Volume2, VolumeX, Package } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { useSounds } from '../hooks/useSounds';
import { cn } from '../lib/utils';

interface GameHeaderProps {
  onShowInventory: () => void;
}

export function GameHeader({ onShowInventory }: GameHeaderProps) {
  const { coins, soundEnabled, toggleSound, getCardCount } = useGameStore();
  const { playButtonClick } = useSounds();

  const handleInventoryClick = () => {
    playButtonClick();
    onShowInventory();
  };

  const handleSoundToggle = () => {
    playButtonClick();
    toggleSound();
  };

  return (
    <motion.header 
      className="glass rounded-2xl p-4 mb-6"
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
    >
      <div className="flex items-center justify-between">
        {/* Game title */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
            <div className="text-2xl">🏏</div>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gradient-gold">Cricket Cards</h1>
            <p className="text-sm text-muted-foreground">Pack Opening Game</p>
          </div>
        </div>

        {/* Stats and controls */}
        <div className="flex items-center gap-4">
          {/* Coins display */}
          <motion.div 
            className="flex items-center gap-2 bg-accent/10 rounded-lg px-3 py-2"
            whileHover={{ scale: 1.05 }}
          >
            <Coins className="w-5 h-5 text-accent" />
            <span className="font-bold text-accent text-lg">
              {coins.toLocaleString()}
            </span>
          </motion.div>

          {/* Inventory button */}
          <Button 
            variant="outline" 
            onClick={handleInventoryClick}
            className="relative"
          >
            <Package className="w-4 h-4 mr-2" />
            Collection
            {getCardCount() > 0 && (
              <Badge 
                variant="secondary" 
                className="absolute -top-2 -right-2 h-5 w-5 p-0 flex items-center justify-center text-xs"
              >
                {getCardCount()}
              </Badge>
            )}
          </Button>

          {/* Sound toggle */}
          <Button
            variant="ghost"
            size="sm"
            onClick={handleSoundToggle}
            className={cn(
              'w-10 h-10 p-0',
              soundEnabled ? 'text-primary' : 'text-muted-foreground'
            )}
          >
            {soundEnabled ? (
              <Volume2 className="w-4 h-4" />
            ) : (
              <VolumeX className="w-4 h-4" />
            )}
          </Button>
        </div>
      </div>

      {/* Quick stats */}
      <div className="mt-4 pt-4 border-t border-border/50">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-lg font-bold text-foreground">{getCardCount()}</div>
            <div className="text-xs text-muted-foreground">Total Cards</div>
          </div>
          <div>
            <div className="text-lg font-bold text-rare">
              {useGameStore.getState().getInventoryByRarity('rare').length}
            </div>
            <div className="text-xs text-muted-foreground">Rare+</div>
          </div>
          <div>
            <div className="text-lg font-bold text-epic">
              {useGameStore.getState().getInventoryByRarity('epic').length}
            </div>
            <div className="text-xs text-muted-foreground">Epic+</div>
          </div>
          <div>
            <div className="text-lg font-bold text-legendary">
              {useGameStore.getState().getInventoryByRarity('legendary').length}
            </div>
            <div className="text-xs text-muted-foreground">Legendary</div>
          </div>
        </div>
      </div>
    </motion.header>
  );
}