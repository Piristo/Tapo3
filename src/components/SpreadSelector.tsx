import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Lock, Sparkles, Heart, Cross, Unlock } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { SPREADS, Spread } from '../types/spreads';
import { PaywallModal } from './PaywallModal';
import clsx from 'clsx';

export const SpreadSelector: React.FC = () => {
  const { selectSpread, purchasedSpreads, purchaseSpread } = useGameStore();
  const [selectedPremiumSpread, setSelectedPremiumSpread] = useState<Spread | null>(null);

  const handleSelect = (spread: Spread) => {
    // If it's free OR already purchased
    if (!spread.isPremium || purchasedSpreads.includes(spread.id)) {
      selectSpread(spread.id);
    } else {
      // Open Paywall
      setSelectedPremiumSpread(spread);
    }
  };

  const handlePurchase = () => {
    if (selectedPremiumSpread) {
      purchaseSpread(selectedPremiumSpread.id);
      selectSpread(selectedPremiumSpread.id); // Auto-start after purchase
      setSelectedPremiumSpread(null);
    }
  };

  const getIcon = (id: string) => {
    switch (id) {
      case 'daily': return <Sparkles className="w-6 h-6 text-gold-400" />;
      case 'love_3': return <Heart className="w-6 h-6 text-red-400" />;
      case 'celtic_cross': return <Cross className="w-6 h-6 text-mystic-300" />;
      default: return <Sparkles className="w-6 h-6" />;
    }
  };

  return (
    <div className="w-full max-w-md space-y-4 p-4">
      <h2 className="text-2xl font-serif text-center text-gold-500 mb-6">Выберите Расклад</h2>
      
      <div className="space-y-3">
        {SPREADS.map((spread) => {
          const isLocked = spread.isPremium && !purchasedSpreads.includes(spread.id);
          
          return (
            <motion.div
              key={spread.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => handleSelect(spread)}
              className={clsx(
                "relative p-4 rounded-xl border transition-colors cursor-pointer",
                isLocked 
                  ? "border-mystic-700 bg-mystic-900/50 opacity-80" 
                  : "border-mystic-600 bg-mystic-800/80 backdrop-blur-sm hover:border-gold-500/50 hover:bg-mystic-700/80"
              )}
            >
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className={clsx("p-2 rounded-lg border", isLocked ? "bg-mystic-950 border-mystic-800 grayscale" : "bg-mystic-900 border-mystic-700")}>
                    {getIcon(spread.id)}
                  </div>
                  <div>
                    <h3 className="font-bold text-mystic-100 flex items-center gap-2">
                      {spread.name}
                      {spread.isPremium && !isLocked && <span className="text-xs bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded font-bold border border-green-500/30">КУПЛЕНО</span>}
                      {spread.isPremium && isLocked && <span className="text-xs bg-gold-500 text-mystic-900 px-1.5 py-0.5 rounded font-bold">PRO</span>}
                    </h3>
                    <p className="text-xs text-mystic-400 mt-1">{spread.description}</p>
                  </div>
                </div>
                
                {isLocked ? (
                  <Lock className="w-5 h-5 text-mystic-600" />
                ) : (
                  <div className="text-xs text-mystic-500 font-mono mt-1">
                    {spread.cardCount} {spread.cardCount === 1 ? 'карта' : 'карты'}
                  </div>
                )}
              </div>
            </motion.div>
          );
        })}
      </div>

      {selectedPremiumSpread && (
        <PaywallModal 
          isOpen={!!selectedPremiumSpread}
          onClose={() => setSelectedPremiumSpread(null)}
          onPurchase={handlePurchase}
          spread={selectedPremiumSpread}
        />
      )}
    </div>
  );
};
