export interface TarotCard {
  id: string;
  name: string;
  arcana: 'Major' | 'Minor';
  suit?: 'Cups' | 'Pentacles' | 'Swords' | 'Wands';
  number?: number;
  description: string;
  image?: string; // Optional custom image path
}

export interface ReadingResult {
  keywords: string[];
  generalMeaning: string;
  advice: string;
}

export interface DrawnCard {
  card: TarotCard;
  orientation: 'upright' | 'reversed';
  position: string;
}

export interface HistoryEntry {
  id: string;
  date: number; // timestamp
  spreadName: string;
  cards: DrawnCard[];
  result: ReadingResult;
}

export type GameState = 'menu' | 'intro' | 'shuffling' | 'selecting' | 'revealing' | 'interpreting' | 'result';
