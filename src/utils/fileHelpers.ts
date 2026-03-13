import { FileValidation } from '@/types';

export async function validatePdfFile(file: File): Promise<FileValidation> {
  if (file.type !== 'application/pdf' && !file.name.toLowerCase().endsWith('.pdf')) {
    return { valid: false, error: 'File must be a PDF' };
  }

  const maxSize = 50 * 1024 * 1024;
  if (file.size > maxSize) {
    return { valid: false, error: 'File size exceeds 50MB limit' };
  }

  try {
    const buffer = await file.slice(0, 4).arrayBuffer();
    const header = new Uint8Array(buffer);
    const isPDF =
      header[0] === 0x25 && header[1] === 0x50 && header[2] === 0x44 && header[3] === 0x46;
    if (!isPDF) return { valid: false, error: 'File is not a valid PDF' };
  } catch {
    return { valid: false, error: 'Cannot read file' };
  }

  return { valid: true };
}

export function generateFileId(file: File): string {
  return `${file.name}-${file.size}-${file.lastModified}`;
}

export function getFileExtension(filename: string): string {
  return filename.split('.').pop()?.toLowerCase() || '';
}
