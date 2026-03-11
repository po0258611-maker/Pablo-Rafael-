import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface ClipHistoryItem {
  id: string;
  title: string;
  date: string;
  thumbnailUrl: string;
  videoUrl: string;
  hookStart: string;
  hookEnd: string;
  hashtags: string[];
}

interface HistoryState {
  history: ClipHistoryItem[];
  addClip: (clip: Omit<ClipHistoryItem, 'id' | 'date'>) => void;
  clearHistory: () => void;
}

export const useHistoryStore = create<HistoryState>()(
  persist(
    (set) => ({
      history: [],
      addClip: (clip) => set((state) => ({
        history: [
          {
            ...clip,
            id: Math.random().toString(36).substring(7),
            date: new Date().toISOString(),
          },
          ...state.history,
        ],
      })),
      clearHistory: () => set({ history: [] }),
    }),
    {
      name: 'superclipe-history',
    }
  )
);
