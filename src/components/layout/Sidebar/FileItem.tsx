import { motion, AnimatePresence } from 'framer-motion';
import { FileText, X, ChevronRight, FolderClosed, FolderOpen } from 'lucide-react';
import { useState } from 'react';
import { useFileStore, useReaderStore } from '@/store';
import { BookDocument } from '@/types';
import { useBookPages } from '@/hooks/useBookPages';

interface FileItemProps {
  file: BookDocument;
  isActive: boolean;
}

export function FileItem({ file, isActive }: FileItemProps) {
  const { setActiveFile, removeFile } = useFileStore();
  const { currentPage, setCurrentPage, setTotalPages } = useReaderStore();
  const { pageCount } = useBookPages(file);
  const [isExpanded, setIsExpanded] = useState(false);

  // Generate sections (pages groups of 10)
  const sections = [];
  const pagesPerSection = 10;
  for (let i = 0; i < pageCount; i += pagesPerSection) {
    const start = i + 1;
    const end = Math.min(i + pagesPerSection, pageCount);
    sections.push({
      id: `${file.id}-section-${i}`,
      label: `Pages ${start}-${end}`,
      startPage: start,
      endPage: end,
    });
  }

  return (
    <div>
      {/* Folder/File Item */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        exit={{ opacity: 0, x: -20 }}
        className={`
          group relative flex items-center gap-1 px-2 py-1 cursor-pointer
          transition-all duration-150
          ${isActive ? 'bg-vscode-bg-active' : 'hover:bg-vscode-bg-hover'}
        `}
      >
        {/* Chevron Icon - only expand/collapse, does not switch file */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            setIsExpanded(!isExpanded);
          }}
          animate={{ rotate: isExpanded ? 90 : 0 }}
          transition={{ duration: 0.2 }}
          className="w-4 h-4 flex items-center justify-center flex-shrink-0 text-vscode-text-secondary hover:text-vscode-text-primary"
        >
          <ChevronRight className="w-3 h-3" />
        </motion.button>

        {/* Folder + File Name: click switches to this file's tab (VSCode behavior) */}
        <div
          className="flex-1 min-w-0 flex items-center gap-1"
          onClick={() => setActiveFile(file.id)}
        >
          <div className="flex-shrink-0">
            {isExpanded ? (
              <FolderOpen className="w-4 h-4 text-vscode-accent" />
            ) : (
              <FolderClosed className="w-4 h-4 text-vscode-text-secondary" />
            )}
          </div>
          <span className="flex-1 min-w-0 text-sm truncate text-vscode-text-primary hover:text-vscode-text-bright">
            {file.name}
          </span>
        </div>

        {/* Close Button */}
        <motion.button
          onClick={(e) => {
            e.stopPropagation();
            removeFile(file.id);
          }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="w-4 h-4 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
          title="Close"
        >
          <X className="w-3 h-3 text-vscode-text-secondary hover:text-vscode-error" />
        </motion.button>
      </motion.div>

      {/* Sections (Expanded) */}
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            {sections.map((section, index) => {
              const isSectionActive =
                isActive &&
                currentPage >= section.startPage &&
                currentPage <= section.endPage;

              return (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.03 }}
                onClick={() => {
                  // VSCode-like behavior: clicking a page section
                  // also activates this file's tab in the editor
                  if (!isActive) {
                    setActiveFile(file.id);
                  }
                  setTotalPages(pageCount);
                  setCurrentPage(section.startPage);
                }}
                className={`flex items-center gap-1 pl-7 pr-2 py-1 cursor-pointer transition-colors duration-150 ${
                  isSectionActive ? 'bg-vscode-bg-active text-vscode-text-primary' : 'hover:bg-vscode-bg-hover'
                }`}
              >
                <FileText
                  className={`w-4 h-4 flex-shrink-0 ${
                    isSectionActive ? 'text-vscode-accent' : 'text-vscode-text-disabled'
                  }`}
                />
                <span
                  className={`flex-1 text-xs truncate ${
                    isSectionActive
                      ? 'text-vscode-text-primary'
                      : 'text-vscode-text-secondary hover:text-vscode-text-primary'
                  }`}
                >
                  {section.label}
                </span>
              </motion.div>
            );
          })}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
