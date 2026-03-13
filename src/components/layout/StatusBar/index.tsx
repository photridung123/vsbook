import { motion } from 'framer-motion';
import { FileText, ZoomIn, Eye, Clock } from 'lucide-react';
import { useFileStore, useReaderStore } from '@/store';
import { useBookPages } from '@/hooks/useBookPages';
import { formatFileSize, formatDuration } from '@/utils/formatters';

export function StatusBar() {
  const { files, activeFileId } = useFileStore();
  const { currentPage, zoom, viewMode, readingTime } = useReaderStore();
  const activeFile = files.find((f) => f.id === activeFileId);
  const { pageCount } = useBookPages(activeFile ?? null);

  if (!activeFile) {
    return (
      <div className="fixed bottom-0 left-0 right-0 h-[22px] bg-vscode-accent flex items-center px-3">
        <span className="text-xs text-white font-medium">VSBook - Ready</span>
      </div>
    );
  }

  const progressPercent =
    pageCount > 0 ? ((currentPage / pageCount) * 100).toFixed(0) : '0';

  return (
    <motion.div
      initial={{ y: 22 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.3, ease: [0.4, 0.0, 0.6, 1] }}
      className="fixed bottom-0 left-0 right-0 h-[22px] bg-vscode-accent flex items-center justify-between px-5 text-white z-50 shadow-lg"
    >
      <div className="flex items-center gap-5">
        <StatusItem icon={<FileText className="w-4 h-4" />} label={activeFile.name} />
        <div className="w-px h-3 bg-white/20" />
        <StatusItem label={formatFileSize(activeFile.size)} />
        {readingTime > 0 && (
          <>
            <div className="w-px h-3 bg-white/20" />
            <StatusItem icon={<Clock className="w-4 h-4" />} label={formatDuration(readingTime)} />
          </>
        )}
      </div>

      <div className="flex items-center gap-4">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 120 }}
          className="hidden md:flex items-center gap-3"
        >
          <div className="w-[120px] h-1.5 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.4, ease: [0.4, 0.0, 0.2, 1] }}
              className="h-full bg-white rounded-full shadow-sm"
            />
          </div>
          <span className="text-xs font-bold min-w-[32px]">{progressPercent}%</span>
        </motion.div>
      </div>

      <div className="flex items-center gap-5">
        <StatusItem label={`Page ${currentPage} of ${pageCount}`} />
        <div className="w-px h-3 bg-white/20" />
        <StatusItem icon={<ZoomIn className="w-4 h-4" />} label={`${zoom}%`} />
        <div className="w-px h-3 bg-white/20" />
        <StatusItem icon={<Eye className="w-4 h-4" />} label={viewMode} />
      </div>
    </motion.div>
  );
}

function StatusItem({ icon, label }: { icon?: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-2.5 text-xs font-medium">
      {icon}
      <span className="tracking-wide">{label}</span>
    </div>
  );
}
