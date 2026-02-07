import WebApp from '@twa-dev/sdk';

const isTelegramAvailable = typeof window !== 'undefined' && WebApp.initData.length > 0;

export const haptics = {
  impact: (style: 'light' | 'medium' | 'heavy' | 'rigid' | 'soft') => {
    if (isTelegramAvailable && WebApp.HapticFeedback) {
      WebApp.HapticFeedback.impactOccurred(style);
    } else {
      // Fallback for browser dev (optional: maybe console log or navigator.vibrate)
      if (navigator.vibrate) {
        const duration = style === 'heavy' ? 20 : style === 'medium' ? 10 : 5;
        navigator.vibrate(duration);
      }
    }
  },

  notification: (type: 'error' | 'success' | 'warning') => {
    if (isTelegramAvailable && WebApp.HapticFeedback) {
      WebApp.HapticFeedback.notificationOccurred(type);
    } else {
      if (navigator.vibrate) {
        if (type === 'error') navigator.vibrate([50, 50, 50]);
        else if (type === 'success') navigator.vibrate([10, 50, 10]);
        else navigator.vibrate([30, 30]);
      }
    }
  },

  selection: () => {
    if (isTelegramAvailable && WebApp.HapticFeedback) {
      WebApp.HapticFeedback.selectionChanged();
    } else {
      if (navigator.vibrate) {
        navigator.vibrate(5);
      }
    }
  }
};