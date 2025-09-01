import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Card as CardComponent } from './Card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { 
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select';
import { X, Search, Filter, Star } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { CardRarity } from '../types/game';
import { cn } from '../lib/utils';

interface InventoryProps {
  onClose: () => void;
}

type SortBy = 'newest' | 'oldest' | 'rarity' | 'rating' | 'name';
type FilterBy = 'all' | 'common' | 'rare' | 'epic' | 'legendary';

export function Inventory({ onClose }: InventoryProps) {
  const { inventory, getDuplicateCount } = useGameStore();
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState<SortBy>('newest');
  const [filterBy, setFilterBy] = useState<FilterBy>('all');

  // Filter and sort cards
  const filteredAndSortedCards = inventory
    .filter(card => {
      const matchesSearch = card.player.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           card.player.team.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesFilter = filterBy === 'all' || card.rarity === filterBy;
      return matchesSearch && matchesFilter;
    })
    .sort((a, b) => {
      switch (sortBy) {
        case 'newest':
          return new Date(b.obtainedAt).getTime() - new Date(a.obtainedAt).getTime();
        case 'oldest':
          return new Date(a.obtainedAt).getTime() - new Date(b.obtainedAt).getTime();
        case 'rarity':
          const rarityOrder = { legendary: 4, epic: 3, rare: 2, common: 1 };
          return rarityOrder[b.rarity] - rarityOrder[a.rarity];
        case 'rating':
          return b.player.rating - a.player.rating;
        case 'name':
          return a.player.name.localeCompare(b.player.name);
        default:
          return 0;
      }
    });

  // Group by rarity for stats
  const rarityStats = {
    total: inventory.length,
    common: inventory.filter(c => c.rarity === 'common').length,
    rare: inventory.filter(c => c.rarity === 'rare').length,
    epic: inventory.filter(c => c.rarity === 'epic').length,
    legendary: inventory.filter(c => c.rarity === 'legendary').length,
  };

  return (
    <motion.div 
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <motion.div 
        className="w-full max-w-7xl max-h-[90vh] glass rounded-2xl overflow-hidden"
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
      >
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border/20">
          <div>
            <h2 className="text-2xl font-bold text-foreground">My Collection</h2>
            <p className="text-sm text-muted-foreground">
              {inventory.length} cards collected
            </p>
          </div>
          <Button 
            variant="ghost" 
            size="sm"
            onClick={onClose}
            className="text-muted-foreground hover:text-foreground"
          >
            <X className="w-4 h-4" />
          </Button>
        </div>

        {/* Stats overview */}
        <div className="p-6 border-b border-border/20">
          <div className="grid grid-cols-5 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-foreground">{rarityStats.total}</div>
              <div className="text-xs text-muted-foreground">Total</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-muted-foreground">{rarityStats.common}</div>
              <div className="text-xs text-muted-foreground">Common</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-rare">{rarityStats.rare}</div>
              <div className="text-xs text-muted-foreground">Rare</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-epic">{rarityStats.epic}</div>
              <div className="text-xs text-muted-foreground">Epic</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-legendary">{rarityStats.legendary}</div>
              <div className="text-xs text-muted-foreground">Legendary</div>
            </div>
          </div>
        </div>

        {/* Filters and search */}
        <div className="p-6 space-y-4 border-b border-border/20">
          <div className="flex flex-wrap gap-4">
            {/* Search */}
            <div className="relative flex-1 min-w-64">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
              <Input
                placeholder="Search by player name or team..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Sort by */}
            <Select value={sortBy} onValueChange={(value) => setSortBy(value as SortBy)}>
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="newest">Newest First</SelectItem>
                <SelectItem value="oldest">Oldest First</SelectItem>
                <SelectItem value="rarity">By Rarity</SelectItem>
                <SelectItem value="rating">By Rating</SelectItem>
                <SelectItem value="name">By Name</SelectItem>
              </SelectContent>
            </Select>

            {/* Filter by rarity */}
            <Select value={filterBy} onValueChange={(value) => setFilterBy(value as FilterBy)}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Filter" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Cards</SelectItem>
                <SelectItem value="common">Common</SelectItem>
                <SelectItem value="rare">Rare</SelectItem>
                <SelectItem value="epic">Epic</SelectItem>
                <SelectItem value="legendary">Legendary</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Quick filter buttons */}
          <div className="flex gap-2">
            {(['all', 'legendary', 'epic', 'rare', 'common'] as FilterBy[]).map((filter) => (
              <Button
                key={filter}
                variant={filterBy === filter ? "default" : "outline"}
                size="sm"
                onClick={() => setFilterBy(filter)}
                className={cn(
                  'capitalize',
                  filter === 'legendary' && filterBy === filter && 'text-legendary',
                  filter === 'epic' && filterBy === filter && 'text-epic',
                  filter === 'rare' && filterBy === filter && 'text-rare'
                )}
              >
                {filter === 'all' ? 'All' : filter}
              </Button>
            ))}
          </div>
        </div>

        {/* Cards grid */}
        <div className="p-6 overflow-y-auto max-h-96">
          {filteredAndSortedCards.length === 0 ? (
            <div className="text-center py-12 text-muted-foreground">
              <div className="text-4xl mb-4">📦</div>
              <p>No cards found matching your filters</p>
              <p className="text-sm mt-2">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4">
              <AnimatePresence>
                {filteredAndSortedCards.map((card, index) => (
                  <motion.div
                    key={card.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ delay: index * 0.05 }}
                    className="relative"
                  >
                    <CardComponent card={card} size="sm" />
                    
                    {/* Duplicate indicator */}
                    {getDuplicateCount(card.player.id) > 1 && (
                      <div className="absolute -top-2 -right-2">
                        <Badge 
                          variant="secondary" 
                          className="h-6 w-6 p-0 flex items-center justify-center text-xs bg-accent text-accent-foreground"
                        >
                          ×{getDuplicateCount(card.player.id)}
                        </Badge>
                      </div>
                    )}

                    {/* Star for high ratings */}
                    {card.player.rating >= 90 && (
                      <div className="absolute top-1 left-1">
                        <Star className="w-3 h-3 text-gold fill-gold" />
                      </div>
                    )}
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-border/20">
          <div className="flex justify-between items-center">
            <p className="text-sm text-muted-foreground">
              Showing {filteredAndSortedCards.length} of {inventory.length} cards
            </p>
            <Button onClick={onClose}>Close</Button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}