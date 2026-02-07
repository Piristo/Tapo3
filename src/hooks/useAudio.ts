import { useEffect, useRef } from 'react';

const SOUNDS = {
  ambient: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=atmosphere-dark-113070.mp3', 
  flip: 'https://cdn.pixabay.com/download/audio/2022/03/24/audio_065529738f.mp3?filename=card-flip-1.mp3', 
  reveal: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_27c38c6302.mp3?filename=magic-spell-6.mp3', 
  click: 'https://cdn.pixabay.com/download/audio/2022/03/15/audio_73685c8671.mp3?filename=click-2.mp3' 
};

// Singleton for SFX to be used outside components if needed
export const playSoundEffect = (type: 'flip' | 'reveal' | 'click') => {
  const audio = new Audio(SOUNDS[type]);
  audio.volume = 0.5;
  audio.play().catch(() => {});
};

export const useAudio = () => {
  const ambientRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    ambientRef.current = new Audio(SOUNDS.ambient);
    ambientRef.current.loop = true;
    ambientRef.current.volume = 0.3;

    return () => {
      if (ambientRef.current) {
        ambientRef.current.pause();
        ambientRef.current = null;
      }
    };
  }, []);

  const playAmbient = () => {
    if (ambientRef.current) {
      ambientRef.current.play().catch(e => console.log('Audio play failed', e));
    }
  };

  const stopAmbient = () => {
    if (ambientRef.current) {
      ambientRef.current.pause();
    }
  };

  const playSound = (type: 'flip' | 'reveal' | 'click' | 'draw') => {
    // Add 'draw' sound, fallback to flip if not defined
    const src = type === 'draw' ? SOUNDS.flip : SOUNDS[type];
    if (src) {
        const audio = new Audio(src);
        audio.volume = 0.5;
        audio.play().catch(() => {});
    }
  };

  return { playAmbient, stopAmbient, playSound };
};