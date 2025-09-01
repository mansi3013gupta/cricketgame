import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PackCard } from '../components/PackCard';
import { PackOpening } from '../components/PackOpening';
import { GameHeader } from '../components/GameHeader';
import { Inventory } from '../components/Inventory';
import { Button } from '../components/ui/button';
import { useGameStore } from '../store/gameStore';
import { useToast } from '../hooks/use-toast';
import { Pack, PackOpeningResult } from '../types/game';

const Index = () => {
  const [openingPack, setOpeningPack] = useState<Pack | null>(null);
  const [packResult, setPackResult] = useState<PackOpeningResult | null>(null);
  const [showInventory, setShowInventory] = useState(false);
  const { packs, coins, buyPack, openPack, addCoins } = useGameStore();
  const { toast } = useToast();

  const handleBuyPack = async (pack: Pack) => {
    if (!buyPack(pack.id)) {
      toast({
        title: "Insufficient Coins",
        description: `You need ${pack.price} coins to open this pack.`,
        variant: "destructive"
      });
      return;
    }

    // Start pack opening animation
    setOpeningPack(pack);
    
    try {
      const result = await openPack(pack);
      setPackResult(result);
      
      // Show success message based on best rarity
      if (result.bestRarity === 'legendary') {
        toast({
          title: "🌟 LEGENDARY PULL! 🌟",
          description: "You got a legendary card! Incredible luck!",
        });
      } else if (result.bestRarity === 'epic') {
        toast({
          title: "✨ Epic Pull! ✨",
          description: "You pulled an epic card! Great job!",
        });
      } else if (result.bestRarity === 'rare') {
        toast({
          title: "💎 Rare Card!",
          description: "Nice pull! You got a rare card.",
        });
      }
    } catch (error) {
      toast({
        title: "Error",
        description: "Something went wrong opening the pack.",
        variant: "destructive"
      });
    }
  };

  const handlePackOpeningClose = () => {
    setOpeningPack(null);
    setPackResult(null);
  };

  // Add some coins for testing
  const addTestCoins = () => {
    addCoins(500);
    toast({
      title: "Coins Added!",
      description: "Added 500 coins to your account.",
    });
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Game Header */}
      <div className="container mx-auto px-4 py-6">
        <GameHeader onShowInventory={() => setShowInventory(true)} />

        {/* Main content */}
        <div className="space-y-8">
          {/* Welcome section */}
          <motion.div 
            className="text-center space-y-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-4xl font-bold text-gradient-gold">
              Cricket Card Packs
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Open packs to discover legendary cricket players! Each pack contains 5 cards with different rarities.
            </p>
            
            {/* Test coins button (remove in production) */}
            <Button 
              onClick={addTestCoins} 
              variant="outline" 
              size="sm"
              className="mt-4"
            >
              + Add Test Coins
            </Button>
          </motion.div>

          {/* Pack selection */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {packs.map((pack, index) => (
              <motion.div
                key={pack.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 + index * 0.1 }}
              >
                <PackCard 
                  pack={pack}
                  onBuy={handleBuyPack}
                  canAfford={coins >= pack.price}
                />
              </motion.div>
            ))}
          </div>

          {/* How to play */}
          <motion.div 
            className="glass rounded-2xl p-6 max-w-4xl mx-auto"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 className="text-2xl font-bold mb-4 text-center">How to Play</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</div>
                  <span>Choose a pack based on your budget and desired odds</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
                  <span>Watch the exciting pack opening animation</span>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
                  <span>Discover 5 cricket cards with varying rarities</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">4</div>
                  <span>Build your collection and hunt for legendary cards!</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Pack Opening Modal */}
      <AnimatePresence>
        {openingPack && packResult && (
          <PackOpening 
            pack={openingPack}
            result={packResult}
            onClose={handlePackOpeningClose}
          />
        )}
      </AnimatePresence>

      {/* Inventory Modal */}
      <AnimatePresence>
        {showInventory && (
          <Inventory onClose={() => setShowInventory(false)} />
        )}
      </AnimatePresence>
    </div>
  );
};

export default Index;
