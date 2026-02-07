import React from 'react';
import { motion } from 'framer-motion';
import { Card } from './Card';
import { useGameStore } from '../store/gameStore';
import { haptics } from '../lib/haptics';
import { playSoundEffect } from '../hooks/useAudio';

export const Deck: React.FC = () => {
  const { deck, drawCard, gameState } = useGameStore();

  if (gameState !== 'selecting' && gameState !== 'shuffling') return null;

  const handleCardClick = (index: number) => {
    haptics.impact('light');
    playSoundEffect('flip');
    drawCard(index);
  };

  return (
    <div className="relative w-full h-96 flex items-center justify-center overflow-hidden">
      <div className="relative w-full max-w-lg h-60 flex justify-center items-end">
        {deck.map((card, index) => {
          // Fan calculation
          const totalCards = deck.length;
          const angle = (index - totalCards / 2) * 5; // 5 degrees per card
          const yOffset = Math.abs(index - totalCards / 2) * 5;

          return (
            <motion.div
              key={card.id}
              className="absolute origin-bottom"
              initial={{ rotate: 0, y: 0, x: 0 }}
              animate={gameState === 'selecting' ? { 
                rotate: angle, 
                y: yOffset,
                x: (index - totalCards / 2) * 15
              } : {
                rotate: 0,
                y: 0,
                x: 0
              }}
              transition={{ duration: 0.5, delay: index * 0.02 }}
              style={{ zIndex: index }}
            >
              <Card 
                card={card}
                isFlipped={false}
                onClick={() => handleCardClick(index)}
                className="w-24 h-40 hover:-translate-y-4 transition-transform shadow-lg"
              />
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
