import { motion, AnimatePresence } from 'framer-motion';
import { useFileStore, useUiStore } from '@/store';
import { TabBar } from './TabBar';
import { DocumentViewer } from '@/components/viewer/DocumentViewer';
import { EmptyState } from '@/components/feedback/EmptyState';

export function EditorPanel() {
  const { files, activeFileId } = useFileStore();
  const { sidebarOpen, sidebarWidth } = useUiStore();

  const activeFile = files.find((f) => f.id === activeFileId);
  const leftOffset = sidebarOpen ? sidebarWidth : 0;

  return (
    <motion.main
      animate={{
        marginLeft: leftOffset,
      }}
      transition={{ duration: 0.25, ease: [0.4, 0.0, 0.6, 1] }}
      className="fixed top-[35px] right-0 bottom-[22px] bg-vscode-bg-primary overflow-hidden"
      style={{ left: 0 }}
    >
      {files.length > 0 && <TabBar />}

      <div className="h-full overflow-hidden" style={{ paddingTop: files.length > 0 ? '35px' : '0' }}>
        <AnimatePresence mode="wait">
          {activeFile ? (
            <motion.div
              key={activeFile.id}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.3, ease: [0.4, 0.0, 0.2, 1] }}
              className="h-full"
            >
              <DocumentViewer document={activeFile} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="h-full"
            >
              <EmptyState />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}
