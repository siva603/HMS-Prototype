import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type ThemeColor = 'teal' | 'blue' | 'violet' | 'rose' | 'amber';

interface ThemeState {
  isDark: boolean;
  themeColor: ThemeColor;
  toggleTheme: () => void;
  setThemeColor: (color: ThemeColor) => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      isDark: true, // Default to Dark for premium look
      themeColor: 'teal',
      toggleTheme: () => set((state) => ({ isDark: !state.isDark })),
      setThemeColor: (color) => set({ themeColor: color }),
    }),
    {
      name: 'hms-theme-storage',
    }
  )
);