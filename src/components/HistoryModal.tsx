import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, ChevronDown, ChevronUp, Trash2 } from 'lucide-react';
import { useGameStore } from '../store/gameStore';

interface HistoryModalProps {
  onClose: () => void;
}

export const HistoryModal: React.FC<HistoryModalProps> = ({ onClose }) => {
  const { history, clearHistory } = useGameStore();
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const toggleExpand = (id: string) => {
    setExpandedId(expandedId === id ? null : id);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-2xl bg-mystic-900 border border-gold-500/30 rounded-2xl shadow-2xl max-h-[80vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b border-mystic-800 flex justify-between items-center bg-mystic-950/50">
          <h2 className="text-2xl font-serif text-gold-400 flex items-center gap-2">
            <Calendar className="w-6 h-6" /> История гаданий
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-mystic-800 rounded-full transition-colors text-mystic-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-thin scrollbar-thumb-gold-500/20 scrollbar-track-mystic-900">
          {history.length === 0 ? (
            <div className="text-center text-mystic-500 py-12">
              <p className="text-lg italic">История пока пуста...</p>
              <p className="text-sm mt-2">Проведите свой первый ритуал.</p>
            </div>
          ) : (
            history.map((entry) => (
              <div 
                key={entry.id} 
                className="bg-mystic-800/30 border border-mystic-700 rounded-xl overflow-hidden transition-all hover:border-gold-500/30"
              >
                <div 
                  onClick={() => toggleExpand(entry.id)}
                  className="p-4 flex justify-between items-center cursor-pointer hover:bg-mystic-800/50"
                >
                  <div>
                    <h3 className="text-gold-100 font-serif font-bold text-lg">{entry.spreadName}</h3>
                    <p className="text-xs text-mystic-400 mt-1">
                      {new Date(entry.date).toLocaleDateString()} • {new Date(entry.date).toLocaleTimeString()}
                    </p>
                  </div>
                  {expandedId === entry.id ? <ChevronUp className="text-gold-500" /> : <ChevronDown className="text-mystic-500" />}
                </div>

                <AnimatePresence>
                  {expandedId === entry.id && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="border-t border-mystic-700/50"
                    >
                      <div className="p-4 bg-mystic-950/30 text-sm text-mystic-200 space-y-4">
                        {/* Cards Summary */}
                        <div className="flex gap-2 overflow-x-auto pb-2">
                          {entry.cards.map((drawn, idx) => (
                            <div key={idx} className="min-w-[60px] flex flex-col items-center">
                              <div className="w-10 h-16 bg-mystic-800 rounded border border-gold-500/20 mb-1 overflow-hidden">
                                <img src={drawn.card.image} className="w-full h-full object-cover opacity-70" alt="" />
                              </div>
                              <span className="text-[9px] text-center leading-tight truncate w-full">{drawn.card.name}</span>
                            </div>
                          ))}
                        </div>
                        
                        <div>
                            <h4 className="text-gold-400 font-bold uppercase text-xs tracking-wider mb-1">Толкование</h4>
                            <p className="whitespace-pre-line leading-relaxed opacity-90">{entry.result.generalMeaning}</p>
                        </div>
                        
                        <div className="bg-mystic-800/50 p-3 rounded border border-gold-500/10">
                            <h4 className="text-gold-400 font-bold uppercase text-xs tracking-wider mb-1">Совет</h4>
                            <p className="italic text-gold-100/80">{entry.result.advice}</p>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {history.length > 0 && (
          <div className="p-4 border-t border-mystic-800 bg-mystic-950/50 flex justify-end">
             <button 
               onClick={clearHistory}
               className="text-red-400 hover:text-red-300 text-xs uppercase tracking-widest flex items-center gap-2 px-4 py-2 hover:bg-red-900/10 rounded transition-colors"
             >
               <Trash2 size={14} /> Очистить историю
             </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};