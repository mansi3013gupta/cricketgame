import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card as CardComponent } from './Card';
import { Button } from './ui/button';
import { Card as CardType, Pack, PackOpeningResult } from '../types/game';
import { useGameStore } from '../store/gameStore';
import { useSounds } from '../hooks/useSounds';
import { X, RotateCcw } from 'lucide-react';

interface PackOpeningProps {
  pack: Pack;
  result: PackOpeningResult;
  onClose: () => void;
}

export function PackOpening({ pack, result, onClose }: PackOpeningProps) {
  const [stage, setStage] = useState<'pack' | 'revealing' | 'revealed'>('pack');
  const [revealedCards, setRevealedCards] = useState<CardType[]>([]);
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const { playPackShake, playCardFlip, playRareReveal, playLegendaryHit } = useSounds();

  // Auto-start the opening sequence
  useEffect(() => {
    // Play pack shake sound when component mounts
    playPackShake();
    
    const timer = setTimeout(() => {
      setStage('revealing');
    }, 1500);

    return () => clearTimeout(timer);
  }, [playPackShake]);

  // Reveal cards one by one
  useEffect(() => {
    if (stage === 'revealing' && currentCardIndex < result.cards.length) {
      const timer = setTimeout(() => {
        const currentCard = result.cards[currentCardIndex];
        setRevealedCards(prev => [...prev, currentCard]);
        setCurrentCardIndex(prev => prev + 1);
        
        // Play appropriate sound based on card rarity
        if (currentCard.rarity === 'legendary') {
          playLegendaryHit();
        } else if (currentCard.rarity === 'epic') {
          playRareReveal();
        } else {
          playCardFlip();
        }

        // Check if this was the last card
        if (currentCardIndex === result.cards.length - 1) {
          setTimeout(() => setStage('revealed'), 800);
        }
      }, currentCardIndex === 0 ? 1000 : 600); // First card takes longer

      return () => clearTimeout(timer);
    }
  }, [stage, currentCardIndex, result.cards.length, playCardFlip, playRareReveal, playLegendaryHit]);

  const packMotion = {
    initial: { scale: 1, rotateY: 0 },
    shake: { 
      scale: [1, 1.05, 1], 
      rotateY: [0, 5, -5, 0],
      transition: { 
        duration: 0.5, 
        repeat: 2,
        ease: "easeInOut" as const
      }
    },
    disappear: {
      scale: 0,
      rotateY: 180,
      opacity: 0,
      transition: { duration: 0.8 }
    }
  };

  const getBestCardRarity = () => {
    const rarityOrder = { common: 0, rare: 1, epic: 2, legendary: 3 };
    return result.cards.reduce((best, card) => {
      return rarityOrder[card.rarity] > rarityOrder[best.rarity] ? card : best;
    });
  };

  const bestCard = getBestCardRarity();

  return (
    <motion.div 
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      {/* Close button */}
      <Button 
        variant="ghost" 
        size="sm"
        className="absolute top-4 right-4 text-white hover:bg-white/10"
        onClick={onClose}
      >
        <X className="w-4 h-4" />
      </Button>

      <div className="w-full max-w-6xl mx-auto">
        {/* Pack opening stage */}
        <AnimatePresence>
          {stage === 'pack' && (
            <motion.div 
              className="flex flex-col items-center gap-8"
              exit={{ opacity: 0, y: -50 }}
            >
              <h2 className="text-3xl font-bold text-white text-center">
                Opening {pack.name}...
              </h2>
              
              <motion.div
                className={`w-48 h-64 rounded-2xl flex items-center justify-center text-6xl pack-${pack.tier}`}
                variants={packMotion}
                initial="initial"
                animate="shake"
              >
                📦
              </motion.div>

              <div className="text-center text-white/80">
                <p>Get ready for {pack.cardCount} new cards!</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Card revealing stage */}
        <AnimatePresence>
          {stage === 'revealing' && (
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
            >
              <h2 className="text-2xl font-bold text-white text-center">
                Revealing Cards... ({revealedCards.length}/{result.cards.length})
              </h2>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 justify-items-center">
                {revealedCards.map((card, index) => (
                  <CardComponent
                    key={card.id}
                    card={card}
                    isRevealing={true}
                    revealDelay={0}
                    size="md"
                  />
                ))}
                
                {/* Placeholder for unrevealed cards */}
                {Array.from({ length: result.cards.length - revealedCards.length }).map((_, index) => (
                  <motion.div
                    key={`placeholder-${index}`}
                    className="w-40 h-56 rounded-xl bg-gradient-to-br from-muted/20 to-muted/5 border-2 border-muted/20 flex items-center justify-center"
                    animate={{ 
                      scale: [1, 1.05, 1],
                      opacity: [0.5, 0.8, 0.5]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      delay: index * 0.2
                    }}
                  >
                    <div className="text-4xl opacity-50">?</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Final results stage */}
        <AnimatePresence>
          {stage === 'revealed' && (
            <motion.div 
              className="space-y-8"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              {/* Results header */}
              <div className="text-center space-y-4">
                <motion.h2 
                  className="text-3xl font-bold text-white"
                  initial={{ y: -20 }}
                  animate={{ y: 0 }}
                >
                  Pack Opened! 🎉
                </motion.h2>
                
                {bestCard.rarity === 'legendary' && (
                  <motion.div
                    className="text-6xl"
                    animate={{ 
                      rotate: [0, 10, -10, 0],
                      scale: [1, 1.2, 1]
                    }}
                    transition={{ 
                      duration: 0.8,
                      repeat: 3
                    }}
                  >
                    ✨ LEGENDARY! ✨
                  </motion.div>
                )}

                <div className="grid grid-cols-2 gap-4 max-w-md mx-auto text-white">
                  <div className="glass rounded-lg p-3">
                    <div className="text-lg font-bold text-accent">{result.totalValue}</div>
                    <div className="text-sm opacity-80">Total Value</div>
                  </div>
                  <div className="glass rounded-lg p-3">
                    <div className="text-lg font-bold text-destructive">{result.duplicateCount}</div>
                    <div className="text-sm opacity-80">Duplicates</div>
                  </div>
                </div>
              </div>

              {/* All revealed cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 justify-items-center">
                {result.cards.map((card, index) => (
                  <CardComponent
                    key={card.id}
                    card={card}
                    size="md"
                  />
                ))}
              </div>

              {/* Action buttons */}
              <div className="flex justify-center gap-4">
                <Button 
                  onClick={onClose}
                  variant="outline"
                  className="text-white border-white hover:bg-white hover:text-black"
                >
                  Continue
                </Button>
                <Button 
                  onClick={() => window.location.reload()}
                  variant="ghost"
                  className="text-white hover:bg-white/10"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Open Another
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Confetti for legendary cards */}
        {bestCard.rarity === 'legendary' && stage === 'revealed' && (
          <div className="absolute inset-0 pointer-events-none">
            {Array.from({ length: 50 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-2 h-2 bg-gold"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                animate={{
                  y: [0, -100, 100],
                  rotate: [0, 360],
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 3,
                  delay: Math.random() * 2,
                  repeat: Infinity,
                }}
              />
            ))}
          </div>
        )}
      </div>
    </motion.div>
  );
}