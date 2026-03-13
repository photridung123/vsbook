import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { BookDocument } from '@/types';
import { extractTextFromPdf } from '@/utils/pdfTextExtractor';

interface FileState {
  files: BookDocument[];
  activeFileId: string | null;

  addFile: (file: File) => Promise<void>;
  removeFile: (id: string) => void;
  setActiveFile: (id: string) => void;
  clearAll: () => void;
  closeOthers: (keepId: string) => void;
  openFileDialog: () => void;
}

export const useFileStore = create<FileState>()(
  persist(
    (set, get) => ({
      files: [],
      activeFileId: null,

      addFile: async (file: File) => {
        try {
          const contentText = await extractTextFromPdf(file);

          const doc: BookDocument = {
            id: crypto.randomUUID(),
            name: file.name.replace(/\.pdf$/i, '') || file.name,
            size: file.size,
            contentText,
            lastOpened: new Date(),
          };

          set((state) => ({
            files: [...state.files, doc],
            activeFileId: doc.id,
          }));
        } catch (error) {
          console.error('Failed to extract text from PDF:', error);
          throw new Error('Failed to load PDF file');
        }
      },

      removeFile: (id: string) => {
        set((state) => {
          const newFiles = state.files.filter((f) => f.id !== id);
          const newActiveId =
            state.activeFileId === id ? (newFiles[0]?.id ?? null) : state.activeFileId;
          return { files: newFiles, activeFileId: newActiveId };
        });
      },

      setActiveFile: (id: string) => {
        set({ activeFileId: id });
        set((state) => ({
          files: state.files.map((f) =>
            f.id === id ? { ...f, lastOpened: new Date() } : f
          ),
        }));
      },

      clearAll: () => set({ files: [], activeFileId: null }),

      closeOthers: (keepId: string) => {
        set((state) => ({
          files: state.files.filter((f) => f.id === keepId),
          activeFileId: keepId,
        }));
      },

      openFileDialog: () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/pdf,.pdf';
        input.multiple = false;
        input.onchange = async (e) => {
          const file = (e.target as HTMLInputElement).files?.[0];
          if (file) {
            try {
              await get().addFile(file);
            } catch (err) {
              console.error('Failed to add file:', err);
            }
          }
        };
        input.click();
      },
    }),
    {
      name: 'vsbook-files',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        files: state.files,
        activeFileId: state.activeFileId,
      }),
    }
  )
);
