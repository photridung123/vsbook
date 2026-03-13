import { FileText } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFileStore } from '@/store';
import { MenuBar } from './MenuBar';
import { WindowControls } from './WindowControls';

export function TopBar() {
  const { files, activeFileId } = useFileStore();
  const activeFile = files.find((f) => f.id === activeFileId);

  return (
    <motion.div
      initial={{ y: -35 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0.0, 0.6, 1] }}
      className="fixed top-0 left-0 right-0 h-[35px] bg-vscode-bg-secondary border-b border-vscode-border z-50 shadow-sm"
    >
      <div className="flex items-center justify-between h-full px-2">
        <div className="flex items-center h-full">
          <MenuBar />
        </div>

        <div className="flex-1 flex items-center justify-center px-4 min-w-0">
          {activeFile && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.2 }}
              className="flex items-center gap-2 text-vscode-text-primary text-sm"
            >
              <FileText className="w-4 h-4 text-vscode-accent flex-shrink-0" />
              <span className="font-medium truncate max-w-md">{activeFile.name}</span>
            </motion.div>
          )}
        </div>

        <div className="flex items-center h-full">
          <WindowControls />
        </div>
      </div>
    </motion.div>
  );
}
