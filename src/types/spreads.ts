export interface Spread {
  id: string;
  name: string;
  description: string;
  cardCount: number;
  isPremium: boolean;
  positions: string[]; // e.g., ["Past", "Present", "Future"]
}

export const SPREADS: Spread[] = [
  {
    id: 'daily',
    name: 'Карта Дня',
    description: 'Узнайте, что день грядущий вам готовит. Общее руководство и совет.',
    cardCount: 1,
    isPremium: false,
    positions: ['Карта Дня']
  },
  {
    id: 'love_3',
    name: 'Любовь и Отношения',
    description: 'Анализ чувств: Вы, Партнер и Итог отношений.',
    cardCount: 3,
    isPremium: true,
    positions: ['Вы', 'Партнер', 'Итог']
  },
  {
    id: 'celtic_cross',
    name: 'Кельтский Крест',
    description: 'Глубокий анализ ситуации. Самый известный и мощный расклад.',
    cardCount: 10,
    isPremium: true,
    positions: ['Ситуация', 'Препятствие', 'Основа', 'Прошлое', 'Цель', 'Будущее', 'Вы', 'Окружение', 'Надежды', 'Итог']
  }
];
