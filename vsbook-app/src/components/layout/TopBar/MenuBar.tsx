import { useState } from 'react';
import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  File,
  FolderOpen,
  Settings,
  Eye,
  ZoomIn,
  ZoomOut,
  Maximize2,
  Keyboard,
  Info,
} from 'lucide-react';
import { useFileStore, useReaderStore, useUiStore } from '@/store';
import { MenuSection } from '@/types';

export function MenuBar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { openFileDialog } = useFileStore();
  const { toggleSidebar, setSettingsOpen } = useUiStore();
  const { setZoom: setReaderZoom } = useReaderStore();

  // Close menu when clicking outside
  React.useEffect(() => {
    const handleClickOutside = () => setOpenMenu(null);
    if (openMenu) {
      document.addEventListener('click', handleClickOutside);
      return () => document.removeEventListener('click', handleClickOutside);
    }
  }, [openMenu]);

  const menus: MenuSection[] = [
    {
      label: 'File',
      items: [
        {
          label: 'Open File...',
          icon: <FolderOpen className="w-4 h-4" />,
          shortcut: '⌘O',
          action: openFileDialog,
        },
        {
          label: 'Recent Files',
          icon: <File className="w-4 h-4" />,
          action: () => {},
        },
        {
          label: 'Close File',
          icon: <File className="w-4 h-4" />,
          shortcut: '⌘W',
          action: () => {},
          divider: true,
        },
        {
          label: 'Settings',
          icon: <Settings className="w-4 h-4" />,
          shortcut: '⌘,',
          action: () => setSettingsOpen(true),
        },
      ],
    },
    {
      label: 'View',
      items: [
        {
          label: 'Toggle Sidebar',
          icon: <Eye className="w-4 h-4" />,
          shortcut: '⌘B',
          action: toggleSidebar,
        },
        {
          label: 'Zoom In',
          icon: <ZoomIn className="w-4 h-4" />,
          shortcut: '⌘+',
          action: () => setReaderZoom('in'),
        },
        {
          label: 'Zoom Out',
          icon: <ZoomOut className="w-4 h-4" />,
          shortcut: '⌘-',
          action: () => setReaderZoom('out'),
        },
        {
          label: 'Reset Zoom',
          icon: <Maximize2 className="w-4 h-4" />,
          shortcut: '⌘0',
          action: () => setReaderZoom('reset'),
        },
      ],
    },
    {
      label: 'Help',
      items: [
        {
          label: 'Keyboard Shortcuts',
          icon: <Keyboard className="w-4 h-4" />,
          shortcut: '⌘K ⌘S',
          action: () => {},
        },
        {
          label: 'About',
          icon: <Info className="w-4 h-4" />,
          action: () => {},
        },
      ],
    },
  ];

  return (
    <div className="flex items-center h-full">
      {menus.map((menu) => (
        <div key={menu.label} className="relative h-full flex items-center">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setOpenMenu(openMenu === menu.label ? null : menu.label);
            }}
            className={`h-full px-3 text-sm font-medium transition-colors duration-150 flex items-center ${
              openMenu === menu.label 
                ? 'bg-vscode-bg-hover text-vscode-text-bright' 
                : 'text-vscode-text-primary hover:bg-vscode-bg-hover'
            }`}
          >
            {menu.label}
          </button>

          <AnimatePresence>
            {openMenu === menu.label && (
              <motion.div
                initial={{ opacity: 0, y: -4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.15, ease: [0.4, 0.0, 0.2, 1] }}
                className="absolute top-full left-0 mt-0 min-w-[220px] bg-vscode-bg-tertiary border border-vscode-border rounded-md shadow-vscode-xl overflow-hidden z-[100]"
                onClick={(e) => e.stopPropagation()}
              >
                {menu.items.map((item, index) => (
                  <div key={index}>
                    <button
                      onClick={() => {
                        item.action();
                        setOpenMenu(null);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-vscode-text-primary hover:bg-vscode-accent hover:text-white transition-all duration-150 text-left"
                    >
                      <span className="w-4 h-4 flex items-center justify-center flex-shrink-0">{item.icon}</span>
                      <span className="flex-1 truncate">{item.label}</span>
                      {item.shortcut && (
                        <span className="text-xs text-vscode-text-disabled font-mono ml-4 flex-shrink-0">{item.shortcut}</span>
                      )}
                    </button>
                    {item.divider && <div className="h-px bg-vscode-border my-1" />}
                  </div>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  );
}
