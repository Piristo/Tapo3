
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Sparkles, RefreshCw } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { ZODIAC_SIGNS } from '../lib/zodiac';
import { ZodiacSelector } from './ZodiacSelector';
import { FULL_DECK } from '../lib/cards';
import { getHoroscopeInterpretation } from '../lib/ai';
import { TarotCard } from '../types/tarot';
import { haptics } from '../lib/haptics';
import { useAudio } from '../hooks/useAudio';

interface HoroscopeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const HoroscopeModal: React.FC<HoroscopeModalProps> = ({ isOpen, onClose }) => {
  const { zodiacSign, setZodiacSign } = useGameStore();
  const { playSound } = useAudio();
  const [step, setStep] = useState<'select' | 'drawing' | 'result'>('select');
  const [dailyCard, setDailyCard] = useState<{ card: TarotCard; orientation: 'upright' | 'reversed' } | null>(null);
  const [interpretation, setInterpretation] = useState<{
    keywords: string[];
    generalMeaning: string;
    advice: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Reset state when modal opens
  useEffect(() => {
    if (isOpen) {
      if (zodiacSign) {
        setStep('drawing');
        drawDailyCard();
      } else {
        setStep('select');
      }
    }
  }, [isOpen]);

  const drawDailyCard = async () => {
    // Only proceed if zodiacSign is set and we're not already loading or showing a result
    // This prevents double-execution if this function is called multiple times
    if (!zodiacSign || isLoading || dailyCard) return;

    setIsLoading(true);
    setInterpretation(null);
    
    // Simulate drawing delay
    setTimeout(async () => {
      // Pick random card
      const randomIndex = Math.floor(Math.random() * FULL_DECK.length);
      const card = FULL_DECK[randomIndex];
      const isReversed = Math.random() < 0.3;
      
      setDailyCard({ 
        card, 
        orientation: isReversed ? 'reversed' : 'upright' 
      });
      
      playSound('draw');
      haptics.impact('medium');

      // Get interpretation
      const sign = ZODIAC_SIGNS.find(s => s.id === zodiacSign);
      if (sign) {
        try {
          const result = await getHoroscopeInterpretation(
            sign.name,
            card.name,
            isReversed ? 'reversed' : 'upright'
          );
          setInterpretation(result);
          setStep('result');
          playSound('reveal');
        } catch (error) {
          console.error('Horoscope error:', error);
        } finally {
          setIsLoading(false);
        }
      }
    }, 500);
  };

  const handleSignSelect = () => {
    // Just change step, useEffect will trigger drawDailyCard
    setStep('drawing');
  };

  const handleChangeSign = () => {
    setZodiacSign(''); // Clear sign to force selection
    setStep('select');
    setDailyCard(null);
    setInterpretation(null);
  };

  const currentSign = ZODIAC_SIGNS.find(s => s.id === zodiacSign);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className="relative w-full max-w-lg bg-zinc-900 border border-zinc-800 rounded-2xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-purple-400" />
                <h2 className="text-lg font-serif font-bold text-zinc-100">
                  {currentSign ? `Гороскоп: ${currentSign.name}` : 'Гороскоп Таро'}
                </h2>
              </div>
              <div className="flex items-center gap-2">
                {currentSign && step === 'result' && (
                  <button 
                    onClick={handleChangeSign}
                    className="p-2 text-zinc-400 hover:text-zinc-100 transition-colors"
                    title="Сменить знак"
                  >
                    <RefreshCw className="w-4 h-4" />
                  </button>
                )}
                <button
                  onClick={onClose}
                  className="p-2 text-zinc-400 hover:text-zinc-100 transition-colors rounded-full hover:bg-zinc-800"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {step === 'select' && (
                <div className="space-y-4">
                  <p className="text-center text-zinc-400 mb-4">
                    Выберите свой знак зодиака для получения карты дня
                  </p>
                  <ZodiacSelector onSelect={handleSignSelect} />
                </div>
              )}

              {step === 'drawing' && (
                <div className="flex flex-col items-center justify-center h-64 gap-6">
                  <motion.div
                    animate={{ rotateY: 180 }}
                    transition={{ 
                      repeat: Infinity, 
                      duration: 1.5,
                      ease: "linear" 
                    }}
                    className="w-32 h-52 bg-gradient-to-br from-purple-900 to-indigo-900 rounded-xl border border-purple-500/30 shadow-lg"
                  >
                    <div className="w-full h-full flex items-center justify-center bg-[url('/pattern.png')] opacity-30 bg-repeat bg-[length:20px_20px]" />
                  </motion.div>
                  <p className="text-purple-300 animate-pulse">Звезды выбирают карту...</p>
                </div>
              )}

              {step === 'result' && dailyCard && (
                <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
                  {/* Card Display */}
                  <div className="flex flex-col items-center">
                    <div className={`
                      relative w-40 aspect-[2/3] rounded-xl overflow-hidden shadow-2xl border-2 border-zinc-700
                      ${dailyCard.orientation === 'reversed' ? 'rotate-180' : ''}
                    `}>
                      <img 
                        src={dailyCard.card.image} 
                        alt={dailyCard.card.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <h3 className="mt-4 text-xl font-bold text-zinc-100">
                      {dailyCard.card.name}
                    </h3>
                    <span className="text-sm text-zinc-500">
                      {dailyCard.orientation === 'reversed' ? 'Перевернутая' : 'Прямая'}
                    </span>
                  </div>

                  {/* Interpretation */}
                  {isLoading ? (
                    <div className="space-y-3">
                      <div className="h-4 bg-zinc-800 rounded w-3/4 animate-pulse mx-auto" />
                      <div className="h-4 bg-zinc-800 rounded w-1/2 animate-pulse mx-auto" />
                      <div className="h-20 bg-zinc-800 rounded w-full animate-pulse" />
                    </div>
                  ) : interpretation && (
                    <div className="space-y-6">
                      {/* Keywords */}
                      <div className="flex flex-wrap justify-center gap-2">
                        {interpretation.keywords.map((keyword, i) => (
                          <span 
                            key={i}
                            className="px-3 py-1 text-xs font-medium text-purple-200 bg-purple-900/30 border border-purple-500/30 rounded-full"
                          >
                            {keyword}
                          </span>
                        ))}
                      </div>

                      {/* Meaning */}
                      <div className="bg-zinc-800/50 rounded-xl p-4 border border-zinc-700/50">
                        <h4 className="text-sm font-bold text-zinc-400 mb-2 uppercase tracking-wider">Гороскоп</h4>
                        <p className="text-zinc-200 leading-relaxed text-sm">
                          {interpretation.generalMeaning}
                        </p>
                      </div>

                      {/* Advice */}
                      <div className="bg-indigo-900/20 rounded-xl p-4 border border-indigo-500/30">
                        <h4 className="text-sm font-bold text-indigo-400 mb-2 uppercase tracking-wider">Совет Звезд</h4>
                        <p className="text-indigo-100 leading-relaxed text-sm italic">
                          "{interpretation.advice}"
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
