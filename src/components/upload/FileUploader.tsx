import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, XCircle, Loader } from 'lucide-react';
import { useFileStore } from '@/store';
import { validatePdfFile } from '@/utils/fileHelpers';

interface FileUploaderProps {
  onClose: () => void;
}

export function FileUploader({ onClose }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { addFile } = useFileStore();

  const handleFile = useCallback(
    async (file: File) => {
      setError(null);
      setIsUploading(true);

      try {
        const validation = await validatePdfFile(file);
        if (!validation.valid) {
          throw new Error(validation.error);
        }

        await addFile(file);

        setTimeout(onClose, 1000);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to load PDF');
      } finally {
        setIsUploading(false);
      }
    },
    [addFile, onClose]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);

      const file = e.dataTransfer.files[0];
      if (file && (file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf'))) {
        handleFile(file);
      } else {
        setError('Please upload a PDF file');
      }
    },
    [handleFile]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) {
        handleFile(file);
      }
    },
    [handleFile]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ type: 'spring', damping: 30, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-vscode-bg-tertiary rounded-xl border border-vscode-border shadow-vscode-xl max-w-lg w-full p-8"
      >
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-2xl font-bold text-vscode-text-bright">Upload PDF</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-vscode-bg-hover rounded-lg transition-colors duration-200"
          >
            <XCircle className="w-6 h-6 text-vscode-text-secondary hover:text-vscode-text-primary" />
          </button>
        </div>

        <motion.div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          animate={{
            borderColor: isDragging ? '#007acc' : '#3e3e42',
            backgroundColor: isDragging ? 'rgba(0, 122, 204, 0.1)' : 'transparent',
            scale: isDragging ? 1.02 : 1,
          }}
          transition={{ duration: 0.2 }}
          className="border-2 border-dashed rounded-xl p-16 text-center"
        >
          <AnimatePresence mode="wait">
            {isUploading ? (
              <motion.div
                key="uploading"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <Loader className="w-16 h-16 text-vscode-accent animate-spin mb-6" />
                <p className="text-base text-vscode-text-primary font-medium">Extracting text from PDF...</p>
              </motion.div>
            ) : error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <XCircle className="w-16 h-16 text-vscode-error mb-6" />
                <p className="text-base text-vscode-error mb-4 font-medium">{error}</p>
                <button
                  onClick={() => setError(null)}
                  className="px-6 py-2 text-sm text-vscode-accent hover:bg-vscode-accent/10 rounded-md transition-colors font-medium"
                >
                  Try again
                </button>
              </motion.div>
            ) : (
              <motion.div
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center"
              >
                <motion.div
                  animate={{
                    y: isDragging ? -10 : 0,
                    scale: isDragging ? 1.15 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                  className="mb-6"
                >
                  <Upload className="w-20 h-20 text-vscode-accent" />
                </motion.div>
                <p className="text-xl text-vscode-text-primary font-semibold mb-3">
                  Drag & drop your PDF here
                </p>
                <p className="text-base text-vscode-text-secondary mb-8">Text will be extracted and shown by page (font code)</p>
                <label className="px-8 py-3 bg-vscode-accent hover:bg-vscode-accent-hover text-white text-base font-semibold rounded-lg transition-all duration-200 cursor-pointer shadow-lg hover:shadow-xl">
                  Choose File
                  <input
                    type="file"
                    accept="application/pdf,.pdf"
                    onChange={handleFileInput}
                    className="hidden"
                  />
                </label>
                <p className="text-sm text-vscode-text-secondary mt-6">Maximum file size: 50MB</p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
