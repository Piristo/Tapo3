
export interface ZodiacSign {
  id: string;
  name: string;
  dates: string;
  element: 'Fire' | 'Earth' | 'Air' | 'Water';
  symbol: string;
}

export const ZODIAC_SIGNS: ZodiacSign[] = [
  { id: 'aries', name: 'Овен', dates: '21 марта - 19 апреля', element: 'Fire', symbol: '♈' },
  { id: 'taurus', name: 'Телец', dates: '20 апреля - 20 мая', element: 'Earth', symbol: '♉' },
  { id: 'gemini', name: 'Близнецы', dates: '21 мая - 20 июня', element: 'Air', symbol: '♊' },
  { id: 'cancer', name: 'Рак', dates: '21 июня - 22 июля', element: 'Water', symbol: '♋' },
  { id: 'leo', name: 'Лев', dates: '23 июля - 22 августа', element: 'Fire', symbol: '♌' },
  { id: 'virgo', name: 'Дева', dates: '23 августа - 22 сентября', element: 'Earth', symbol: '♍' },
  { id: 'libra', name: 'Весы', dates: '23 сентября - 22 октября', element: 'Air', symbol: '♎' },
  { id: 'scorpio', name: 'Скорпион', dates: '23 октября - 21 ноября', element: 'Water', symbol: '♏' },
  { id: 'sagittarius', name: 'Стрелец', dates: '22 ноября - 21 декабря', element: 'Fire', symbol: '♐' },
  { id: 'capricorn', name: 'Козерог', dates: '22 декабря - 19 января', element: 'Earth', symbol: '♑' },
  { id: 'aquarius', name: 'Водолей', dates: '20 января - 18 февраля', element: 'Air', symbol: '♒' },
  { id: 'pisces', name: 'Рыбы', dates: '19 февраля - 20 марта', element: 'Water', symbol: '♓' },
];
