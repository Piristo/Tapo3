import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { GameState, TarotCard, DrawnCard, ReadingResult, HistoryEntry } from '../types/tarot';
import { Spread, SPREADS } from '../types/spreads';
import { Persona, PERSONAS } from '../types/personas';
import { FULL_DECK } from '../lib/cards';
import { interpretCard } from '../lib/ai';
import { telegramStorage } from '../lib/storage';

interface GameStore {
  gameState: GameState | 'menu';
  deck: TarotCard[];
  drawnCards: DrawnCard[];
  readingResult: ReadingResult | null;
  selectedSpread: Spread;
  purchasedSpreads: string[]; // List of spread IDs
  selectedPersona: Persona;
  zodiacSign: string | null;
  history: HistoryEntry[];
  
  // Actions
  setGameState: (state: GameState | 'menu') => void;
  selectSpread: (spreadId: string) => void;
  selectPersona: (personaId: string) => void;
  setZodiacSign: (signId: string) => void;
  purchaseSpread: (spreadId: string) => void;
  shuffleDeck: () => void;
  drawCard: (index: number) => void;
  interpretReading: (question?: string) => Promise<void>;
  resetGame: () => void;
  resetToMenu: () => void;
  clearHistory: () => void;
}

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      gameState: 'menu',
      deck: [...FULL_DECK],
      drawnCards: [],
      readingResult: null,
      selectedSpread: SPREADS[0],
      purchasedSpreads: ['daily'], // Daily is always free/purchased
      selectedPersona: PERSONAS[0],
      zodiacSign: null,
      history: [],

      setGameState: (state) => set({ gameState: state }),

      selectSpread: (spreadId) => {
        const spread = SPREADS.find(s => s.id === spreadId) || SPREADS[0];
        set({ selectedSpread: spread, gameState: 'intro' });
      },

      selectPersona: (personaId) => {
        const persona = PERSONAS.find(p => p.id === personaId) || PERSONAS[0];
        set({ selectedPersona: persona });
      },

      setZodiacSign: (signId) => set({ zodiacSign: signId }),

      purchaseSpread: (spreadId) => {
        const { purchasedSpreads } = get();
        if (!purchasedSpreads.includes(spreadId)) {
          set({ purchasedSpreads: [...purchasedSpreads, spreadId] });
        }
      },

      shuffleDeck: () => {
        set({ gameState: 'shuffling' });
        // Simple Fisher-Yates shuffle simulation
        setTimeout(() => {
          const newDeck = [...get().deck];
          for (let i = newDeck.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
          }
          set({ deck: newDeck, gameState: 'selecting' });
        }, 2000); // 2 seconds shuffling animation
      },

      drawCard: (index) => {
        const { deck, drawnCards, selectedSpread } = get();
        
        // Prevent drawing if we already have enough cards
        if (drawnCards.length >= selectedSpread.cardCount) return;

        const card = deck[index];
        const isReversed = Math.random() < 0.3; // 30% chance of reversed
        const currentPositionIndex = drawnCards.length;
        
        const newDrawnCard: DrawnCard = {
          card,
          orientation: isReversed ? 'reversed' : 'upright',
          position: selectedSpread.positions[currentPositionIndex],
        };

        const newDrawnCards = [...drawnCards, newDrawnCard];
        
        // Remove drawn card from deck to prevent duplicates
        const newDeck = deck.filter((_, i) => i !== index);

        set({ 
          drawnCards: newDrawnCards,
          deck: newDeck
        });

        // Check if we need to draw more cards
        if (newDrawnCards.length === selectedSpread.cardCount) {
          set({ gameState: 'revealing' });
        } else {
          // Stay in selecting state
          set({ gameState: 'selecting' });
        }
      },

      interpretReading: async (question) => {
        set({ gameState: 'interpreting' });
        const { drawnCards, selectedSpread, selectedPersona, history } = get();
        
        // Ensure we have drawn cards
        if (drawnCards.length === 0) {
            console.error('No cards drawn to interpret');
            set({ gameState: 'selecting' });
            return;
        }

        const cardsDescription = drawnCards.map(d => `${d.card.name} (${d.orientation}, Позиция: ${d.position})`).join(', ');

        try {
          const result = await interpretCard(
            cardsDescription,
            'upright', 
            question || `Расклад: ${selectedSpread.name}. Дай толкование.`,
            selectedPersona
          );
          
          // Add to history
          const newEntry: HistoryEntry = {
            id: Date.now().toString(),
            date: Date.now(),
            spreadName: selectedSpread.name,
            cards: drawnCards,
            result: result
          };

          set({ 
            readingResult: result, 
            gameState: 'result',
            history: [newEntry, ...history] // Prepend new entry
          });
        } catch (error) {
          console.error('Failed to interpret', error);
          set({ gameState: 'result' }); 
        }
      },

      resetGame: () => {
        set({
          gameState: 'intro',
          drawnCards: [],
          readingResult: null,
          deck: [...FULL_DECK]
        });
      },

      resetToMenu: () => {
        set({
          gameState: 'menu',
          drawnCards: [],
          readingResult: null,
          deck: [...FULL_DECK]
        });
      },
      
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'tarot-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => telegramStorage),
      partialize: (state) => ({ 
        purchasedSpreads: state.purchasedSpreads,
        history: state.history,
        zodiacSign: state.zodiacSign
      }), 
    }
  )
);
