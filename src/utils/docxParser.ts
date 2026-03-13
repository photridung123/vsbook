import mammoth from 'mammoth';

/**
 * Convert DOCX file to HTML using mammoth.
 * Use after converting PDF → DOCX (e.g. via CloudConvert).
 */
export async function docxToHtml(file: File): Promise<string> {
  const arrayBuffer = await file.arrayBuffer();
  const result = await mammoth.convertToHtml({ arrayBuffer });
  if (result.messages.length > 0) {
    console.warn('Mammoth messages:', result.messages);
  }
  return result.value;
}
