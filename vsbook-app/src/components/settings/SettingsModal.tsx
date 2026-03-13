import { useState, useEffect } from 'react';
import { Modal } from '@/components/common/Modal';
import { useUiStore } from '@/store';
import { WORDS_PER_PAGE_MIN, WORDS_PER_PAGE_MAX } from '@/utils/constants';

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SettingsModal({ isOpen, onClose }: SettingsModalProps) {
  const { wordsPerPage, setWordsPerPage } = useUiStore();
  const [inputValue, setInputValue] = useState(String(wordsPerPage));

  useEffect(() => {
    if (isOpen) setInputValue(String(wordsPerPage));
  }, [isOpen, wordsPerPage]);

  const handleApply = () => {
    const num = parseInt(inputValue, 10);
    if (!Number.isNaN(num)) {
      setWordsPerPage(num);
    }
    onClose();
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Settings" size="md">
      <div className="space-y-6">
        <div>
          <label
            htmlFor="words-per-page"
            className="block text-sm font-medium text-vscode-text-primary mb-2"
          >
            Số từ trên 1 trang
          </label>
          <p className="text-xs text-vscode-text-secondary mb-2">
            Mỗi tab = một trang, tối đa số từ này. Mặc định: 1000. Cho phép từ{' '}
            {WORDS_PER_PAGE_MIN} đến {WORDS_PER_PAGE_MAX}.
          </p>
          <input
            id="words-per-page"
            type="number"
            min={WORDS_PER_PAGE_MIN}
            max={WORDS_PER_PAGE_MAX}
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="w-full px-4 py-2 bg-vscode-bg-primary border border-vscode-border rounded-lg text-vscode-text-primary focus:outline-none focus:ring-2 focus:ring-vscode-accent"
          />
        </div>
        <div className="flex justify-end gap-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-vscode-text-primary hover:bg-vscode-bg-hover rounded-lg transition-colors"
          >
            Hủy
          </button>
          <button
            onClick={handleApply}
            className="px-4 py-2 bg-vscode-accent hover:bg-vscode-accent-hover text-white rounded-lg transition-colors"
          >
            Áp dụng
          </button>
        </div>
      </div>
    </Modal>
  );
}
