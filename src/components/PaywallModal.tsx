import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, X, Loader2, CheckCircle } from 'lucide-react';
import { Spread } from '../types/spreads';

interface PaywallModalProps {
  isOpen: boolean;
  onClose: () => void;
  onPurchase: () => void;
  spread: Spread;
}

export const PaywallModal: React.FC<PaywallModalProps> = ({ isOpen, onClose, onPurchase, spread }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handlePurchase = () => {
    setIsProcessing(true);
    // Simulate payment delay
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      // Wait a bit to show success state before closing
      setTimeout(() => {
        onPurchase();
        setIsSuccess(false); // Reset for next time
      }, 1500);
    }, 2000);
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        />

        {/* Modal */}
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="relative w-full max-w-sm bg-mystic-800 border border-gold-500/30 rounded-2xl p-6 shadow-2xl overflow-hidden"
        >
          {/* Close Button */}
          <button 
            onClick={onClose}
            className="absolute top-4 right-4 text-mystic-400 hover:text-white"
            disabled={isProcessing || isSuccess}
          >
            <X size={24} />
          </button>

          {isSuccess ? (
            <div className="flex flex-col items-center justify-center py-8 space-y-4">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-green-400"
              >
                <CheckCircle size={64} />
              </motion.div>
              <h3 className="text-2xl font-serif text-white">Успешно!</h3>
              <p className="text-mystic-300 text-center">Расклад "{spread.name}" теперь доступен.</p>
            </div>
          ) : (
            <>
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-gold-500/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-gold-500/30">
                  <Star className="w-8 h-8 text-gold-400 fill-gold-400" />
                </div>
                <h3 className="text-xl font-serif text-white mb-2">Premium Расклад</h3>
                <p className="text-gold-400 font-bold text-lg">{spread.name}</p>
                <p className="text-mystic-300 text-sm mt-2">{spread.description}</p>
              </div>

              <div className="bg-mystic-900/50 rounded-xl p-4 mb-6 border border-mystic-700">
                <ul className="space-y-2 text-sm text-mystic-200">
                  <li className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-gold-500" />
                    Глубокий анализ {spread.cardCount} карт
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-gold-500" />
                    Персональные рекомендации AI
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle size={14} className="text-gold-500" />
                    Доступ навсегда
                  </li>
                </ul>
              </div>

              <button
                onClick={handlePurchase}
                disabled={isProcessing}
                className="w-full py-3 bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-mystic-900 font-bold rounded-xl flex items-center justify-center gap-2 transition-all transform active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isProcessing ? (
                  <>
                    <Loader2 className="animate-spin" size={20} />
                    Обработка...
                  </>
                ) : (
                  <>
                    Разблокировать за 50 <Star size={16} className="fill-mystic-900" />
                  </>
                )}
              </button>
              
              <p className="text-center text-xs text-mystic-500 mt-4">
                Тестовая оплата. Деньги не списываются.
              </p>
            </>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
