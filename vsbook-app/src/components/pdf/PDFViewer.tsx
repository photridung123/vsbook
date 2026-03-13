import { useState, useEffect, useRef } from 'react';
import { Document, Page } from 'react-pdf';
import { motion } from 'framer-motion';
import { useReaderStore } from '@/store';
import { useVirtualScroll } from '@/hooks/useVirtualScroll';
import { PDFDocument } from '@/types';
import { Spinner } from '@/components/common/Spinner';
import { ZoomControl } from '@/components/controls/ZoomControl';
import { NavigationControls } from '@/components/controls/NavigationControls';

interface PDFViewerProps {
  document: PDFDocument;
}

export function PDFViewer({ document }: PDFViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [pageWidth, setPageWidth] = useState<number>(0);
  const [viewportHeight, setViewportHeight] = useState<number>(0);
  const { currentPage, zoom, viewMode, setTotalPages } = useReaderStore();
  const pageHeight = pageWidth * 1.414;
  const pageGap = 24; // gap-6 between pages
  const totalContentHeight = numPages > 0 ? numPages * pageHeight + (numPages - 1) * pageGap : 0;

  useEffect(() => {
    const updateDimensions = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const padding = 80;
        const width = Math.min(containerWidth - padding, 900);
        setPageWidth((width * zoom) / 100);
        setViewportHeight(containerRef.current.clientHeight);
      }
    };

    updateDimensions();
    window.addEventListener('resize', updateDimensions);
    return () => window.removeEventListener('resize', updateDimensions);
  }, [zoom]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setTotalPages(numPages);
  };

  const effectivePageHeight = pageHeight + pageGap;
  const { visiblePages, handleScroll } = useVirtualScroll({
    totalPages: numPages,
    viewportHeight: viewportHeight,
    pageHeight: effectivePageHeight,
    enabled: viewMode === 'continuous',
  });

  // Scroll to page when currentPage changes (e.g. click section in Explorer)
  useEffect(() => {
    if (viewMode !== 'continuous' || !containerRef.current || effectivePageHeight <= 0) return;
    const targetScroll = (currentPage - 1) * effectivePageHeight;
    containerRef.current.scrollTo({ top: targetScroll, behavior: 'smooth' });
  }, [currentPage, viewMode, effectivePageHeight]);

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
        ref={containerRef}
        onScroll={handleScroll}
        className="h-full overflow-auto custom-scrollbar-elegant"
      >
        <div className="flex flex-col items-center py-10">
          <Document
            file={document.file}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className="flex flex-col items-center justify-center py-20">
                <Spinner size="lg" />
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-4 text-vscode-text-secondary text-sm"
                >
                  Loading {document.name}...
                </motion.p>
              </div>
            }
            error={
              <div className="flex flex-col items-center justify-center py-20 text-vscode-error">
                <p className="text-lg font-semibold mb-2">Failed to load PDF</p>
                <p className="text-sm text-vscode-text-secondary">
                  This file may be corrupted or in an unsupported format
                </p>
              </div>
            }
            className="flex flex-col items-center gap-6"
          >
            {viewMode === 'single' ? (
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <PageWithShadow pageNumber={currentPage} width={pageWidth} />
              </motion.div>
            ) : (
              <div
                className="relative flex flex-col items-center"
                style={{ height: totalContentHeight, paddingTop: 40, paddingBottom: 40 }}
              >
                {visiblePages.map((pageNum) => (
                  <motion.div
                    key={pageNum}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                    className="absolute left-1/2 flex justify-center"
                    style={{
                      top: 40 + (pageNum - 1) * effectivePageHeight,
                      transform: 'translateX(-50%)',
                    }}
                  >
                    <PageWithShadow pageNumber={pageNum} width={pageWidth} />
                  </motion.div>
                ))}
              </div>
            )}
          </Document>
        </div>
      </div>
    </div>
  );
}

function PageWithShadow({ pageNumber, width }: { pageNumber: number; width: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ 
        scale: 1.01, 
        boxShadow: '0 24px 48px rgba(0, 0, 0, 0.7), 0 0 0 1px rgba(0, 122, 204, 0.2)' 
      }}
      transition={{ duration: 0.25, ease: [0.4, 0.0, 0.2, 1] }}
      className="rounded-lg overflow-hidden shadow-vscode-xl bg-white"
    >
      <Page
        pageNumber={pageNumber}
        width={width}
        renderTextLayer={true}
        renderAnnotationLayer={true}
        className="pdf-page"
      />
    </motion.div>
  );
}
