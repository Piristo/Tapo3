import React, { useEffect, useState } from 'react';
import { useGameStore } from './store/gameStore';
import { Card } from './components/Card';
import { Deck } from './components/Deck';
import { SpreadSelector } from './components/SpreadSelector';
import { PersonaSelector } from './components/PersonaSelector';
import { HistoryModal } from './components/HistoryModal';
import { EncyclopediaModal } from './components/EncyclopediaModal';
import { ChatModal } from './components/ChatModal';
import { HoroscopeModal } from './components/HoroscopeModal';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, RefreshCw, ChevronLeft, History, BookOpen, Share2, Volume2, VolumeX, MessageCircle, Sun } from 'lucide-react';
import { haptics } from './lib/haptics';
import { useAudio } from './hooks/useAudio';

// Background Particles Component
const MysticalBackground = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {/* Fog Layers */}
    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-20 animate-pulse"></div>
    
    {/* Floating Particles */}
    {[...Array(20)].map((_, i) => (
      <motion.div
        key={i}
        className="absolute w-1 h-1 bg-gold-400 rounded-full blur-[1px]"
        initial={{ 
          x: Math.random() * window.innerWidth, 
          y: Math.random() * window.innerHeight,
          opacity: Math.random() * 0.5 + 0.2
        }}
        animate={{ 
          y: [null, Math.random() * -100],
          opacity: [null, 0]
        }}
        transition={{ 
          duration: Math.random() * 10 + 10, 
          repeat: Infinity, 
          ease: "linear" 
        }}
      />
    ))}
  </div>
);

