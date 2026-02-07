import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, User } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { PERSONAS } from '../types/personas';
import { cn } from '../lib/utils';

export const PersonaSelector: React.FC = () => {
  const { selectedPersona, selectPersona } = useGameStore();

  return (
    <div className="w-full max-w-md mx-auto mt-8 mb-8">
      <div className="flex items-center gap-2 mb-4 px-2">
        <User className="text-gold-400 w-5 h-5" />
        <h2 className="text-gold-100 font-serif text-lg tracking-wider uppercase">Кто гадает?</h2>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {PERSONAS.map((persona) => {
          const isSelected = selectedPersona.id === persona.id;

          return (
            <motion.div
              key={persona.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => selectPersona(persona.id)}
              className={cn(
                "relative p-4 rounded-xl border cursor-pointer transition-all duration-300 overflow-hidden group",
                isSelected 
                  ? "bg-mystic-800 border-gold-500 shadow-[0_0_15px_rgba(255,215,0,0.2)]" 
                  : "bg-mystic-900/50 border-mystic-700 hover:border-gold-500/50 hover:bg-mystic-800/50"
              )}
            >
              <div className="flex items-start gap-4 relative z-10">
                <div className="text-3xl bg-mystic-950 p-2 rounded-full border border-gold-500/20">
                    {persona.icon}
                </div>
                
                <div className="flex-1 text-left">
                  <div className="flex justify-between items-center mb-1">
                    <h3 className={cn("font-serif font-bold tracking-wide", isSelected ? "text-gold-400" : "text-mystic-200")}>
                      {persona.name}
                    </h3>
                    {isSelected && <Sparkles className="w-4 h-4 text-gold-400 animate-pulse" />}
                  </div>
                  <p className="text-xs text-mystic-400 leading-relaxed">
                    {persona.description}
                  </p>
                </div>
              </div>

              {/* Selection Indicator Background */}
              {isSelected && (
                <div className="absolute inset-0 bg-gradient-to-r from-gold-500/5 to-transparent pointer-events-none" />
              )}
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};