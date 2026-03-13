import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface ResizeHandleProps {
  onWidthChange: (width: number) => void;
}

export function ResizeHandle({ onWidthChange }: ResizeHandleProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = useCallback(
    (e: React.MouseEvent) => {
      e.preventDefault();
      setIsDragging(true);

      const handleMouseMove = (moveEvent: MouseEvent) => {
        const newWidth = Math.max(150, Math.min(500, moveEvent.clientX));
        onWidthChange(newWidth);
      };

      const handleMouseUp = () => {
        setIsDragging(false);
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };

      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
    },
    [onWidthChange]
  );

  return (
    <motion.div
      onMouseDown={handleMouseDown}
      whileHover={{ 
        backgroundColor: 'rgba(0, 122, 204, 0.3)',
        width: '6px',
      }}
      animate={{
        backgroundColor: isDragging ? 'rgba(0, 122, 204, 0.6)' : 'transparent',
        width: isDragging ? '6px' : '4px',
      }}
      transition={{ duration: 0.2 }}
      className="cursor-col-resize relative"
    >
      {isDragging && (
        <motion.div
          initial={{ opacity: 0, scaleX: 0 }}
          animate={{ opacity: 1, scaleX: 1 }}
          className="absolute left-0 top-0 bottom-0 w-full bg-vscode-accent shadow-lg shadow-vscode-accent/50"
        />
      )}
    </motion.div>
  );
}
