import { TarotCard } from '../types/tarot';

// Sacred Texts Archive URLs for Rider-Waite Deck (Public Domain)
// Format: https://sacred-texts.com/tarot/pkt/img/[shortname].jpg
const BASE_URL = "/cards/";

export const MAJOR_ARCANA: TarotCard[] = [
  { id: '0', name: 'Шут', arcana: 'Major', number: 0, description: 'Новые начинания, невинность, спонтанность.', image: `${BASE_URL}ar00.jpg` },
  { id: '1', name: 'Маг', arcana: 'Major', number: 1, description: 'Манифестация, находчивость, сила.', image: `${BASE_URL}ar01.jpg` },
  { id: '2', name: 'Жрица', arcana: 'Major', number: 2, description: 'Интуиция, тайное знание, божественная женственность.', image: `${BASE_URL}ar02.jpg` },
  { id: '3', name: 'Императрица', arcana: 'Major', number: 3, description: 'Женственность, красота, природа, забота.', image: `${BASE_URL}ar03.jpg` },
  { id: '4', name: 'Император', arcana: 'Major', number: 4, description: 'Власть, устои, структура.', image: `${BASE_URL}ar04.jpg` },
  { id: '5', name: 'Иерофант', arcana: 'Major', number: 5, description: 'Духовная мудрость, религиозные убеждения, традиции.', image: `${BASE_URL}ar05.jpg` },
  { id: '6', name: 'Влюбленные', arcana: 'Major', number: 6, description: 'Любовь, гармония, отношения, выбор.', image: `${BASE_URL}ar06.jpg` },
  { id: '7', name: 'Колесница', arcana: 'Major', number: 7, description: 'Контроль, сила воли, успех, действие.', image: `${BASE_URL}ar07.jpg` },
  { id: '8', name: 'Сила', arcana: 'Major', number: 8, description: 'Сила, смелость, убеждение, влияние.', image: `${BASE_URL}ar08.jpg` },
  { id: '9', name: 'Отшельник', arcana: 'Major', number: 9, description: 'Поиск души, самоанализ, уединение.', image: `${BASE_URL}ar09.jpg` },
  { id: '10', name: 'Колесо Фортуны', arcana: 'Major', number: 10, description: 'Удача, карма, жизненные циклы, судьба.', image: `${BASE_URL}ar10.jpg` },
  { id: '11', name: 'Справедливость', arcana: 'Major', number: 11, description: 'Справедливость, честность, истина, причина и следствие.', image: `${BASE_URL}ar11.jpg` },
  { id: '12', name: 'Повешенный', arcana: 'Major', number: 12, description: 'Пауза, сдача, отпускание, новые перспективы.', image: `${BASE_URL}ar12.jpg` },
  { id: '13', name: 'Смерть', arcana: 'Major', number: 13, description: 'Конец, перемены, трансформация, переход.', image: `${BASE_URL}ar13.jpg` },
  { id: '14', name: 'Умеренность', arcana: 'Major', number: 14, description: 'Баланс, умеренность, терпение, цель.', image: `${BASE_URL}ar14.jpg` },
  { id: '15', name: 'Дьявол', arcana: 'Major', number: 15, description: 'Теневая сторона, привязанность, зависимость, ограничение.', image: `${BASE_URL}ar15.jpg` },
  { id: '16', name: 'Башня', arcana: 'Major', number: 16, description: 'Внезапные перемены, потрясение, хаос, откровение.', image: `${BASE_URL}ar16.jpg` },
  { id: '17', name: 'Звезда', arcana: 'Major', number: 17, description: 'Надежда, вера, цель, обновление, духовность.', image: `${BASE_URL}ar17.jpg` },
  { id: '18', name: 'Луна', arcana: 'Major', number: 18, description: 'Иллюзия, страх, тревога, подсознание, интуиция.', image: `${BASE_URL}ar18.jpg` },
  { id: '19', name: 'Солнце', arcana: 'Major', number: 19, description: 'Позитив, веселье, тепло, успех, жизненная сила.', image: `${BASE_URL}ar19.jpg` },
  { id: '20', name: 'Суд', arcana: 'Major', number: 20, description: 'Суждение, возрождение, внутренний зов, отпущение грехов.', image: `${BASE_URL}ar20.jpg` },
  { id: '21', name: 'Мир', arcana: 'Major', number: 21, description: 'Завершение, интеграция, достижение, путешествие.', image: `${BASE_URL}ar21.jpg` },
];

export const FULL_DECK = [...MAJOR_ARCANA]; // Extend with Minor later
