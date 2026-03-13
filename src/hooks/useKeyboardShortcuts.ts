import { useHotkeys } from 'react-hotkeys-hook';
import { useFileStore, useReaderStore, useUiStore } from '@/store';

export function useKeyboardShortcuts() {
  const { openFileDialog, removeFile, activeFileId } = useFileStore();
  const { setCurrentPage, currentPage, totalPages, setZoom, setViewMode } = useReaderStore();
  const { toggleSidebar } = useUiStore();

  useHotkeys('mod+o', (e) => {
    e.preventDefault();
    openFileDialog();
  });

  useHotkeys('mod+w', (e) => {
    e.preventDefault();
    if (activeFileId) removeFile(activeFileId);
  });

  useHotkeys('mod+b', (e) => {
    e.preventDefault();
    toggleSidebar();
  });

  useHotkeys('pagedown, space, arrowdown, arrowright', (e) => {
    e.preventDefault();
    if (totalPages > 0) {
      setCurrentPage(Math.min(totalPages, currentPage + 1));
    }
  });

  useHotkeys('pageup, shift+space, arrowup, arrowleft', (e) => {
    e.preventDefault();
    if (totalPages > 0) {
      setCurrentPage(Math.max(1, currentPage - 1));
    }
  });

  useHotkeys('home', (e) => {
    e.preventDefault();
    if (totalPages > 0) {
      setCurrentPage(1);
    }
  });

  useHotkeys('end', (e) => {
    e.preventDefault();
    if (totalPages > 0) {
      setCurrentPage(totalPages);
    }
  });

  useHotkeys('mod+plus, mod+=', (e) => {
    e.preventDefault();
    setZoom('in');
  });

  useHotkeys('mod+minus', (e) => {
    e.preventDefault();
    setZoom('out');
  });

  useHotkeys('mod+0', (e) => {
    e.preventDefault();
    setZoom('reset');
  });

  useHotkeys('mod+1', (e) => {
    e.preventDefault();
    setViewMode('single');
  });

  useHotkeys('mod+2', (e) => {
    e.preventDefault();
    setViewMode('continuous');
  });

  useHotkeys('mod+g', (e) => {
    e.preventDefault();
    if (totalPages > 0) {
      const page = prompt('Go to page:', currentPage.toString());
      if (page) {
        const pageNum = parseInt(page, 10);
        if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
          setCurrentPage(pageNum);
        }
      }
    }
  });
}
