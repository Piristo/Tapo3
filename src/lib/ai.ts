import { Persona } from '../types/personas';

export interface TarotInterpretation {
  keywords: string[];
  generalMeaning: string;
  advice: string;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}

export async function chatWithTarotReader(
  history: ChatMessage[],
  userMessage: string,
  context: string, // The reading result and cards
  persona?: Persona
): Promise<string> {
  const personaInstruction = persona ? persona.promptModifier : 'Стиль общения: таинственный, но поддерживающий.';

  const systemPrompt = `
    Ты — опытный таролог-мистик. Твоя цель — помочь пользователю глубже понять расклад Таро.
    
    КОНТЕКСТ РАСКЛАДА:
    ${context}

    ТВОЯ ЛИЧНОСТЬ:
    ${personaInstruction}

    ПРАВИЛА:
    1. Отвечай кратко, но емко (не более 3-4 предложений, если не просят подробностей).
    2. Никогда не говори "как искусственный интеллект". Ты — живой проводник энергий.
    3. Используй метафоры, связанные со стихиями (огонь, вода, воздух, земля) и астрологией.
    4. Если пользователь задает вопрос, не связанный с раскладом, мягко верни его к теме или предложи сделать новый расклад.
    5. Будь эмпатичным. Если карты плохие — найди свет и надежду. Если хорошие — предостереги от гордыни.
  `;

  const messages: ChatMessage[] = [
    { role: 'system', content: systemPrompt },
    ...history,
    { role: 'user', content: userMessage }
  ];

  try {
    // Use relative path for Vercel, or fallback to localhost for dev
    const backendUrl = import.meta.env.PROD ? '' : (import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000');
    
    const response = await fetch(`${backendUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messages: messages,
        jsonMode: false
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    return data.choices[0].message.content || 'Эфир сейчас затуманен...';
  } catch (error) {
    console.error('Chat error:', error);
    return 'Звезды молчат. Попробуйте позже.';
  }
}

export async function interpretCard(
  cardName: string,
  orientation: 'upright' | 'reversed',
  question: string = 'Общее руководство',
  persona?: Persona
): Promise<TarotInterpretation> {
  const orientationText = orientation === 'reversed' ? 'Перевернутая' : 'Прямая';
  
  const personaInstruction = persona ? persona.promptModifier : 'Стиль общения: таинственный, но поддерживающий. Избегай шаблонных фраз "как искусственный интеллект".';

  const prompt = `
    Ты — мудрый и опытный таролог с 20-летним стажем.
    Твоя задача — истолковать карту Таро для пользователя на РУССКОМ ЯЗЫКЕ.
    
    ${personaInstruction}

    Карта: ${cardName} (${orientationText}).
    Вопрос/Контекст: "${question}".

    Предоставь ответ СТРОГО в следующем JSON формате (без markdown разметки):
    {
      "keywords": ["ключевое слово 1", "ключевое слово 2", "ключевое слово 3"],
      "generalMeaning": "Текст толкования в заданном стиле.",
      "advice": "Совет в заданном стиле."
    }
  `;

  return callAiApi(prompt);
}

export async function getHoroscopeInterpretation(
  signName: string,
  cardName: string,
  orientation: 'upright' | 'reversed'
): Promise<TarotInterpretation> {
  const orientationText = orientation === 'reversed' ? 'Перевернутая' : 'Прямая';
  
  const prompt = `
    Ты — астролог и таролог. Составь гороскоп на сегодня для знака зодиака ${signName}.
    Карта дня: ${cardName} (${orientationText}).
    
    Свяжи энергию карты с характеристиками знака.
    Стиль: Мистический, вдохновляющий, практичный.
    
    Предоставь ответ СТРОГО в следующем JSON формате (без markdown разметки):
    {
      "keywords": ["аспект дня 1", "аспект дня 2", "аспект дня 3"],
      "generalMeaning": "Твой гороскоп на сегодня, связывающий знак и карту.",
      "advice": "Конкретный совет для этого знака на сегодня."
    }
  `;

  return callAiApi(prompt);
}

async function callAiApi(prompt: string): Promise<TarotInterpretation> {
  try {
    // Use relative path for Vercel, or fallback to localhost for dev
    const backendUrl = import.meta.env.PROD ? '' : (import.meta.env.VITE_BACKEND_URL || 'http://localhost:3000');
    
    const response = await fetch(`${backendUrl}/api/chat`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        messages: [{ role: 'user', content: prompt }],
        jsonMode: true
      })
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    const content = data.choices[0].message.content;

    if (!content) throw new Error('No content received from AI');

    // Clean up markdown code blocks if present
    const cleanContent = content.replace(/```json/g, '').replace(/```/g, '').trim();

    return JSON.parse(cleanContent) as TarotInterpretation;
  } catch (error) {
    console.error('Error calling AI:', error);
    return {
      keywords: ['Звезды молчат', 'Попробуйте позже', 'Ошибка связи'],
      generalMeaning: 'Сейчас небесные сферы недоступны. Пожалуйста, попробуйте обратиться к оракулу позже.',
      advice: 'Сохраняйте спокойствие.',
    };
  }
}

