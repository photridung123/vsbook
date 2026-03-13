/**
 * Book/document: extracted text arranged by "page" (N lines per page from settings).
 * Source: PDF upload → extract text via pdfjs; displayed with code-style font.
 */
export interface BookDocument {
  id: string;
  name: string;
  size: number;
  /** Full text extracted from PDF (or other source) */
  contentText: string;
  lastOpened: Date;
}
