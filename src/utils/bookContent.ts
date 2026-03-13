/**
 * Chunk content by words for "pages". Each page = up to N words (setting).
 */

/** Split text into words (by whitespace). */
export function textToWords(text: string): string[] {
  return text.trim().split(/\s+/).filter(Boolean);
}

/** Total number of pages given word count and words per page. */
export function getPageCountByWords(wordCount: number, wordsPerPage: number): number {
  if (wordsPerPage <= 0 || wordCount === 0) return 1;
  return Math.ceil(wordCount / wordsPerPage);
}

/** Get text for a given page (1-based). Returns string of words for that page. */
export function getPageText(
  words: string[],
  pageNum: number,
  wordsPerPage: number
): string {
  if (words.length === 0) return '';
  const start = (pageNum - 1) * wordsPerPage;
  const end = Math.min(start + wordsPerPage, words.length);
  return words.slice(start, end).join(' ');
}