function App() {
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);
  const [isEncyclopediaOpen, setIsEncyclopediaOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isHoroscopeOpen, setIsHoroscopeOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(true); // Default muted to avoid autoplay issues
  
  const { playSound, playAmbient, stopAmbient } = useAudio();

  const handleShare = async () => {
    if (readingResult) {
      const shareText = `🔮 Мой расклад Таро: ${selectedSpread.name}\n\n${drawnCards.map(d => `${d.card.name} (${d.orientation})`).join(', ')}\n\n✨ ${readingResult.advice}\n\nУзнай свою судьбу в Mystical Tarot AI`;
      
      if (navigator.share) {
        try {
          await navigator.share({
            title: 'Mystical Tarot Reading',
            text: shareText,
            url: window.location.href
          });
        } catch (error) {
          console.log('Error sharing:', error);
        }
      } else {
        // Fallback to clipboard
        navigator.clipboard.writeText(shareText);
        haptics.notification('success');
        alert('Результат скопирован в буфер обмена!');
      }
    }
  };

  const playSoundEffect = (sound: string) => {
    playSound(sound as any);
  };

  const { 
    gameState, 
    shuffleDeck, 
    drawnCards, 
    readingResult, 
    interpretReading, 
    resetGame,
    resetToMenu,
    selectedSpread
  } = useGameStore();

  useEffect(() => {
    if (gameState === 'revealing') {
      const timer = setTimeout(() => {
        interpretReading();
      }, 1500); // Wait for flip animation
      return () => clearTimeout(timer);
    }
  }, [gameState, interpretReading]);

  return (
    <div className="min-h-screen bg-[#1a1025] text-mystic-100 flex flex-col items-center justify-center p-4 overflow-hidden relative font-serif">
      {/* Deep Mystical Gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#2d1b3e_0%,_#1a1025_60%,_#0f0916_100%)]"></div>
      
      <MysticalBackground />
      
      <header className="absolute top-4 w-full flex justify-between items-center px-6 z-10">
        <div className="flex items-center gap-2">
          {gameState !== 'menu' && (
            <button onClick={() => { haptics.selection(); resetToMenu(); }} className="mr-2 p-2 rounded-full hover:bg-mystic-800/50 transition-colors border border-transparent hover:border-gold-500/30">
              <ChevronLeft className="text-gold-400" />
            </button>
          )}
          <Sparkles className="text-gold-500 w-5 h-5" />
          <h1 className="text-xl font-bold text-gold-500 tracking-[0.2em] hidden sm:block uppercase border-b border-gold-500/30 pb-1">Mystical Tarot</h1>
        </div>
        
        <div className="flex gap-2">
          {/* Horoscope Button */}
          <button 
            onClick={() => { haptics.impact('light'); setIsHoroscopeOpen(true); }}
            className="p-2 text-mystic-400 hover:text-gold-400 transition-colors rounded-full hover:bg-mystic-800/50"
            title="Гороскоп"
          >
            <Sun size={24} />
          </button>

          {/* Encyclopedia Button */}
          <button 
            onClick={() => { haptics.impact('light'); setIsEncyclopediaOpen(true); }}
            className="p-2 text-mystic-400 hover:text-gold-400 transition-colors rounded-full hover:bg-mystic-800/50"
            title="Энциклопедия Таро"
          >
            <BookOpen size={24} />
          </button>

          {/* History Button */}
          <button 
            onClick={() => { haptics.impact('light'); setIsHistoryOpen(true); }}
            className="p-2 text-mystic-400 hover:text-gold-400 transition-colors rounded-full hover:bg-mystic-800/50"
            title="История гаданий"
          >
            <History size={24} />
          </button>
        </div>
      </header>

      {/* Modals */}
      <AnimatePresence>
        {isHistoryOpen && <HistoryModal onClose={() => setIsHistoryOpen(false)} />}
        {isEncyclopediaOpen && <EncyclopediaModal onClose={() => setIsEncyclopediaOpen(false)} />}
        {isChatOpen && (
          <ChatModal 
            isOpen={isChatOpen} 
            onClose={() => setIsChatOpen(false)} 
            context={
              drawnCards.length > 0 && readingResult
                ? `Карты: ${drawnCards.map(d => `${d.card.name} (${d.orientation})`).join(', ')}. Толкование: ${readingResult.generalMeaning}`
                : "Пользователь пока не сделал расклад, но хочет поговорить."
            }
          />
        )}
        {isHoroscopeOpen && <HoroscopeModal isOpen={isHoroscopeOpen} onClose={() => setIsHoroscopeOpen(false)} />}
      </AnimatePresence>

      <main className="z-10 w-full max-w-md flex flex-col items-center min-h-[600px] justify-center">
        <AnimatePresence mode="wait">
          
          {/* MENU STATE - SPREAD SELECTION */}
          {gameState === 'menu' && (
            <motion.div
              key="menu"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              className="w-full"
            >
              <SpreadSelector />
              <PersonaSelector />
            </motion.div>
          )}

          {/* INTRO STATE */}
          {gameState === 'intro' && (
            <motion.div 
              key="intro"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="text-center space-y-8 relative"
            >
              {/* Decorative Circle */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 border border-gold-500/10 rounded-full animate-[spin_10s_linear_infinite]"></div>
              
              <h2 className="text-4xl font-serif text-transparent bg-clip-text bg-gradient-to-b from-gold-300 to-gold-600 drop-shadow-sm">
                {selectedSpread.name}
              </h2>
              <p className="text-mystic-300 px-4 leading-relaxed italic">
                {selectedSpread.description}
                <br/>
                <span className="text-xs text-gold-500/70 mt-4 block uppercase tracking-widest">
                  Карт в раскладе: {selectedSpread.cardCount}
                </span>
              </p>
              <button 
                onClick={shuffleDeck}
                className="px-10 py-4 bg-gradient-to-r from-mystic-800 to-mystic-900 border border-gold-500/50 rounded-full text-gold-400 font-bold shadow-[0_0_20px_rgba(255,215,0,0.1)] hover:shadow-[0_0_30px_rgba(255,215,0,0.2)] hover:scale-105 transition-all uppercase tracking-widest text-sm"
              >
                Начать ритуал
              </button>
            </motion.div>
          )}

          {/* SHUFFLING & SELECTING STATE */}
          {(gameState === 'shuffling' || gameState === 'selecting') && (
            <motion.div
              key="deck"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="w-full"
            >
              <div className="text-center mb-12">
                <p className="text-2xl animate-pulse text-gold-400 font-serif tracking-wide">
                  {gameState === 'shuffling' ? 'Энергия карт пробуждается...' : `Выберите карту ${drawnCards.length + 1} из ${selectedSpread.cardCount}`}
                </p>
              </div>
              <Deck />
            </motion.div>
          )}

          {/* REVEALING & RESULT STATE */}
          {(gameState === 'revealing' || gameState === 'interpreting' || gameState === 'result') && drawnCards.length > 0 && (
             <motion.div
               key="result"
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               className="flex flex-col items-center w-full"
             >
               {/* Display Cards Grid */}
               <div className={selectedSpread.cardCount > 1 ? "flex gap-4 mb-8 overflow-x-auto p-4 w-full justify-center" : "mb-8"}>
                 {drawnCards.map((drawn, index) => (
                   <div key={index} className="flex flex-col items-center gap-2">
                      <Card 
                        card={drawn.card} 
                        isFlipped={true} 
                        isReversed={drawn.orientation === 'reversed'}
                        className={selectedSpread.cardCount > 1 ? "w-28 h-48" : "scale-110"}
                      />
                      {selectedSpread.cardCount > 1 && (
                        <span className="text-[10px] text-gold-400 uppercase tracking-[0.2em] border-t border-gold-500/30 pt-1">{drawn.position}</span>
                      )}
                   </div>
                 ))}
               </div>
               
               {gameState === 'interpreting' && (
                 <div className="text-center space-y-4">
                   <div className="relative w-16 h-16 mx-auto">
                      <div className="absolute inset-0 border-t-2 border-gold-500 rounded-full animate-spin"></div>
                      <Sparkles className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 text-gold-400 animate-pulse" />
                   </div>
                   <p className="text-mystic-300 font-serif italic">Звезды шепчут ответ...</p>
                 </div>
               )}

               {gameState === 'result' && readingResult && (
                 <motion.div 
                   initial={{ opacity: 0, y: 40 }}
                   animate={{ opacity: 1, y: 0 }}
                   className="bg-mystic-900/90 backdrop-blur-md p-8 rounded-t-3xl border-t border-gold-500/30 shadow-[0_-10px_40px_rgba(0,0,0,0.5)] w-full max-h-[500px] overflow-y-auto relative"
                 >
                   <div className="w-12 h-1 bg-gold-500/20 rounded-full mx-auto mb-6"></div>

                   {selectedSpread.cardCount === 1 && (
                     <h3 className="text-3xl font-serif text-gold-400 mb-4 border-b border-gold-500/20 pb-4 text-center">
                       {drawnCards[0].card.name}
                       {drawnCards[0].orientation === 'reversed' && <span className="block text-sm text-red-400 mt-1 uppercase tracking-widest opacity-80">Перевернутая</span>}
                     </h3>
                   )}
                   
                   <div className="flex flex-wrap justify-center gap-2 mb-6">
                     {readingResult.keywords.map((kw, i) => (
                       <span key={i} className="px-3 py-1 bg-gold-900/30 border border-gold-500/20 rounded-full text-xs text-gold-300 uppercase tracking-wider">
                         {kw}
                       </span>
                     ))}
                   </div>

                   <div className="space-y-6 text-base leading-relaxed text-mystic-100 font-light">
                     <p className="whitespace-pre-line drop-shadow-sm">{readingResult.generalMeaning}</p>
                     
                     <div className="bg-gradient-to-br from-mystic-800 to-mystic-900 p-6 rounded-xl border border-gold-500/30 relative overflow-hidden">
                       <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-gold-500/50 to-transparent"></div>
                       <h4 className="text-gold-500 text-sm font-bold uppercase tracking-widest mb-2 flex items-center gap-2">
                         <Sparkles size={14} /> Совет карт
                       </h4>
                       <p className="italic text-gold-100/90">"{readingResult.advice}"</p>
                     </div>
                   </div>

                   {/* Chat Button (Upsell) */}
                   <button 
                     onClick={() => { haptics.impact('medium'); playSoundEffect('click'); setIsChatOpen(true); }}
                     className="w-full mb-4 py-4 bg-gradient-to-r from-gold-600 to-gold-400 rounded-xl text-mystic-950 font-bold uppercase tracking-widest shadow-[0_0_20px_rgba(255,215,0,0.3)] hover:shadow-[0_0_30px_rgba(255,215,0,0.5)] hover:scale-[1.02] transition-all flex items-center justify-center gap-2 animate-pulse"
                   >
                     <MessageCircle size={20} />
                     Спросить Таролога
                   </button>

                   <div className="flex gap-4 mt-8">
                     <button 
                       onClick={handleShare}
                       className="flex-1 py-4 flex items-center justify-center gap-2 bg-mystic-800 border border-gold-500/30 rounded-lg text-gold-400 hover:bg-gold-500/10 transition-colors uppercase tracking-widest text-xs font-bold"
                     >
                       <Share2 size={16} />
                       Поделиться
                     </button>

                     <button 
                       onClick={resetGame}
                       className="flex-1 py-4 flex items-center justify-center gap-2 bg-gold-500 text-mystic-900 rounded-lg hover:bg-gold-400 transition-colors uppercase tracking-widest text-xs font-bold shadow-lg shadow-gold-500/20"
                     >
                       <RefreshCw size={16} />
                       Новый ритуал
                     </button>
                   </div>
                 </motion.div>
               )}
             </motion.div>
          )}

        </AnimatePresence>
      </main>
    </div>
  );
}

export default App;
