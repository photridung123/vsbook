import * as pdfjs from 'pdfjs-dist';

export function configurePDFWorker() {
  pdfjs.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.mjs';
}
