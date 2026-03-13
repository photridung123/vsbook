import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { useReaderStore } from '@/store';
import { useHotkeys } from 'react-hotkeys-hook';
import { ZOOM_LEVELS } from '@/utils/constants';

export function ZoomControl() {
  const { zoom, setZoom } = useReaderStore();

  const handleZoomIn = () => {
    const currentIndex = ZOOM_LEVELS.indexOf(zoom);
    if (currentIndex < ZOOM_LEVELS.length - 1) {
      setZoom(ZOOM_LEVELS[currentIndex + 1]);
    }
  };

  const handleZoomOut = () => {
    const currentIndex = ZOOM_LEVELS.indexOf(zoom);
    if (currentIndex > 0) {
      setZoom(ZOOM_LEVELS[currentIndex - 1]);
    }
  };

  const handleFitToWidth = () => {
    setZoom(100);
  };

  useHotkeys('mod+plus, mod+=', handleZoomIn);
  useHotkeys('mod+minus', handleZoomOut);
  useHotkeys('mod+0', () => setZoom(100));

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-vscode-bg-tertiary border border-vscode-border rounded-lg shadow-vscode-xl overflow-hidden backdrop-blur-sm"
    >
      <div className="flex flex-col">
        <ControlButton
          icon={<ZoomIn className="w-4 h-4" />}
          label="Zoom In"
          onClick={handleZoomIn}
          disabled={zoom >= 400}
        />

        <div className="h-px bg-vscode-border" />

        <div className="px-4 py-3 text-center bg-vscode-bg-primary/50">
          <span className="text-sm font-bold text-vscode-text-bright">{zoom}%</span>
        </div>

        <div className="h-px bg-vscode-border" />

        <ControlButton
          icon={<ZoomOut className="w-4 h-4" />}
          label="Zoom Out"
          onClick={handleZoomOut}
          disabled={zoom <= 25}
        />

        <div className="h-px bg-vscode-border" />

        <ControlButton
          icon={<Maximize2 className="w-4 h-4" />}
          label="Fit to Width"
          onClick={handleFitToWidth}
        />
      </div>
    </motion.div>
  );
}

function ControlButton({
  icon,
  label,
  onClick,
  disabled = false,
}: {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
  disabled?: boolean;
}) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ backgroundColor: disabled ? 'transparent' : '#2a2d2e', scale: disabled ? 1 : 1.05 }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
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
