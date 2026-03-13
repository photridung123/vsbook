import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { ViewMode, FitMode } from '@/types';
import { DEFAULT_ZOOM, MIN_ZOOM, MAX_ZOOM, ZOOM_STEP } from '@/utils/constants';

interface ReaderState {
  currentPage: number;
  totalPages: number;
  zoom: number;
  viewMode: ViewMode;
  fitMode: FitMode;
  readingTime: number;

  setCurrentPage: (page: number) => void;
  setTotalPages: (total: number) => void;
  setZoom: (zoom: number | 'in' | 'out' | 'reset') => void;
  setViewMode: (mode: ViewMode) => void;
  setFitMode: (mode: FitMode) => void;
  incrementReadingTime: () => void;
  resetReader: () => void;
}

export const useReaderStore = create<ReaderState>()(
  persist(
    (set, get) => ({
      currentPage: 1,
      totalPages: 0,
      zoom: DEFAULT_ZOOM,
      viewMode: 'continuous',
      fitMode: 'width',
      readingTime: 0,

      setCurrentPage: (page) => {
        set({ currentPage: Math.max(1, Math.min(page, get().totalPages)) });
      },

      setTotalPages: (total) => {
        set({ totalPages: total });
      },

      setZoom: (zoomValue) => {
        const { zoom } = get();

        if (typeof zoomValue === 'number') {
          set({ zoom: Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, zoomValue)) });
        } else if (zoomValue === 'in') {
          set({ zoom: Math.min(MAX_ZOOM, zoom + ZOOM_STEP) });
        } else if (zoomValue === 'out') {
          set({ zoom: Math.max(MIN_ZOOM, zoom - ZOOM_STEP) });
        } else if (zoomValue === 'reset') {
          set({ zoom: DEFAULT_ZOOM });
        }
      },

      setViewMode: (mode) => {
        set({ viewMode: mode });
      },

      setFitMode: (mode) => {
        set({ fitMode: mode });
      },

      incrementReadingTime: () => {
        set((state) => ({ readingTime: state.readingTime + 1 }));
      },

      resetReader: () => {
        set({
          currentPage: 1,
          totalPages: 0,
          readingTime: 0,
        });
      },
    }),
    {
      name: 'vsbook-reader',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
