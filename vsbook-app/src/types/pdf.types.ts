export interface PDFDocument {
  id: string;
  name: string;
  file: File;
  size: number;
  pageCount: number;
  currentPage: number;
  lastOpened: Date;
  thumbnail?: string;
  metadata?: PDFMetadata;
  isExpanded?: boolean;
  children?: PDFSection[];
}

export interface PDFSection {
  id: string;
  parentId: string;
  label: string;
  startPage: number;
  endPage: number;
  type: 'section';
}

export interface PDFMetadata {
  title?: string;
  author?: string;
  subject?: string;
  keywords?: string;
  creator?: string;
  producer?: string;
  creationDate?: Date;
  modificationDate?: Date;
}

export interface PDFPageInfo {
  pageNumber: number;
  width: number;
  height: number;
  rotation: number;
}

export interface PDFRenderOptions {
  scale: number;
  rotation: number;
  quality: 'low' | 'medium' | 'high';
  textLayer: boolean;
  annotationLayer: boolean;
}

export type ViewMode = 'single' | 'continuous' | 'dual';
export type FitMode = 'width' | 'page' | 'custom';
