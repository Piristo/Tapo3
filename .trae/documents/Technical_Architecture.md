# Technical Architecture - Tarot Mini App

## 1. Project Structure
- **Framework:** React + TypeScript (Vite)
- **State Management:** Zustand (for deck state, user selection, reading results)
- **Router:** React Router (Home, Reading, History, Settings)
- **Styling:** Tailwind CSS + clsx + tailwind-merge

## 2. AI Integration (Polza AI)
- **Client:** OpenAI Node SDK (compatible with browser).
- **Configuration:**
  - `baseURL`: `https://api.polza.ai/api/v1`
  - `apiKey`: `pza_N-tbRyegsXJ6fgKRwzOGBIyefMUwmW1Q` (Stored in `.env`)
  - `model`: `openai/gpt-4o-mini`
- **Prompt Engineering:**
  - System Prompt to define the "Mystic Persona".
  - User Prompt includes: Selected Card Name, Card Orientation (Upright/Reversed), User Question.

## 3. Data Models
### Card
```typescript
interface TarotCard {
  id: string;
  name: string;
  image: string; // URL or local asset path
  arcana: 'Major' | 'Minor';
  suit?: 'Cups' | 'Pentacles' | 'Swords' | 'Wands';
  number?: number;
}
```

### Reading
```typescript
interface Reading {
  id: string;
  date: string;
  question?: string;
  cards: {
    card: TarotCard;
    orientation: 'upright' | 'reversed';
    position: string; // e.g., "Past", "Present"
  }[];
  interpretation: string;
}
```

## 4. UI/UX Components
- **DeckComponent:** Interactive deck using Framer Motion for drag/shuffle gestures.
- **CardFlip:** 3D CSS transform for revealing the card.
- **TypingEffect:** Streaming text response from AI to mimic "reading" the fate.

## 5. Security Note
- API Key is currently stored client-side for the MVP. For production, this should be moved to a proxy server or Edge Function to prevent leakage.
