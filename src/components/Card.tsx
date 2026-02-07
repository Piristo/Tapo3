import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '../lib/utils';
import { TarotCard } from '../types/tarot';

interface CardProps {
  card?: TarotCard;
  isFlipped: boolean;
  onClick?: () => void;
  className?: string;
  isReversed?: boolean;
}

export const Card: React.FC<CardProps> = ({ card, isFlipped, onClick, className, isReversed = false }) => {
  const [imageError, setImageError] = useState(false);

  // Mystical Tarot Back Pattern
  const backPatternStyle = {
    backgroundColor: '#0f0916', // Deepest Void
    backgroundImage: `
      radial-gradient(circle at center, rgba(139, 92, 246, 0.15) 0%, transparent 60%),
      repeating-conic-gradient(from 0deg, rgba(255, 215, 0, 0.03) 0deg, transparent 10deg, rgba(255, 215, 0, 0.03) 20deg)
    `
  };

  return (
    <div className={cn("relative w-56 h-96 perspective-1000 cursor-pointer group", className)} onClick={onClick}>
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        initial={{ rotateY: isFlipped ? 180 : 0 }} // Ensure initial state matches prop
        transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }} // Slower, smoother flip
        style={{ transformStyle: 'preserve-3d' }}
      >
        {/* Back of Card (The "Shirt") */}
        <div 
          className="absolute w-full h-full backface-hidden rounded-xl border border-mystic-700 shadow-2xl overflow-hidden bg-[#0f0916]"
          style={{ backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          <div className="w-full h-full relative" style={backPatternStyle}>
            {/* Inner Border Frame */}
            <div className="absolute inset-3 border border-gold-500/30 rounded opacity-60"></div>
            <div className="absolute inset-4 border border-gold-500/20 rounded opacity-40"></div>
            
            {/* Central Mystical Symbol (Geometric Star) */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 flex items-center justify-center opacity-80">
               <div className="absolute w-24 h-24 border border-gold-500/30 rotate-45 transform"></div>
               <div className="absolute w-24 h-24 border border-gold-500/30 rotate-0 transform"></div>
               <div className="absolute w-16 h-16 border border-gold-400/20 rounded-full"></div>
               <div className="w-2 h-2 bg-gold-400 rounded-full shadow-[0_0_10px_#ffd700]"></div>
            </div>
          </div>
        </div>

        {/* Front of Card */}
        <div 
          className="absolute w-full h-full backface-hidden rounded-xl bg-[#f4e4bc] text-mystic-900 shadow-2xl overflow-hidden flex flex-col items-center p-2"
          style={{ transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden' }}
        >
          {/* Paper Texture Overlay */}
          <div className="absolute inset-0 opacity-30 pointer-events-none mix-blend-multiply bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')]"></div>

          <div className={cn("w-full h-full border-4 border-mystic-900 rounded-lg flex flex-col items-center p-1 overflow-hidden relative z-10")}>
             {card?.image && !imageError ? (
               <img 
                 src={card.image} 
                 alt={card.name} 
                 className={cn("w-full h-full object-cover rounded border border-mystic-900/20", isReversed && "rotate-180")}
                 onError={() => setImageError(true)}
               />
             ) : (
               <div className="w-full h-full bg-mystic-100 rounded flex flex-col items-center justify-center p-4 text-center border border-mystic-900/20">
                  <span className="text-5xl mb-4 text-mystic-800">⚜️</span>
                  <span className="font-serif font-bold text-xl text-mystic-900 uppercase tracking-widest">{card?.name}</span>
               </div>
             )}
             
             {/* Name Overlay at bottom */}
             <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-mystic-900 to-mystic-900/80 p-3 text-center border-t-2 border-gold-500">
                <h3 className="text-gold-100 font-serif font-bold text-lg tracking-wide">{card?.name}</h3>
                {isReversed && <p className="text-red-400 text-[10px] font-bold uppercase tracking-widest mt-1">Перевернутая</p>}
             </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
