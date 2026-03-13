import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useFileStore } from '@/store';

export interface TabContextMenuProps {
  x: number;
  y: number;
  onClose: () => void;
  /** Document (file) this tab belongs to - for Close we close this doc */
  documentId: string;
}

export function TabContextMenu({ x, y, onClose, documentId }: TabContextMenuProps) {
  const { files, removeFile, closeOthers, clearAll } = useFileStore();

  useEffect(() => {
    const handleClick = () => onClose();
    const handleKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('click', handleClick);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('click', handleClick);
      document.removeEventListener('keydown', handleKey);
    };
  }, [onClose]);

  const hasOthers = files.length > 1;
  const hasAny = files.length > 0;

  const handleClose = (e: React.MouseEvent) => {
    e.stopPropagation();
    removeFile(documentId);
    onClose();
  };

  const handleCloseOthers = (e: React.MouseEvent) => {
    e.stopPropagation();
    closeOthers(documentId);
    onClose();
  };

  const handleCloseAll = (e: React.MouseEvent) => {
    e.stopPropagation();
    clearAll();
    onClose();
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        exit={{ opacity: 0, scale: 0.96 }}
        transition={{ duration: 0.15 }}
        className="fixed z-[100] min-w-[180px] py-1 bg-vscode-bg-elevated border border-vscode-border rounded-md shadow-vscode-lg"
        style={{ left: x, top: y }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={handleClose}
          className="w-full px-4 py-1.5 text-left text-sm text-vscode-text-primary hover:bg-vscode-bg-hover"
        >
          Close
        </button>
        <button
          type="button"
          onClick={handleCloseOthers}
          disabled={!hasOthers}
          className={`w-full px-4 py-1.5 text-left text-sm hover:bg-vscode-bg-hover ${
            hasOthers ? 'text-vscode-text-primary' : 'text-vscode-text-disabled cursor-not-allowed'
          }`}
        >
          Close Others
        </button>
        <button
          type="button"
          onClick={handleCloseAll}
          disabled={!hasAny}
          className={`w-full px-4 py-1.5 text-left text-sm hover:bg-vscode-bg-hover ${
            hasAny ? 'text-vscode-text-primary' : 'text-vscode-text-disabled cursor-not-allowed'
          }`}
        >
          Close All
        </button>
      </motion.div>
    </AnimatePresence>
  );
}
