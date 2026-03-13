import { useState, useCallback, useMemo } from 'react';

interface VirtualScrollOptions {
  totalPages: number;
  viewportHeight: number;
  pageHeight: number;
  enabled: boolean;
  overscan?: number;
}

export function useVirtualScroll({
  totalPages,
  viewportHeight,
  pageHeight,
  enabled,
  overscan = 2,
}: VirtualScrollOptions) {
  const [scrollTop, setScrollTop] = useState(0);

  const visiblePages = useMemo(() => {
    if (!enabled || totalPages === 0 || pageHeight <= 0 || viewportHeight <= 0) {
      return [1];
    }

    const startIndex = Math.floor(scrollTop / pageHeight);
    const endIndex = Math.ceil((scrollTop + viewportHeight) / pageHeight);

    const start = Math.max(0, startIndex - overscan);
    const end = Math.min(totalPages - 1, endIndex + overscan);

    const pages: number[] = [];
    for (let i = start; i <= end; i++) {
      pages.push(i + 1);
    }

    return pages.length > 0 ? pages : [1];
  }, [scrollTop, viewportHeight, pageHeight, totalPages, enabled, overscan]);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  return {
    visiblePages,
    handleScroll,
  };
}
