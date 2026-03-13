import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useReaderStore } from '@/store';
import { useHotkeys } from 'react-hotkeys-hook';

export function NavigationControls() {
  const { currentPage, totalPages, setCurrentPage } = useReaderStore();

  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);
  const goToPreviousPage = () => setCurrentPage(Math.max(1, currentPage - 1));
  const goToNextPage = () => setCurrentPage(Math.min(totalPages, currentPage + 1));

  useHotkeys('home', goToFirstPage);
  useHotkeys('end', goToLastPage);
  useHotkeys('left, up, pageup', goToPreviousPage);
  useHotkeys('right, down, pagedown, space', goToNextPage);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3, delay: 0.1 }}
      className="bg-vscode-bg-tertiary border border-vscode-border rounded-lg shadow-vscode-xl overflow-hidden backdrop-blur-sm"
    >
      <div className="flex flex-col">
        <NavButton
          icon={<ChevronsLeft className="w-4 h-4" />}
          onClick={goToFirstPage}
          disabled={currentPage === 1}
          label="First Page"
        />

        <div className="h-px bg-vscode-border" />

        <NavButton
          icon={<ChevronLeft className="w-4 h-4" />}
          onClick={goToPreviousPage}
          disabled={currentPage === 1}
          label="Previous"
        />

        <div className="h-px bg-vscode-border" />

        <NavButton
          icon={<ChevronRight className="w-4 h-4" />}
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          label="Next"
        />

        <div className="h-px bg-vscode-border" />

        <NavButton
          icon={<ChevronsRight className="w-4 h-4" />}
          onClick={goToLastPage}
          disabled={currentPage === totalPages}
          label="Last Page"
        />
      </div>
    </motion.div>
  );
}

function NavButton({
  icon,
  onClick,
  disabled,
  label,
}: {
  icon: React.ReactNode;
  onClick: () => void;
  disabled: boolean;
  label: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { backgroundColor: '#2a2d2e', x: 3, scale: 1.05 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      transition={{ duration: 0.15 }}
      className={`
        px-4 py-3 flex items-center justify-center
        transition-all duration-200
        ${
          disabled
            ? 'text-vscode-text-disabled cursor-not-allowed opacity-40'
            : 'text-vscode-text-primary hover:text-vscode-text-bright cursor-pointer'
        }
      `}
      title={label}
    >
      {icon}
    </motion.button>
  );
}
