import { useEffect, useRef, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { useReaderStore } from '@/store';
import { BookDocument } from '@/types';
import { useBookPages } from '@/hooks/useBookPages';
import { ZoomControl } from '@/components/controls/ZoomControl';
import { NavigationControls } from '@/components/controls/NavigationControls';

const READING_BAND_HEIGHT = 36;

interface DocumentViewerProps {
  document: BookDocument;
}

const BASE_FONT_SIZE_PX = 14;
/** Max chars per logical line when text has no newlines (PDF often gives one block). */
const CHARS_PER_LINE = 90;

/** Split text into display lines: by newline, or by ~CHARS_PER_LINE at word boundaries. */
function toDisplayLines(text: string): string[] {
  const trimmed = text.trim();
  if (!trimmed) return [];

  const byNewline = trimmed.split(/\n/);
  if (byNewline.length > 1) return byNewline.map((s) => s.trimEnd());

  const words = trimmed.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const w of words) {
    const next = current ? `${current} ${w}` : w;
    if (next.length >= CHARS_PER_LINE && current) {
      lines.push(current);
      current = w;
    } else {
      current = next;
    }
  }
  if (current) lines.push(current);
  return lines;
}

export function DocumentViewer({ document: doc }: DocumentViewerProps) {
  const { currentPage, setTotalPages, setCurrentPage, zoom } = useReaderStore();
  const { pageCount, getPageContent } = useBookPages(doc);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [readingBandTop, setReadingBandTop] = useState<number | null>(null);
  /** Line index currently hovered or "active" – highlighted for focus */
  const [activeLineIndex, setActiveLineIndex] = useState<number | null>(null);

  useEffect(() => {
    if (pageCount > 0) setTotalPages(pageCount);
  }, [pageCount, setTotalPages]);

  useEffect(() => {
    setCurrentPage(1);
  }, [doc.id, setCurrentPage]);

  useEffect(() => {
    setActiveLineIndex(null);
  }, [doc.id, currentPage]);

  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const el = scrollRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollTop = el.scrollTop;
      const y = e.clientY - rect.top + scrollTop;
      setReadingBandTop(y - READING_BAND_HEIGHT / 2);
    },
    []
  );

  const handleContentLeave = useCallback(() => {
    setReadingBandTop(null);
    setActiveLineIndex(null);
  }, []);

  const pageText = getPageContent(currentPage);
  const lines = pageText ? toDisplayLines(pageText) : [];

  return (
    <div className="relative h-full bg-vscode-bg-primary">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
        className="absolute top-8 right-8 z-20 flex flex-col gap-4"
      >
        <ZoomControl />
        <NavigationControls />
      </motion.div>

      <div
        ref={scrollRef}
        className="h-full overflow-auto custom-scrollbar-elegant px-8 py-10"
        onMouseMove={handleMouseMove}
        onMouseLeave={handleContentLeave}
      >
        <motion.div
          key={`${doc.id}-${currentPage}`}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="relative max-w-3xl mx-auto min-h-full"
        >
          {/* Cursor-following reading band */}
          {readingBandTop != null && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.15 }}
              className="absolute left-0 right-0 rounded pointer-events-none z-0"
              style={{
                top: readingBandTop,
                height: READING_BAND_HEIGHT,
                background: 'rgba(0, 122, 204, 0.08)',
                borderLeft: '3px solid rgba(0, 122, 204, 0.5)',
              }}
            />
          )}

          <div
            className="relative z-10 max-w-none font-mono leading-relaxed text-vscode-editor-foreground select-text"
            style={{
              whiteSpace: 'pre-wrap',
              fontSize: `${(BASE_FONT_SIZE_PX * zoom) / 100}px`,
            }}
          >
            {!pageText ? (
              <p className="text-vscode-text-secondary">No content for this page.</p>
            ) : lines.length > 0 ? (
              lines.map((line, i) => {
                const isActive = activeLineIndex === i;
                return (
                  <div
                    key={i}
                    onMouseEnter={() => setActiveLineIndex(i)}
                    className={`
                      pl-3 pr-2 py-1 -ml-3 -mr-2 rounded-r transition-all duration-150 border-l-2
                      ${isActive
                        ? 'bg-vscode-bg-hover/70 border-vscode-accent'
                        : 'border-transparent hover:bg-vscode-bg-hover/50 hover:border-vscode-accent/50'
                      }
                    `}
                  >
                    {line || '\u00A0'}
                  </div>
                );
              })
            ) : (
              pageText
            )}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
