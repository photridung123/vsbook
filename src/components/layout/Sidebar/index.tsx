import { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileX, FolderOpen, Upload } from 'lucide-react';
import { useFileStore, useUiStore } from '@/store';
import { FileItem } from './FileItem';
import { ResizeHandle } from './ResizeHandle';
import { FileUploader } from '@/components/upload/FileUploader';

export function Sidebar() {
  const { files, activeFileId } = useFileStore();
  const { sidebarOpen, sidebarWidth, setSidebarWidth } = useUiStore();
  const [showUploader, setShowUploader] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <motion.aside
          ref={sidebarRef}
          initial={{ x: -260 }}
          animate={{ x: 0 }}
          exit={{ x: -260 }}
          transition={{ duration: 0.25, ease: [0.4, 0.0, 0.6, 1] }}
          style={{ width: sidebarWidth }}
          className="fixed left-0 top-[35px] bottom-[22px] bg-vscode-bg-secondary border-r border-vscode-border z-40 flex"
        >
          <div className="flex-1 flex flex-col overflow-hidden">
            <div className="h-[35px] flex items-center justify-between px-3 border-b border-vscode-border bg-vscode-bg-secondary">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-vscode-text-secondary" />
                <span className="text-xs font-semibold text-vscode-text-secondary uppercase tracking-wide">
                  Explorer
                </span>
              </div>
              <motion.button
                onClick={() => setShowUploader(true)}
                whileHover={{ scale: 1.05, backgroundColor: '#2a2d2e' }}
                whileTap={{ scale: 0.95 }}
                className="w-7 h-7 flex items-center justify-center rounded-md transition-all duration-150 hover:bg-vscode-bg-hover"
                title="Upload PDF"
              >
                <Upload className="w-4 h-4 text-vscode-text-secondary hover:text-vscode-accent transition-colors" />
              </motion.button>
            </div>

            <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar-thin">
              {files.length === 0 ? (
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col items-center justify-center py-12 px-4 text-center"
                >
                  <FileX className="w-16 h-16 text-vscode-text-disabled mb-4" />
                  <p className="text-sm text-vscode-text-secondary mb-4">No files open</p>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setShowUploader(true)}
                    className="w-full px-4 py-2 bg-vscode-accent hover:bg-vscode-accent-hover text-white text-sm font-medium rounded transition-colors"
                  >
                    Upload PDF
                  </motion.button>
                </motion.div>
              ) : (
                <div className="py-1">
                  {files.map((file) => (
                    <FileItem key={file.id} file={file} isActive={file.id === activeFileId} />
                  ))}
                </div>
              )}
            </div>
          </div>

          <ResizeHandle onWidthChange={setSidebarWidth} />

          <AnimatePresence>
            {showUploader && <FileUploader onClose={() => setShowUploader(false)} />}
          </AnimatePresence>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
