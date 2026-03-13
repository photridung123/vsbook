import { useRef, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FileText, X } from 'lucide-react';
import { useFileStore, useReaderStore } from '@/store';
import { useBookPages } from '@/hooks/useBookPages';
import { TabContextMenu } from './TabContextMenu';

/**
 * Tab bar of pages for the active document. Each tab = one page (up to N words).
 * Right-click: context menu (Close, Close Others, Close All) like VSCode.
 */
export function TabBar() {
  const { files, activeFileId } = useFileStore();
  const { currentPage, setCurrentPage } = useReaderStore();
  const activeFile = files.find((f) => f.id === activeFileId);
  const { pageCount } = useBookPages(activeFile ?? null);
  const activeTabRef = useRef<HTMLDivElement>(null);
  const [contextMenu, setContextMenu] = useState<{ x: number; y: number } | null>(null);

  useEffect(() => {
    if (currentPage > 0 && activeTabRef.current) {
      activeTabRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'nearest' });
    }
  }, [currentPage]);

  const handleContextMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    setContextMenu({ x: e.clientX, y: e.clientY });
  };

  if (!activeFile || pageCount === 0) return null;

  return (
    <>
      <div
        className="h-[35px] bg-vscode-bg-secondary border-b border-vscode-border flex items-center overflow-x-auto custom-scrollbar-thin"
        onContextMenu={handleContextMenu}
      >
        <div className="flex items-center h-full">
          {Array.from({ length: pageCount }, (_, i) => {
            const pageNum = i + 1;
            const isActive = currentPage === pageNum;

            return (
              <motion.div
                key={pageNum}
                ref={isActive ? activeTabRef : undefined}
                onClick={() => setCurrentPage(pageNum)}
                onContextMenu={handleContextMenu}
                className={`
                  group relative flex items-center gap-2 pl-4 pr-1 h-[35px] border-r border-vscode-border
                  cursor-pointer transition-all duration-200 shrink-0
                  ${
                    isActive
                      ? 'bg-vscode-bg-primary text-vscode-text-bright'
                      : 'bg-vscode-bg-secondary text-vscode-text-primary hover:bg-vscode-bg-hover'
                  }
                `}
                whileHover={{ y: isActive ? 0 : -1 }}
                transition={{ duration: 0.15 }}
              >
                <FileText
                  className={`w-4 h-4 flex-shrink-0 ${
                    isActive ? 'text-vscode-accent' : 'text-vscode-text-secondary'
                  }`}
                />
                <span className="text-sm whitespace-nowrap font-medium">Page {pageNum}</span>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    // Close this document
                    useFileStore.getState().removeFile(activeFile.id);
                  }}
                  className="p-1 rounded opacity-0 group-hover:opacity-100 hover:bg-vscode-bg-hover transition-opacity"
                  title="Close"
                >
                  <X className="w-3.5 h-3.5 text-vscode-text-secondary hover:text-vscode-text-primary" />
                </button>

                {isActive && (
                  <motion.div
                    layoutId="activePageTab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-vscode-accent"
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {contextMenu && activeFile && (
        <TabContextMenu
          x={contextMenu.x}
          y={contextMenu.y}
          documentId={activeFile.id}
          onClose={() => setContextMenu(null)}
        />
      )}
    </>
  );
}
