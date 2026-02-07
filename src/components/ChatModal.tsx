import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, Sparkles, MessageCircle } from 'lucide-react';
import { useGameStore } from '../store/gameStore';
import { chatWithTarotReader, ChatMessage } from '../lib/ai';
import { playSoundEffect } from '../hooks/useAudio';
import { haptics } from '../lib/haptics';

interface ChatModalProps {
  onClose: () => void;
}

export const ChatModal: React.FC<ChatModalProps> = ({ onClose }) => {
  const { readingResult, drawnCards, selectedPersona } = useGameStore();
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Initial greeting
  useEffect(() => {
    if (messages.length === 0) {
      const initialGreeting = selectedPersona.id === 'shaman' 
        ? "Энергия карт еще пульсирует. Что ты хочешь узнать?"
        : selectedPersona.id === 'oracle'
        ? "Завеса приоткрыта. Задай свой вопрос, искатель."
        : "Здравствуй. Я чувствую, что у тебя остались вопросы. Спрашивай, не стесняйся.";
      
      setMessages([{ role: 'assistant', content: initialGreeting }]);
    }
  }, []);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', content: userMsg }]);
    setIsLoading(true);
    playSoundEffect('click');

    // Context construction
    const cardsDesc = drawnCards.map(d => `${d.card.name} (${d.orientation === 'reversed' ? 'Перевернутая' : 'Прямая'})`).join(', ');
    const context = `
      Расклад: ${cardsDesc}
      Толкование: ${readingResult?.generalMeaning}
      Совет: ${readingResult?.advice}
    `;

    // Filter history to send only last few messages to save tokens/context window if needed, 
    // but for now sending all user/assistant messages (excluding initial system prompt which is handled in lib)
    const historyToSend = messages.filter(m => m.role !== 'system');

    const response = await chatWithTarotReader(historyToSend, userMsg, context, selectedPersona);

    setMessages(prev => [...prev, { role: 'assistant', content: response }]);
    setIsLoading(false);
    playSoundEffect('reveal');
    haptics.notification('success');
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4 bg-black/60 backdrop-blur-sm">
      <motion.div 
        initial={{ opacity: 0, y: 100 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: 100 }}
        className="relative w-full max-w-lg bg-mystic-900 border-t sm:border border-gold-500/30 rounded-t-2xl sm:rounded-2xl shadow-2xl h-[85vh] sm:h-[600px] flex flex-col overflow-hidden"
      >
        {/* Header */}
        <div className="p-4 border-b border-mystic-800 flex justify-between items-center bg-mystic-950/80 backdrop-blur-md absolute top-0 w-full z-10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-mystic-800 border border-gold-500/30 flex items-center justify-center text-xl">
              {selectedPersona.icon}
            </div>
            <div>
              <h2 className="font-serif text-gold-400 font-bold">{selectedPersona.name}</h2>
              <p className="text-[10px] text-green-400 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                В сети
              </p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-mystic-800 rounded-full transition-colors text-mystic-400 hover:text-white"
          >
            <X size={24} />
          </button>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-4 pt-20 pb-20 space-y-4 scrollbar-thin scrollbar-thumb-gold-500/20">
          {messages.map((msg, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
            >
              <div 
                className={`max-w-[80%] p-3 rounded-2xl text-sm leading-relaxed shadow-md ${
                  msg.role === 'user' 
                    ? 'bg-gold-600/20 border border-gold-500/20 text-gold-100 rounded-tr-none' 
                    : 'bg-mystic-800 border border-mystic-700 text-mystic-200 rounded-tl-none'
                }`}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
          {isLoading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="bg-mystic-800 p-3 rounded-2xl rounded-tl-none border border-mystic-700 flex gap-1">
                <span className="w-2 h-2 bg-gold-500/50 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                <span className="w-2 h-2 bg-gold-500/50 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                <span className="w-2 h-2 bg-gold-500/50 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
              </div>
            </motion.div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="absolute bottom-0 w-full p-4 bg-mystic-950/80 backdrop-blur-md border-t border-mystic-800">
          <div className="flex gap-2 items-center bg-mystic-900 border border-mystic-700 rounded-full px-4 py-2 focus-within:border-gold-500/50 transition-colors">
            <input 
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Спроси о раскладе..."
              className="flex-1 bg-transparent text-sm text-mystic-100 placeholder:text-mystic-600 focus:outline-none"
              disabled={isLoading}
            />
            <button 
              onClick={handleSend}
              disabled={!input.trim() || isLoading}
              className="p-2 bg-gold-500/10 hover:bg-gold-500/20 rounded-full text-gold-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Send size={18} />
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};