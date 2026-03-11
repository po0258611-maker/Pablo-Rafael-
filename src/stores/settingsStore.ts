import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface SettingsState {
  notificationsEnabled: boolean;
  videoQuality: '720p' | '1080p' | '4k';
  autoSaveToGallery: boolean;
  language: 'pt-BR' | 'en-US';
  theme: 'dark' | 'light' | 'system';
  
  setNotifications: (enabled: boolean) => void;
  setVideoQuality: (quality: '720p' | '1080p' | '4k') => void;
  setAutoSave: (enabled: boolean) => void;
  setLanguage: (lang: 'pt-BR' | 'en-US') => void;
  setTheme: (theme: 'dark' | 'light' | 'system') => void;
}

export const useSettingsStore = create<SettingsState>()(
  persist(
    (set) => ({
      notificationsEnabled: true,
      videoQuality: '1080p',
      autoSaveToGallery: true,
      language: 'pt-BR',
      theme: 'dark',

      setNotifications: (enabled) => set({ notificationsEnabled: enabled }),
      setVideoQuality: (quality) => set({ videoQuality: quality }),
      setAutoSave: (enabled) => set({ autoSaveToGallery: enabled }),
      setLanguage: (lang) => set({ language: lang }),
      setTheme: (theme) => set({ theme: theme }),
    }),
    {
      name: 'superclipe-settings',
    }
  )
);
