# Tarot Bot - Telegram Mini App PRD

## 1. Product Overview
**Name:** Mystical Tarot AI
**Description:** A Telegram Mini App that provides personalized Tarot readings using AI to interpret cards with deep psychological and mystical context.
**Value Proposition:** "Real" randomness in card selection combined with the profound knowledge of AI, providing readings superior to generic text-based bots.

## 2. Target Audience
- Users interested in esotericism, psychology, and self-discovery.
- Telegram users looking for quick entertainment or advice.

## 3. Key Features
### 3.1 Core Gameplay
- **Deck Shuffling:** Visual representation of shuffling cards.
- **Card Selection:** User manually selects a card from the fan/deck to ensure "personal connection".
- **Reveal Animation:** High-quality flip animation of the card.

### 3.2 Reading Types
- **Card of the Day (Free):** Single card reading for general guidance.
- **Three Card Spread (Premium/Freemium):** Past, Present, Future.
- **Specific Question:** User types a question, AI interprets the drawn cards in that context.

### 3.3 AI Interpretation (Polza AI)
- Uses `openai/gpt-4o-mini` via `polza.ai`.
- **Persona:** Experienced, empathetic mystic.
- **Output:** Structured interpretation (Keywords, General Meaning, Advice).

## 4. Technical Stack
- **Frontend:** React, TypeScript, Vite.
- **Styling:** Tailwind CSS, Framer Motion (for animations).
- **AI Provider:** Polza AI (OpenAI compatible API).
- **Backend (Optional for MVP):** Client-side API calls (if secure) or simple proxy.

## 5. Monetization (Future)
- **Freemium:** 1 free reading per day.
- **Subscription:** Unlimited readings.
- **Pay-per-reading:** Detailed deep-dive analysis.
