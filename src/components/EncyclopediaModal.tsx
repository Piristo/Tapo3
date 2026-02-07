import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, BookOpen, Search, Filter } from 'lucide-react';
import { FULL_DECK } from '../lib/cards';
import { TarotCard } from '../types/tarot';
import { cn } from '../lib/utils';

interface EncyclopediaModalProps {
  onClose: () => void;
}

type FilterType = 'all' | 'major' | 'wands' | 'cups' | 'swords' | 'pentacles';

export const EncyclopediaModal: React.FC<EncyclopediaModalProps> = ({ onClose }) => {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCard, setSelectedCard] = useState<TarotCard | null>(null);

  const filteredCards = useMemo(() => {
    return FULL_DECK.filter(card => {
      const matchesSearch = card.name.toLowerCase().includes(searchQuery.toLowerCase());
      
      if (!matchesSearch) return false;
      
      if (activeFilter === 'all') return true;
      if (activeFilter === 'major') return card.arcana === 'Major';
      if (activeFilter === 'wands') return card.suit === 'Wands';
      if (activeFilter === 'cups') return card.suit === 'Cups';
      if (activeFilter === 'swords') return card.suit === 'Swords';
      if (activeFilter === 'pentacles') return card.suit === 'Pentacles';
      
      return true;
    });
  }, [activeFilter, searchQuery]);

  const FilterButton = ({ type, label }: { type: FilterType, label: string }) => (
    <button
      onClick={() => setActiveFilter(type)}
      className={cn(
        "px-3 py-1 rounded-full text-xs font-medium transition-colors border",
        activeFilter === type
          ? "bg-gold-500 text-mystic-900 border-gold-500"
          : "bg-mystic-800 text-mystic-400 border-mystic-700 hover:border-gold-500/50"
      )}
    >
      {label}
    </button>
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.95 }}
        className="relative w-full max-w-4xl bg-mystic-900 border border-gold-500/30 rounded-2xl shadow-2xl h-[85vh] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-6 border-b border-mystic-800 flex justify-between items-center bg-mystic-950/50 shrink-0">
          <h2 className="text-2xl font-serif text-gold-400 flex items-center gap-2">
            <BookOpen className="w-6 h-6" /> Энциклопедия Таро
          </h2>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-mystic-800 rounded-full transition-colors text-mystic-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Sidebar / Filters (Mobile adapted) */}
          <div className="w-full md:w-1/3 border-r border-mystic-800 flex flex-col bg-mystic-900/50">
            <div className="p-4 border-b border-mystic-800 space-y-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-mystic-500 w-4 h-4" />
                <input 
                  type="text"
                  placeholder="Поиск карты..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-mystic-950 border border-mystic-700 rounded-lg pl-9 pr-4 py-2 text-sm text-mystic-100 focus:outline-none focus:border-gold-500/50 placeholder:text-mystic-600"
                />
              </div>
              
              <div className="flex flex-wrap gap-2">
                <FilterButton type="all" label="Все" />
                <FilterButton type="major" label="Старшие" />
                <FilterButton type="wands" label="Жезлы" />
                <FilterButton type="cups" label="Кубки" />
                <FilterButton type="swords" label="Мечи" />
                <FilterButton type="pentacles" label="Пентакли" />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-gold-500/20">
              {filteredCards.map(card => (
                <div 
                  key={card.id}
                  onClick={() => setSelectedCard(card)}
                  className={cn(
                    "p-3 rounded-lg mb-1 cursor-pointer flex items-center gap-3 transition-colors",
                    selectedCard?.id === card.id 
                      ? "bg-mystic-800 border border-gold-500/30" 
                      : "hover:bg-mystic-800/30 border border-transparent"
                  )}
                >
                  <div className="w-8 h-12 bg-mystic-950 rounded overflow-hidden shrink-0">
                     <img src={card.image} alt="" className="w-full h-full object-cover opacity-80" />
                  </div>
                  <span className={cn("text-sm font-serif", selectedCard?.id === card.id ? "text-gold-400" : "text-mystic-300")}>
                    {card.name}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Details Panel */}
          <div className="hidden md:flex flex-1 bg-mystic-950/30 flex-col relative overflow-y-auto scrollbar-thin scrollbar-thumb-gold-500/20">
            {selectedCard ? (
              <div className="p-8">
                 <div className="flex gap-8 items-start">
                    <div className="w-64 shrink-0 rounded-xl overflow-hidden border-4 border-mystic-800 shadow-2xl relative group">
                      <img src={selectedCard.image} alt={selectedCard.name} className="w-full h-auto object-cover" />
                      <div className="absolute inset-0 bg-gradient-to-t from-mystic-900/60 to-transparent"></div>
                    </div>
                    
                    <div className="flex-1">
                      <h3 className="text-3xl font-serif text-gold-400 mb-2">{selectedCard.name}</h3>
                      <div className="flex gap-2 mb-6">
                        <span className="px-3 py-1 bg-mystic-800 rounded-full text-xs text-mystic-400 uppercase tracking-wider">
                          {selectedCard.arcana === 'Major' ? 'Старший Аркан' : 'Младший Аркан'}
                        </span>
                        {selectedCard.suit && (
                           <span className="px-3 py-1 bg-mystic-800 rounded-full text-xs text-mystic-400 uppercase tracking-wider">
                             {selectedCard.suit === 'Wands' ? 'Стихия Огня' : 
                              selectedCard.suit === 'Cups' ? 'Стихия Воды' :
                              selectedCard.suit === 'Swords' ? 'Стихия Воздуха' : 'Стихия Земли'}
                           </span>
                        )}
                      </div>
                      
                      <div className="prose prose-invert prose-gold max-w-none">
                        <p className="text-lg leading-relaxed text-mystic-200">
                          {selectedCard.description}
                        </p>
                      </div>
                    </div>
                 </div>
              </div>
            ) : (
              <div className="flex-1 flex flex-col items-center justify-center text-mystic-600 opacity-50">
                <BookOpen size={64} className="mb-4 stroke-1" />
                <p className="text-xl font-serif">Выберите карту для изучения</p>
              </div>
            )}
          </div>
        </div>
        
        {/* Mobile Detail Modal (Overlay) */}
        <AnimatePresence>
          {selectedCard && (
            <motion.div 
               initial={{ y: '100%' }}
               animate={{ y: 0 }}
               exit={{ y: '100%' }}
               className="md:hidden absolute inset-0 bg-mystic-900 z-10 flex flex-col"
            >
               <div className="p-4 border-b border-mystic-800 flex justify-between items-center bg-mystic-950">
                  <h3 className="text-xl font-serif text-gold-400">{selectedCard.name}</h3>
                  <button onClick={() => setSelectedCard(null)} className="p-2">
                    <ChevronDown className="text-mystic-400" />
                  </button>
               </div>
               <div className="flex-1 overflow-y-auto p-6">
                  <div className="w-48 mx-auto mb-6 rounded-lg overflow-hidden border-2 border-mystic-700 shadow-lg">
                    <img src={selectedCard.image} alt={selectedCard.name} className="w-full h-auto" />
                  </div>
                  <p className="text-mystic-200 leading-relaxed text-center">
                    {selectedCard.description}
                  </p>
               </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
};