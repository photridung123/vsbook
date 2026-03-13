import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { Theme } from '@/types';
import {
  SIDEBAR_DEFAULT_WIDTH,
  SIDEBAR_MIN_WIDTH,
  SIDEBAR_MAX_WIDTH,
  WORDS_PER_PAGE_DEFAULT,
  WORDS_PER_PAGE_MIN,
  WORDS_PER_PAGE_MAX,
} from '@/utils/constants';

interface UiState {
  sidebarOpen: boolean;
  sidebarWidth: number;
  theme: Theme;
  showLineNumbers: boolean;
  showMinimap: boolean;
  wordsPerPage: number;
  settingsOpen: boolean;

  toggleSidebar: () => void;
  setSettingsOpen: (open: boolean) => void;
  setSidebarWidth: (width: number) => void;
  setTheme: (theme: Theme) => void;
  toggleLineNumbers: () => void;
  toggleMinimap: () => void;
  setWordsPerPage: (n: number) => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      sidebarWidth: SIDEBAR_DEFAULT_WIDTH,
      theme: 'dark',
      showLineNumbers: false,
      showMinimap: false,
      wordsPerPage: WORDS_PER_PAGE_DEFAULT,
      settingsOpen: false,

      setSettingsOpen: (open) => set({ settingsOpen: open }),

      toggleSidebar: () => {
        set((state) => ({ sidebarOpen: !state.sidebarOpen }));
      },

      setSidebarWidth: (width: number) => {
        const constrainedWidth = Math.max(
          SIDEBAR_MIN_WIDTH,
          Math.min(SIDEBAR_MAX_WIDTH, width)
        );
        set({ sidebarWidth: constrainedWidth });
      },

      setTheme: (theme) => {
        set({ theme });
        document.documentElement.setAttribute('data-theme', theme);
      },

      toggleLineNumbers: () => {
        set((state) => ({ showLineNumbers: !state.showLineNumbers }));
      },

      toggleMinimap: () => {
        set((state) => ({ showMinimap: !state.showMinimap }));
      },

      setWordsPerPage: (n: number) => {
        const value = Math.max(
          WORDS_PER_PAGE_MIN,
          Math.min(WORDS_PER_PAGE_MAX, n)
        );
        set({ wordsPerPage: value });
      },
    }),
    {
      name: 'vsbook-ui',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        sidebarOpen: state.sidebarOpen,
        sidebarWidth: state.sidebarWidth,
        theme: state.theme,
        showLineNumbers: state.showLineNumbers,
        showMinimap: state.showMinimap,
        wordsPerPage: state.wordsPerPage,
      }),
    }
  )
);
