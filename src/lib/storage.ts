import WebApp from '@twa-dev/sdk';
import { StateStorage } from 'zustand/middleware';

const isTelegramAvailable = typeof window !== 'undefined' && WebApp.initData.length > 0;

export const telegramStorage: StateStorage = {
  getItem: async (name: string): Promise<string | null> => {
    if (isTelegramAvailable) {
      try {
        return new Promise((resolve, reject) => {
          WebApp.CloudStorage.getItem(name, (error, value) => {
            if (error) reject(error);
            else resolve(value || null);
          });
        });
      } catch (e) {
        console.error('Telegram CloudStorage getItem error:', e);
        return localStorage.getItem(name);
      }
    }
    return localStorage.getItem(name);
  },
  
  setItem: async (name: string, value: string): Promise<void> => {
    if (isTelegramAvailable) {
      try {
        return new Promise((resolve, reject) => {
          WebApp.CloudStorage.setItem(name, value, (error, isStored) => {
            if (error) reject(error);
            else resolve();
          });
        });
      } catch (e) {
        console.error('Telegram CloudStorage setItem error:', e);
        localStorage.setItem(name, value);
      }
    } else {
      localStorage.setItem(name, value);
    }
  },
  
  removeItem: async (name: string): Promise<void> => {
    if (isTelegramAvailable) {
      try {
        return new Promise((resolve, reject) => {
          WebApp.CloudStorage.removeItem(name, (error, isDeleted) => {
            if (error) reject(error);
            else resolve();
          });
        });
      } catch (e) {
        console.error('Telegram CloudStorage removeItem error:', e);
        localStorage.removeItem(name);
      }
    } else {
      localStorage.removeItem(name);
    }
  },
};