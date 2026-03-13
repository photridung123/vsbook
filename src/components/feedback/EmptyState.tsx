import { motion } from 'framer-motion';
import { BookOpen, Upload, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { FileUploader } from '@/components/upload/FileUploader';

export function EmptyState() {
  const [showUploader, setShowUploader] = useState(false);

  return (
    <div className="h-full flex items-center justify-center bg-vscode-bg-primary px-16 py-12">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-3xl w-full text-center"
      >
        <motion.div
          animate={{
            rotateY: [0, 10, -10, 0],
            scale: [1, 1.05, 1],
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            repeatDelay: 2,
          }}
          className="inline-block mb-16"
        >
          <div className="relative">
            <BookOpen className="w-32 h-32 text-vscode-accent" />
            <motion.div
              animate={{
                opacity: [0.3, 0.7, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute -top-3 -right-3"
            >
              <Sparkles className="w-10 h-10 text-vscode-warning" />
            </motion.div>
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-5xl md:text-6xl font-bold text-vscode-text-bright mb-8 leading-tight"
        >
          Welcome to VSBook
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-xl text-vscode-text-secondary mb-16 leading-relaxed max-w-2xl mx-auto"
        >
          A developer-friendly reader inspired by Visual Studio Code.
          <br />
          Upload PDF → extract text → read by page (font code).
        </motion.p>

        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05, boxShadow: '0 20px 40px rgba(0, 122, 204, 0.4)' }}
          whileTap={{ scale: 0.98 }}
          onClick={() => setShowUploader(true)}
          className="inline-flex items-center gap-4 px-12 py-6 bg-vscode-accent hover:bg-vscode-accent-hover text-white text-xl font-semibold rounded-xl transition-all duration-300 shadow-xl"
        >
          <Upload className="w-7 h-7" />
          Upload Your First PDF
        </motion.button>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-10 max-w-3xl mx-auto"
        >
          {[
            { label: 'Keyboard Shortcuts', shortcut: '⌘K' },
            { label: 'Dark Theme', shortcut: '🌙' },
            { label: 'Smooth Scrolling', shortcut: '⚡' },
          ].map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
              className="flex flex-col items-center gap-4"
            >
              <div className="w-20 h-20 flex items-center justify-center bg-vscode-bg-tertiary rounded-2xl border-2 border-vscode-border hover:border-vscode-accent transition-colors shadow-md">
                <span className="text-3xl">{feature.shortcut}</span>
              </div>
              <span className="text-base text-vscode-text-secondary font-medium">
                {feature.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {showUploader && <FileUploader onClose={() => setShowUploader(false)} />}
    </div>
  );
}
