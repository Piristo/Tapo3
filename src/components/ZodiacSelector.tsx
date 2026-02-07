
import React from 'react';
import { motion } from 'framer-motion';
import { ZODIAC_SIGNS } from '../lib/zodiac';
import { useGameStore } from '../store/gameStore';
import { haptics } from '../lib/haptics';
import { useAudio } from '../hooks/useAudio';

interface ZodiacSelectorProps {
  onSelect: () => void;
}

export const ZodiacSelector: React.FC<ZodiacSelectorProps> = ({ onSelect }) => {
  const { setZodiacSign, zodiacSign } = useGameStore();
  const { playSound } = useAudio();

  const handleSelect = (signId: string) => {
    playSound('click');
    haptics.impact('light');
    setZodiacSign(signId);
    onSelect();
  };

  return (
    <div className="grid grid-cols-3 gap-3">
      {ZODIAC_SIGNS.map((sign) => (
        <motion.button
          key={sign.id}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => handleSelect(sign.id)}
          className={`
            relative p-3 rounded-xl border flex flex-col items-center justify-center gap-2
            transition-colors duration-200
            ${zodiacSign === sign.id 
              ? 'bg-purple-900/50 border-purple-500 text-purple-100' 
              : 'bg-zinc-800/50 border-zinc-700 text-zinc-400 hover:bg-zinc-700/50 hover:text-zinc-200'}
          `}
        >
          <span className="text-3xl">{sign.symbol}</span>
          <div className="text-center">
            <div className="text-xs font-medium">{sign.name}</div>
            <div className="text-[10px] opacity-60 leading-tight mt-1">{sign.dates}</div>
          </div>
        </motion.button>
      ))}
    </div>
  );
};
