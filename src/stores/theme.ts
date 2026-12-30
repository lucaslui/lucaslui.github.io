import { create } from 'zustand';

type Theme = 'light' | 'dark';

interface ThemeStore {
  theme: Theme;
  toggle: () => void;
  init: () => void;
}

const getInitialTheme = (): Theme => {
  const stored = localStorage.getItem('theme') as Theme | null;
  if (stored) return stored;
  return 'dark';
};

export const useTheme = create<ThemeStore>((set) => ({
  theme: 'dark',
  toggle: () => {
    const current = document.documentElement.classList.contains('dark') ? 'dark' : 'light';
    const next: Theme = current === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.remove('dark', 'light');
    document.documentElement.classList.add(next);
    localStorage.setItem('theme', next);
    set({ theme: next });
  },
  init: () => {
    const theme = getInitialTheme();
    document.documentElement.classList.add(theme);
    set({ theme });
  },
}));
