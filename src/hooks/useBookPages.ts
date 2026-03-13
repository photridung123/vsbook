import { useMemo } from 'react';
import { useUiStore } from '@/store';
import { BookDocument } from '@/types';
import { textToWords, getPageCountByWords, getPageText } from '@/utils/bookContent';

export function useBookPages(doc: BookDocument | null) {
  const wordsPerPage = useUiStore((s) => s.wordsPerPage);

  return useMemo(() => {
    if (!doc || !doc.contentText) return { pageCount: 0, getPageContent: (_p: number) => '' };

    const words = textToWords(doc.contentText);
    const pageCount = getPageCountByWords(words.length, wordsPerPage);

    const getPageContent = (pageNum: number) =>
      getPageText(words, pageNum, wordsPerPage);

    return { pageCount, getPageContent };
  }, [doc, wordsPerPage]);
}
