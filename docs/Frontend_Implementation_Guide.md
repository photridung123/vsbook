# 🎨 VSBook Frontend Implementation Guide
## Visual Studio Code-Inspired PDF Ebook Reader

**Project:** VSBook - Premium Developer Ebook Reader  
**Version:** 1.0  
**Lead:** Senior Frontend Developer (20+ Years Experience)  
**Date:** February 26, 2026  
**Focus:** Exceptional UI/UX with VSCode Aesthetic

---

## 🌟 Design Philosophy

### Core Principles

**"Code meets Literature"** - Where developer tools inspire reading experiences.

1. **🎭 Aesthetic Excellence:**
   - VSCode's refined, professional dark theme
   - Subtle animations that delight without distraction
   - Pixel-perfect alignment and spacing
   - Visual hierarchy that guides the eye

2. **⚡ Performance as Feature:**
   - Buttery smooth 60fps scrolling
   - Instant response to user interactions
   - Optimized rendering for marathon reading sessions
   - Zero layout shifts or jank

3. **🎯 Purposeful Minimalism:**
   - Every element serves a purpose
   - Chrome that fades into the background
   - Content-first approach
   - Distraction-free reading environment

4. **💎 Developer Joy:**
   - Familiar VSCode patterns
   - Muscle-memory keyboard shortcuts
   - Customizable workspace
   - Professional tool aesthetics

---

## 🎨 Visual Design System

### Color Palette - VSCode Dark+ Theme

#### Primary Colors

```css
/* Background Hierarchy */
--vscode-bg-deepest: #1a1a1a;           /* Editor gutter */
--vscode-bg-primary: #1e1e1e;           /* Main editor */
--vscode-bg-secondary: #252526;         /* Sidebar background */
--vscode-bg-tertiary: #2d2d30;          /* Input background */
--vscode-bg-elevated: #37373d;          /* Active elements */

/* Interactive States */
--vscode-bg-hover: #2a2d2e;             /* Hover state */
--vscode-bg-active: #37373d;            /* Active/selected */
--vscode-bg-focus: #042348;             /* Focus outline bg */

/* Accent Colors */
--vscode-accent-primary: #007acc;       /* VSCode blue */
--vscode-accent-hover: #0e639c;         /* Hover blue */
--vscode-accent-pressed: #005a9e;       /* Active blue */
--vscode-accent-subtle: rgba(0, 122, 204, 0.1);

/* Text Colors */
--vscode-text-bright: #ffffff;          /* Headers, emphasis */
--vscode-text-primary: #cccccc;         /* Body text */
--vscode-text-secondary: #858585;       /* Muted text */
--vscode-text-disabled: #656565;        /* Disabled */
--vscode-text-subtle: #4d4d4d;          /* Very subtle */

/* Borders & Dividers */
--vscode-border-primary: #3e3e42;       /* Main borders */
--vscode-border-subtle: #454545;        /* Subtle dividers */
--vscode-border-active: #007acc;        /* Active borders */

/* Semantic Colors */
--vscode-success: #89d185;              /* Success green */
--vscode-warning: #cca700;              /* Warning yellow */
--vscode-error: #f48771;                /* Error red */
--vscode-info: #75beff;                 /* Info blue */

/* Shadow System */
--shadow-sm: 0 2px 4px rgba(0, 0, 0, 0.2);
--shadow-md: 0 4px 8px rgba(0, 0, 0, 0.3);
--shadow-lg: 0 8px 16px rgba(0, 0, 0, 0.4);
--shadow-xl: 0 16px 32px rgba(0, 0, 0, 0.5);
```

### Typography System

```css
/* Font Families */
--font-ui: 'Segoe UI', 'SF Pro Text', -apple-system, BlinkMacSystemFont, 'Roboto', sans-serif;
--font-mono: 'Consolas', 'Monaco', 'Courier New', monospace;
--font-reading: 'Georgia', 'Cambria', 'Times New Roman', serif; /* For PDF content */

/* Font Sizes (VSCode Exact) */
--text-xs: 11px;      /* Tiny labels */
--text-sm: 12px;      /* Status bar */
--text-base: 13px;    /* Default UI */
--text-md: 14px;      /* Sidebar items */
--text-lg: 16px;      /* Section headers */
--text-xl: 20px;      /* Page headers */
--text-2xl: 24px;     /* Titles */

/* Font Weights */
--weight-normal: 400;
--weight-medium: 500;
--weight-semibold: 600;
--weight-bold: 700;

/* Line Heights */
--leading-tight: 1.2;
--leading-normal: 1.5;
--leading-relaxed: 1.75;
```

### Spacing System

```css
/* Base Unit: 4px */
--space-1: 4px;
--space-2: 8px;
--space-3: 12px;
--space-4: 16px;
--space-5: 20px;
--space-6: 24px;
--space-8: 32px;
--space-10: 40px;
--space-12: 48px;
--space-16: 64px;

/* Layout Dimensions */
--topbar-height: 35px;
--statusbar-height: 22px;
--sidebar-width-default: 250px;
--sidebar-width-min: 150px;
--sidebar-width-max: 500px;
--sidebar-collapsed: 48px;
```

### Animation System

```css
/* Timing Functions */
--ease-smooth: cubic-bezier(0.4, 0.0, 0.2, 1);
--ease-bounce: cubic-bezier(0.68, -0.55, 0.265, 1.55);
--ease-vscode: cubic-bezier(0.4, 0.0, 0.6, 1);

/* Durations */
--duration-instant: 100ms;
--duration-fast: 150ms;
--duration-normal: 250ms;
--duration-slow: 350ms;

/* Transitions */
--transition-bg: background-color var(--duration-fast) var(--ease-smooth);
--transition-color: color var(--duration-fast) var(--ease-smooth);
--transition-transform: transform var(--duration-normal) var(--ease-smooth);
--transition-all: all var(--duration-normal) var(--ease-smooth);
```

---

## 🏗️ Architecture Overview

### Technology Stack

```typescript
// Core Framework
- React 18.2+                // UI library
- TypeScript 5.0+            // Type safety
- Vite 5.0+                  // Build tool & dev server

// UI & Styling
- TailwindCSS 3.4+           // Utility-first CSS
- Framer Motion 11+          // Animations
- Lucide React               // Icon library
- clsx / tailwind-merge      // Conditional classes

// PDF Handling
- react-pdf 7.7+             // PDF rendering
- pdfjs-dist 4.0+            // PDF.js core

// State Management
- Zustand 4.5+               // Lightweight state
- React Query 5.0+           // Async state (future)

// Utilities
- date-fns                   // Date formatting
- file-saver                 // File downloads (export)
- react-hotkeys-hook         // Keyboard shortcuts
```

### Project Structure

```
vsbook/
├── public/
│   ├── assets/
│   │   ├── icons/
│   │   └── samples/
│   └── pdf.worker.min.js
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── AppLayout.tsx                 # Main layout container
│   │   │   ├── TopBar/
│   │   │   │   ├── index.tsx                 # Top navigation bar
│   │   │   │   ├── MenuBar.tsx               # File/Edit/View menus
│   │   │   │   ├── TitleBar.tsx              # Window title
│   │   │   │   └── WindowControls.tsx        # Min/Max/Close buttons
│   │   │   ├── Sidebar/
│   │   │   │   ├── index.tsx                 # Sidebar container
│   │   │   │   ├── FileExplorer.tsx          # File list panel
│   │   │   │   ├── FileItem.tsx              # Individual file item
│   │   │   │   ├── FileItemActions.tsx       # Context menu
│   │   │   │   ├── ActivityBar.tsx           # Left icon bar
│   │   │   │   └── ResizeHandle.tsx          # Drag to resize
│   │   │   ├── EditorPanel/
│   │   │   │   ├── index.tsx                 # Editor container
│   │   │   │   ├── TabBar.tsx                # Open file tabs
│   │   │   │   ├── Tab.tsx                   # Individual tab
│   │   │   │   ├── EditorContent.tsx         # Main reading area
│   │   │   │   └── Breadcrumb.tsx            # File path breadcrumb
│   │   │   └── StatusBar/
│   │   │       ├── index.tsx                 # Bottom status bar
│   │   │       ├── PageIndicator.tsx         # Page X of Y
│   │   │       ├── ZoomIndicator.tsx         # Zoom level
│   │   │       ├── FileInfo.tsx              # File metadata
│   │   │       └── ProgressBar.tsx           # Reading progress
│   │   ├── pdf/
│   │   │   ├── PDFViewer.tsx                 # Main PDF renderer
│   │   │   ├── PDFPage.tsx                   # Single page component
│   │   │   ├── PDFCanvas.tsx                 # Canvas rendering
│   │   │   ├── PDFScrollContainer.tsx        # Virtual scroll wrapper
│   │   │   ├── PDFThumbnail.tsx              # Thumbnail preview
│   │   │   └── PDFTextLayer.tsx              # Text selection layer
│   │   ├── upload/
│   │   │   ├── FileUploader.tsx              # Upload component
│   │   │   ├── DropZone.tsx                  # Drag-drop area
│   │   │   ├── UploadProgress.tsx            # Progress indicator
│   │   │   └── FileValidator.tsx             # Validation logic
│   │   ├── controls/
│   │   │   ├── ZoomControl.tsx               # Zoom in/out/fit
│   │   │   ├── NavigationControls.tsx        # Prev/Next buttons
│   │   │   ├── PageJumper.tsx                # Go to page input
│   │   │   ├── ViewModeToggle.tsx            # Single/Continuous
│   │   │   └── ToolBar.tsx                   # Floating toolbar
│   │   ├── common/
│   │   │   ├── Button.tsx                    # VSCode-style button
│   │   │   ├── IconButton.tsx                # Icon button
│   │   │   ├── Input.tsx                     # Text input
│   │   │   ├── Dropdown.tsx                  # Select dropdown
│   │   │   ├── Tooltip.tsx                   # Hover tooltips
│   │   │   ├── ContextMenu.tsx               # Right-click menu
│   │   │   ├── Modal.tsx                     # Dialog/Modal
│   │   │   ├── Spinner.tsx                   # Loading spinner
│   │   │   └── SkeletonLoader.tsx            # Skeleton screens
│   │   └── feedback/
│   │       ├── Toast.tsx                     # Notifications
│   │       ├── ErrorBoundary.tsx             # Error handling
│   │       └── EmptyState.tsx                # No content state
│   ├── hooks/
│   │   ├── usePDF.ts                         # PDF operations
│   │   ├── usePDFNavigation.ts               # Page navigation
│   │   ├── useZoom.ts                        # Zoom controls
│   │   ├── useKeyboardShortcuts.ts           # Keyboard handler
│   │   ├── useResizable.ts                   # Panel resizing
│   │   ├── useLocalStorage.ts                # Persistent state
│   │   ├── useFileManager.ts                 # File operations
│   │   ├── useVirtualScroll.ts               # Virtual scrolling
│   │   └── useTheme.ts                       # Theme switching
│   ├── store/
│   │   ├── index.ts                          # Store exports
│   │   ├── appStore.ts                       # Global app state
│   │   ├── fileStore.ts                      # File management
│   │   ├── readerStore.ts                    # Reader settings
│   │   └── uiStore.ts                        # UI preferences
│   ├── types/
│   │   ├── pdf.types.ts                      # PDF interfaces
│   │   ├── app.types.ts                      # App interfaces
│   │   ├── ui.types.ts                       # UI types
│   │   └── index.ts                          # Type exports
│   ├── utils/
│   │   ├── pdfHelpers.ts                     # PDF utilities
│   │   ├── fileHelpers.ts                    # File operations
│   │   ├── keyboardHelpers.ts                # Keyboard mapping
│   │   ├── storageHelpers.ts                 # LocalStorage
│   │   ├── formatters.ts                     # Data formatters
│   │   └── constants.ts                      # App constants
│   ├── styles/
│   │   ├── globals.css                       # Global styles
│   │   ├── vscode-theme.css                  # VSCode colors
│   │   ├── animations.css                    # Keyframe animations
│   │   └── typography.css                    # Font styles
│   ├── config/
│   │   ├── pdfConfig.ts                      # PDF.js config
│   │   ├── shortcuts.ts                      # Keyboard shortcuts
│   │   └── constants.ts                      # App constants
│   └── App.tsx                               # Root component
├── .eslintrc.json                            # ESLint config
├── .prettierrc                               # Prettier config
├── tailwind.config.js                        # Tailwind config
├── tsconfig.json                             # TypeScript config
├── vite.config.ts                            # Vite config
├── package.json                              # Dependencies
└── README.md                                 # Documentation
```

---

## 🚀 Phase 1: Project Setup

### 1.1 Initialize Vite + React + TypeScript Project

```bash
# Create project with Vite
npm create vite@latest vsbook -- --template react-ts

cd vsbook

# Install dependencies
npm install

# Verify setup
npm run dev
```

### 1.2 Install Core Dependencies

```bash
# PDF Rendering
npm install react-pdf pdfjs-dist

# UI & Styling
npm install tailwindcss postcss autoprefixer
npm install framer-motion lucide-react clsx tailwind-merge

# State Management
npm install zustand

# Utilities
npm install date-fns react-hotkeys-hook file-saver

# Dev Dependencies
npm install -D @types/node @tailwindcss/typography
npm install -D eslint prettier eslint-config-prettier
npm install -D @typescript-eslint/eslint-plugin @typescript-eslint/parser
```

### 1.3 Configure Tailwind CSS with VSCode Theme

**`tailwind.config.js`**

```javascript
/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        vscode: {
          // Backgrounds
          'bg-deepest': '#1a1a1a',
          'bg-primary': '#1e1e1e',
          'bg-secondary': '#252526',
          'bg-tertiary': '#2d2d30',
          'bg-elevated': '#37373d',
          'bg-hover': '#2a2d2e',
          'bg-active': '#37373d',
          'bg-focus': '#042348',
          
          // Accents
          'accent': '#007acc',
          'accent-hover': '#0e639c',
          'accent-pressed': '#005a9e',
          
          // Text
          'text-bright': '#ffffff',
          'text-primary': '#cccccc',
          'text-secondary': '#858585',
          'text-disabled': '#656565',
          
          // Borders
          'border': '#3e3e42',
          'border-subtle': '#454545',
          'border-active': '#007acc',
          
          // Semantic
          'success': '#89d185',
          'warning': '#cca700',
          'error': '#f48771',
          'info': '#75beff',
        },
      },
      fontFamily: {
        ui: ['Segoe UI', 'SF Pro Text', 'system-ui', 'sans-serif'],
        mono: ['Consolas', 'Monaco', 'Courier New', 'monospace'],
        reading: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
      },
      fontSize: {
        'xs': '11px',
        'sm': '12px',
        'base': '13px',
        'md': '14px',
        'lg': '16px',
        'xl': '20px',
        '2xl': '24px',
      },
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '8': '32px',
        '10': '40px',
        '12': '48px',
        '16': '64px',
      },
      boxShadow: {
        'vscode-sm': '0 2px 4px rgba(0, 0, 0, 0.2)',
        'vscode-md': '0 4px 8px rgba(0, 0, 0, 0.3)',
        'vscode-lg': '0 8px 16px rgba(0, 0, 0, 0.4)',
        'vscode-xl': '0 16px 32px rgba(0, 0, 0, 0.5)',
      },
      transitionTimingFunction: {
        'vscode': 'cubic-bezier(0.4, 0.0, 0.6, 1)',
      },
      transitionDuration: {
        'instant': '100ms',
        'fast': '150ms',
        'normal': '250ms',
        'slow': '350ms',
      },
    },
  },
  plugins: [
    require('@tailwindcss/typography'),
  ],
}
```

### 1.4 Setup TypeScript Configuration

**`tsconfig.json`**

```json
{
  "compilerOptions": {
    "target": "ES2020",
    "useDefineForClassFields": true,
    "lib": ["ES2020", "DOM", "DOM.Iterable"],
    "module": "ESNext",
    "skipLibCheck": true,

    /* Bundler mode */
    "moduleResolution": "bundler",
    "allowImportingTsExtensions": true,
    "resolveJsonModule": true,
    "isolatedModules": true,
    "noEmit": true,
    "jsx": "react-jsx",

    /* Linting */
    "strict": true,
    "noUnusedLocals": true,
    "noUnusedParameters": true,
    "noFallthroughCasesInSwitch": true,

    /* Path Aliases */
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"],
      "@components/*": ["./src/components/*"],
      "@hooks/*": ["./src/hooks/*"],
      "@store/*": ["./src/store/*"],
      "@types/*": ["./src/types/*"],
      "@utils/*": ["./src/utils/*"],
      "@styles/*": ["./src/styles/*"],
      "@config/*": ["./src/config/*"]
    }
  },
  "include": ["src"],
  "references": [{ "path": "./tsconfig.node.json" }]
}
```

### 1.5 Vite Configuration

**`vite.config.ts`**

```typescript
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@components': path.resolve(__dirname, './src/components'),
      '@hooks': path.resolve(__dirname, './src/hooks'),
      '@store': path.resolve(__dirname, './src/store'),
      '@types': path.resolve(__dirname, './src/types'),
      '@utils': path.resolve(__dirname, './src/utils'),
      '@styles': path.resolve(__dirname, './src/styles'),
      '@config': path.resolve(__dirname, './src/config'),
    },
  },
  optimizeDeps: {
    include: ['pdfjs-dist'],
  },
  build: {
    target: 'esnext',
    minify: 'esbuild',
    cssCodeSplit: true,
    rollupOptions: {
      output: {
        manualChunks: {
          'pdf-vendor': ['react-pdf', 'pdfjs-dist'],
          'ui-vendor': ['framer-motion', 'lucide-react'],
        },
      },
    },
  },
  server: {
    port: 3000,
    open: true,
  },
});
```

### 1.6 ESLint Configuration

**`.eslintrc.json`**

```json
{
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "plugin:react-hooks/recommended",
    "prettier"
  ],
  "parser": "@typescript-eslint/parser",
  "parserOptions": {
    "ecmaVersion": "latest",
    "sourceType": "module"
  },
  "plugins": ["react-refresh", "@typescript-eslint"],
  "rules": {
    "react-refresh/only-export-components": "warn",
    "@typescript-eslint/no-explicit-any": "error",
    "@typescript-eslint/no-unused-vars": ["error", { "argsIgnorePattern": "^_" }],
    "no-console": ["warn", { "allow": ["warn", "error"] }],
    "complexity": ["error", 10]
  }
}
```

---

## 🎯 Phase 2: Core Layout Components

### 2.1 Top Bar Component - Pixel-Perfect VSCode Style

**`src/components/layout/TopBar/index.tsx`**

```typescript
'use client';

import { Menu, FileText, Settings, HelpCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useFileStore } from '@/store/fileStore';
import { MenuBar } from './MenuBar';
import { WindowControls } from './WindowControls';

export function TopBar() {
  const { activeFile } = useFileStore();

  return (
    <motion.div
      initial={{ y: -35 }}
      animate={{ y: 0 }}
      className="fixed top-0 left-0 right-0 h-[35px] bg-vscode-bg-secondary border-b border-vscode-border z-50"
    >
      <div className="flex items-center h-full px-2">
        {/* Left Section - Menu Bar */}
        <MenuBar />

        {/* Center Section - Active File Name */}
        <div className="flex-1 flex items-center justify-center">
          {activeFile && (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex items-center gap-2 text-vscode-text-primary text-sm"
            >
              <FileText className="w-4 h-4 text-vscode-accent" />
              <span className="font-medium truncate max-w-md">
                {activeFile.name}
              </span>
            </motion.div>
          )}
        </div>

        {/* Right Section - Window Controls */}
        <WindowControls />
      </div>
    </motion.div>
  );
}
```

**`src/components/layout/TopBar/MenuBar.tsx`**

```typescript
'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  File, FolderOpen, Save, Settings,
  Eye, ZoomIn, ZoomOut, Maximize2,
  HelpCircle, Info, Keyboard
} from 'lucide-react';
import { useFileStore } from '@/store/fileStore';
import { useReaderStore } from '@/store/readerStore';

interface MenuItem {
  label: string;
  items: {
    label: string;
    icon: React.ReactNode;
    shortcut?: string;
    action: () => void;
    divider?: boolean;
  }[];
}

export function MenuBar() {
  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const { openFileDialog } = useFileStore();
  const { toggleSidebar, setZoom } = useReaderStore();

  const menus: MenuItem[] = [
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
          action: () => {},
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
          action: () => setZoom('in'),
        },
        {
          label: 'Zoom Out',
          icon: <ZoomOut className="w-4 h-4" />,
          shortcut: '⌘-',
          action: () => setZoom('out'),
        },
        {
          label: 'Reset Zoom',
          icon: <Maximize2 className="w-4 h-4" />,
          shortcut: '⌘0',
          action: () => setZoom('reset'),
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
    <div className="flex items-center gap-1">
      {menus.map((menu) => (
        <div key={menu.label} className="relative">
          <button
            onClick={() => setOpenMenu(openMenu === menu.label ? null : menu.label)}
            className="px-3 py-1 text-sm text-vscode-text-primary hover:bg-vscode-bg-hover rounded transition-colors duration-fast"
          >
            {menu.label}
          </button>

          <AnimatePresence>
            {openMenu === menu.label && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -5 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full left-0 mt-1 min-w-[220px] bg-vscode-bg-tertiary border border-vscode-border rounded shadow-vscode-lg overflow-hidden"
                onMouseLeave={() => setOpenMenu(null)}
              >
                {menu.items.map((item, index) => (
                  <div key={index}>
                    <button
                      onClick={() => {
                        item.action();
                        setOpenMenu(null);
                      }}
                      className="w-full flex items-center gap-3 px-3 py-2 text-sm text-vscode-text-primary hover:bg-vscode-accent hover:text-white transition-colors duration-fast text-left"
                    >
                      {item.icon}
                      <span className="flex-1">{item.label}</span>
                      {item.shortcut && (
                        <span className="text-xs text-vscode-text-secondary">
                          {item.shortcut}
                        </span>
                      )}
                    </button>
                    {item.divider && (
                      <div className="h-px bg-vscode-border my-1" />
                    )}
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
```

### 2.2 Sidebar Component - Elegant File Explorer

**`src/components/layout/Sidebar/index.tsx`**

```typescript
'use client';

import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, FolderOpen, Upload, X } from 'lucide-react';
import { useFileStore } from '@/store/fileStore';
import { useUiStore } from '@/store/uiStore';
import { FileItem } from './FileItem';
import { ResizeHandle } from './ResizeHandle';
import { FileUploader } from '@/components/upload/FileUploader';

export function Sidebar() {
  const { files, activeFileId, removeFile } = useFileStore();
  const { sidebarOpen, sidebarWidth, setSidebarWidth } = useUiStore();
  const [showUploader, setShowUploader] = useState(false);
  const sidebarRef = useRef<HTMLDivElement>(null);

  return (
    <AnimatePresence>
      {sidebarOpen && (
        <motion.aside
          ref={sidebarRef}
          initial={{ x: -260 }}
          animate={{ x: 0 }}
          exit={{ x: -260 }}
          transition={{ duration: 0.25, ease: [0.4, 0.0, 0.6, 1] }}
          style={{ width: sidebarWidth }}
          className="fixed left-0 top-[35px] bottom-[22px] bg-vscode-bg-secondary border-r border-vscode-border z-40 flex"
        >
          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header */}
            <div className="h-[35px] flex items-center justify-between px-4 border-b border-vscode-border">
              <div className="flex items-center gap-2">
                <FolderOpen className="w-4 h-4 text-vscode-text-secondary" />
                <span className="text-sm font-medium text-vscode-text-primary uppercase tracking-wide">
                  Explorer
                </span>
              </div>
              <button
                onClick={() => setShowUploader(true)}
                className="p-1 hover:bg-vscode-bg-hover rounded transition-colors duration-fast"
                title="Upload PDF"
              >
                <Upload className="w-4 h-4 text-vscode-text-primary" />
              </button>
            </div>

            {/* File List */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar">
              {files.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-full px-6 text-center">
                  <FileText className="w-12 h-12 text-vscode-text-disabled mb-4" />
                  <p className="text-sm text-vscode-text-secondary mb-4">
                    No files open
                  </p>
                  <button
                    onClick={() => setShowUploader(true)}
                    className="px-4 py-2 bg-vscode-accent hover:bg-vscode-accent-hover text-white text-sm rounded transition-colors duration-fast"
                  >
                    Upload PDF
                  </button>
                </div>
              ) : (
                <div className="py-2">
                  {files.map((file) => (
                    <FileItem
                      key={file.id}
                      file={file}
                      isActive={file.id === activeFileId}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Resize Handle */}
          <ResizeHandle
            sidebarRef={sidebarRef}
            width={sidebarWidth}
            onWidthChange={setSidebarWidth}
          />

          {/* Upload Modal */}
          <AnimatePresence>
            {showUploader && (
              <FileUploader onClose={() => setShowUploader(false)} />
            )}
          </AnimatePresence>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
```

**`src/components/layout/Sidebar/FileItem.tsx`**

```typescript
'use client';

import { motion } from 'framer-motion';
import { FileText, X, MoreVertical } from 'lucide-react';
import { useState } from 'react';
import { useFileStore } from '@/store/fileStore';
import { PDFDocument } from '@/types/pdf.types';
import { formatFileSize } from '@/utils/formatters';

interface FileItemProps {
  file: PDFDocument;
  isActive: boolean;
}

export function FileItem({ file, isActive }: FileItemProps) {
  const { setActiveFile, removeFile } = useFileStore();
  const [showActions, setShowActions] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
      onClick={() => setActiveFile(file.id)}
      className={`
        group relative flex items-center gap-3 px-4 py-2 cursor-pointer
        transition-colors duration-fast
        ${isActive 
          ? 'bg-vscode-bg-active border-l-2 border-vscode-accent' 
          : 'hover:bg-vscode-bg-hover border-l-2 border-transparent'
        }
      `}
    >
      {/* File Icon with Animation */}
      <motion.div
        animate={{ rotate: isActive ? [0, -10, 10, 0] : 0 }}
        transition={{ duration: 0.5 }}
      >
        <FileText className={`
          w-4 h-4 flex-shrink-0
          ${isActive ? 'text-vscode-accent' : 'text-vscode-text-secondary'}
        `} />
      </motion.div>

      {/* File Info */}
      <div className="flex-1 min-w-0">
        <div className={`
          text-sm truncate
          ${isActive ? 'text-vscode-text-bright font-medium' : 'text-vscode-text-primary'}
        `}>
          {file.name}
        </div>
        <div className="flex items-center gap-2 text-xs text-vscode-text-secondary mt-0.5">
          <span>{file.pageCount} pages</span>
          <span>•</span>
          <span>{formatFileSize(file.size)}</span>
        </div>
      </div>

      {/* Action Buttons */}
      <AnimatePresence>
        {showActions && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{ duration: 0.15 }}
            className="flex items-center gap-1"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeFile(file.id);
              }}
              className="p-1 hover:bg-vscode-bg-hover rounded transition-colors duration-fast"
              title="Close"
            >
              <X className="w-3.5 h-3.5 text-vscode-text-secondary hover:text-vscode-text-primary" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Active Indicator */}
      {isActive && (
        <motion.div
          layoutId="activeIndicator"
          className="absolute left-0 top-0 bottom-0 w-[2px] bg-vscode-accent"
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
        />
      )}
    </motion.div>
  );
}
```

**`src/components/layout/Sidebar/ResizeHandle.tsx`**

```typescript
'use client';

import { useState, useCallback } from 'react';
import { motion } from 'framer-motion';

interface ResizeHandleProps {
  sidebarRef: React.RefObject<HTMLDivElement>;
  width: number;
  onWidthChange: (width: number) => void;
}

export function ResizeHandle({ sidebarRef, width, onWidthChange }: ResizeHandleProps) {
  const [isDragging, setIsDragging] = useState(false);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);

    const handleMouseMove = (moveEvent: MouseEvent) => {
      const newWidth = Math.max(150, Math.min(500, moveEvent.clientX));
      onWidthChange(newWidth);
    };

    const handleMouseUp = () => {
      setIsDragging(false);
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
    };

    document.addEventListener('mousemove', handleMouseMove);
    document.addEventListener('mouseup', handleMouseUp);
  }, [onWidthChange]);

  return (
    <motion.div
      onMouseDown={handleMouseDown}
      whileHover={{ backgroundColor: 'rgba(0, 122, 204, 0.3)' }}
      animate={{
        backgroundColor: isDragging ? 'rgba(0, 122, 204, 0.5)' : 'transparent',
      }}
      className="w-[4px] cursor-col-resize hover:bg-vscode-accent/30 transition-colors duration-fast relative"
    >
      {/* Visual Indicator on Hover */}
      {isDragging && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute left-0 top-0 bottom-0 w-[4px] bg-vscode-accent shadow-lg shadow-vscode-accent/50"
        />
      )}
    </motion.div>
  );
}
```

### 2.3 Editor Panel - Beautiful Reading Experience

**`src/components/layout/EditorPanel/index.tsx`**

```typescript
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useFileStore } from '@/store/fileStore';
import { useUiStore } from '@/store/uiStore';
import { TabBar } from './TabBar';
import { PDFViewer } from '@/components/pdf/PDFViewer';
import { EmptyState } from '@/components/feedback/EmptyState';

export function EditorPanel() {
  const { activeFile, files } = useFileStore();
  const { sidebarOpen, sidebarWidth } = useUiStore();

  const leftOffset = sidebarOpen ? sidebarWidth : 0;

  return (
    <motion.main
      animate={{
        marginLeft: leftOffset,
      }}
      transition={{ duration: 0.25, ease: [0.4, 0.0, 0.6, 1] }}
      className="fixed top-[35px] right-0 bottom-[22px] bg-vscode-bg-primary overflow-hidden"
      style={{ left: 0 }}
    >
      {/* Tab Bar */}
      {files.length > 0 && <TabBar />}

      {/* Content Area */}
      <div className="h-full overflow-hidden">
        <AnimatePresence mode="wait">
          {activeFile ? (
            <motion.div
              key={activeFile.id}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              <PDFViewer document={activeFile} />
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="h-full"
            >
              <EmptyState />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.main>
  );
}
```

**`src/components/layout/EditorPanel/TabBar.tsx`**

```typescript
'use client';

import { motion, Reorder } from 'framer-motion';
import { X, FileText } from 'lucide-react';
import { useFileStore } from '@/store/fileStore';

export function TabBar() {
  const { files, activeFileId, setActiveFile, removeFile } = useFileStore();

  return (
    <div className="h-[35px] bg-vscode-bg-secondary border-b border-vscode-border flex items-center overflow-x-auto custom-scrollbar-thin">
      <Reorder.Group
        axis="x"
        values={files}
        onReorder={() => {}}
        className="flex items-center h-full"
      >
        {files.map((file) => {
          const isActive = file.id === activeFileId;
          
          return (
            <Reorder.Item
              key={file.id}
              value={file}
              className="relative"
            >
              <motion.div
                onClick={() => setActiveFile(file.id)}
                className={`
                  group flex items-center gap-2 px-4 h-[35px] border-r border-vscode-border
                  cursor-pointer transition-colors duration-fast
                  ${isActive 
                    ? 'bg-vscode-bg-primary text-vscode-text-bright' 
                    : 'bg-vscode-bg-secondary text-vscode-text-primary hover:bg-vscode-bg-hover'
                  }
                `}
                whileHover={{ y: -1 }}
              >
                <FileText className={`
                  w-4 h-4 flex-shrink-0
                  ${isActive ? 'text-vscode-accent' : 'text-vscode-text-secondary'}
                `} />
                <span className="text-sm whitespace-nowrap max-w-[150px] truncate">
                  {file.name}
                </span>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    removeFile(file.id);
                  }}
                  className="p-0.5 opacity-0 group-hover:opacity-100 hover:bg-vscode-bg-elevated rounded transition-all duration-fast"
                >
                  <X className="w-3.5 h-3.5" />
                </button>

                {/* Active Tab Underline */}
                {isActive && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute bottom-0 left-0 right-0 h-[2px] bg-vscode-accent"
                    transition={{ type: "spring", stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.div>
            </Reorder.Item>
          );
        })}
      </Reorder.Group>
    </div>
  );
}
```

### 2.4 Status Bar - Information Rich Footer

**`src/components/layout/StatusBar/index.tsx`**

```typescript
'use client';

import { motion } from 'framer-motion';
import { FileText, ZoomIn, Eye, Clock } from 'lucide-react';
import { useFileStore } from '@/store/fileStore';
import { useReaderStore } from '@/store/readerStore';
import { formatFileSize, formatDuration } from '@/utils/formatters';

export function StatusBar() {
  const { activeFile } = useFileStore();
  const { currentPage, zoom, viewMode, readingTime } = useReaderStore();

  if (!activeFile) {
    return (
      <div className="fixed bottom-0 left-0 right-0 h-[22px] bg-vscode-accent flex items-center px-3">
        <span className="text-xs text-white font-medium">
          VSBook - Ready
        </span>
      </div>
    );
  }

  const progressPercent = ((currentPage / activeFile.pageCount) * 100).toFixed(0);

  return (
    <motion.div
      initial={{ y: 22 }}
      animate={{ y: 0 }}
      className="fixed bottom-0 left-0 right-0 h-[22px] bg-vscode-accent flex items-center justify-between px-3 text-white z-50"
    >
      {/* Left Section */}
      <div className="flex items-center gap-4">
        <StatusItem icon={<FileText className="w-3.5 h-3.5" />} label={activeFile.name} />
        <StatusItem label={formatFileSize(activeFile.size)} />
        {readingTime > 0 && (
          <StatusItem 
            icon={<Clock className="w-3.5 h-3.5" />} 
            label={formatDuration(readingTime)} 
          />
        )}
      </div>

      {/* Center Section - Progress */}
      <div className="flex items-center gap-3">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: 100 }}
          className="hidden md:flex items-center gap-2"
        >
          <div className="w-[100px] h-1 bg-white/20 rounded-full overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progressPercent}%` }}
              transition={{ duration: 0.3 }}
              className="h-full bg-white rounded-full"
            />
          </div>
          <span className="text-xs font-medium">{progressPercent}%</span>
        </motion.div>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        <StatusItem label={`Page ${currentPage} of ${activeFile.pageCount}`} />
        <StatusItem icon={<ZoomIn className="w-3.5 h-3.5" />} label={`${zoom}%`} />
        <StatusItem icon={<Eye className="w-3.5 h-3.5" />} label={viewMode} />
      </div>
    </motion.div>
  );
}

function StatusItem({ icon, label }: { icon?: React.ReactNode; label: string }) {
  return (
    <div className="flex items-center gap-1.5 text-xs font-medium">
      {icon}
      <span>{label}</span>
    </div>
  );
}
```

---

## 📖 Phase 3: PDF Viewer - Stunning Reading Experience

### 3.1 Main PDF Viewer Component

**`src/components/pdf/PDFViewer.tsx`**

```typescript
'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { Document, Page, pdfjs } from 'react-pdf';
import { motion, AnimatePresence } from 'framer-motion';
import { useReaderStore } from '@/store/readerStore';
import { useVirtualScroll } from '@/hooks/useVirtualScroll';
import { PDFDocument } from '@/types/pdf.types';
import { Spinner } from '@/components/common/Spinner';
import { ZoomControl } from '@/components/controls/ZoomControl';
import { NavigationControls } from '@/components/controls/NavigationControls';
import 'react-pdf/dist/esm/Page/AnnotationLayer.css';
import 'react-pdf/dist/esm/Page/TextLayer.css';

// Configure PDF.js worker
pdfjs.GlobalWorkerOptions.workerSrc = `//unpkg.com/pdfjs-dist@${pdfjs.version}/build/pdf.worker.min.js`;

interface PDFViewerProps {
  document: PDFDocument;
}

export function PDFViewer({ document }: PDFViewerProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [numPages, setNumPages] = useState<number>(0);
  const [pageWidth, setPageWidth] = useState<number>(0);
  const { currentPage, zoom, viewMode, setCurrentPage, setTotalPages } = useReaderStore();

  // Calculate page width based on container and zoom
  useEffect(() => {
    const updateWidth = () => {
      if (containerRef.current) {
        const containerWidth = containerRef.current.clientWidth;
        const padding = 80; // 40px each side
        const width = Math.min(containerWidth - padding, 900); // Max 900px for readability
        setPageWidth((width * zoom) / 100);
      }
    };

    updateWidth();
    window.addEventListener('resize', updateWidth);
    return () => window.removeEventListener('resize', updateWidth);
  }, [zoom]);

  const onDocumentLoadSuccess = ({ numPages }: { numPages: number }) => {
    setNumPages(numPages);
    setTotalPages(numPages);
  };

  // Virtual scrolling for continuous mode
  const { visiblePages } = useVirtualScroll({
    totalPages: numPages,
    viewportHeight: containerRef.current?.clientHeight || 0,
    pageHeight: pageWidth * 1.414, // A4 aspect ratio
    enabled: viewMode === 'continuous',
  });

  return (
    <div className="relative h-full bg-vscode-bg-primary">
      {/* Floating Controls */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute top-6 right-6 z-20 flex flex-col gap-3"
      >
        <ZoomControl />
        <NavigationControls />
      </motion.div>

      {/* PDF Container with Beautiful Scrollbar */}
      <div
        ref={containerRef}
        className="h-full overflow-auto custom-scrollbar-elegant"
      >
        <div className="flex flex-col items-center py-10">
          <Document
            file={document.file}
            onLoadSuccess={onDocumentLoadSuccess}
            loading={
              <div className="flex flex-col items-center justify-center py-20">
                <Spinner size="lg" />
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="mt-4 text-vscode-text-secondary text-sm"
                >
                  Loading {document.name}...
                </motion.p>
              </div>
            }
            error={
              <div className="flex flex-col items-center justify-center py-20 text-vscode-error">
                <p className="text-lg font-semibold mb-2">Failed to load PDF</p>
                <p className="text-sm text-vscode-text-secondary">
                  This file may be corrupted or in an unsupported format
                </p>
              </div>
            }
            className="flex flex-col items-center gap-6"
          >
            {viewMode === 'single' ? (
              <motion.div
                key={currentPage}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
              >
                <PageWithShadow pageNumber={currentPage} width={pageWidth} />
              </motion.div>
            ) : (
              <>
                {visiblePages.map((pageNum) => (
                  <motion.div
                    key={pageNum}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    <PageWithShadow pageNumber={pageNum} width={pageWidth} />
                  </motion.div>
                ))}
              </>
            )}
          </Document>
        </div>
      </div>
    </div>
  );
}

function PageWithShadow({ pageNumber, width }: { pageNumber: number; width: number }) {
  return (
    <motion.div
      whileHover={{ scale: 1.01, boxShadow: '0 20px 40px rgba(0, 0, 0, 0.6)' }}
      transition={{ duration: 0.2 }}
      className="rounded-lg overflow-hidden shadow-vscode-xl bg-white"
    >
      <Page
        pageNumber={pageNumber}
        width={width}
        renderTextLayer={true}
        renderAnnotationLayer={true}
        className="pdf-page"
      />
    </motion.div>
  );
}
```

### 3.2 Upload Component - Delightful Drag & Drop

**`src/components/upload/FileUploader.tsx`**

```typescript
'use client';

import { useCallback, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Upload, File, CheckCircle, XCircle, Loader } from 'lucide-react';
import { useFileStore } from '@/store/fileStore';
import { validatePDFFile } from '@/utils/fileHelpers';

interface FileUploaderProps {
  onClose: () => void;
}

export function FileUploader({ onClose }: FileUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { addFile } = useFileStore();

  const handleFile = useCallback(async (file: File) => {
    setError(null);
    setIsUploading(true);

    try {
      // Validate file
      const validation = await validatePDFFile(file);
      if (!validation.valid) {
        throw new Error(validation.error);
      }

      // Add to store
      await addFile(file);
      
      // Success animation then close
      setTimeout(onClose, 1000);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load PDF');
    } finally {
      setIsUploading(false);
    }
  }, [addFile, onClose]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    
    const file = e.dataTransfer.files[0];
    if (file && file.type === 'application/pdf') {
      handleFile(file);
    } else {
      setError('Please upload a PDF file');
    }
  }, [handleFile]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFile(file);
    }
  }, [handleFile]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        transition={{ type: 'spring', damping: 25 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-vscode-bg-tertiary rounded-lg border border-vscode-border shadow-vscode-xl max-w-lg w-full p-8"
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-semibold text-vscode-text-bright">Upload PDF</h2>
          <button
            onClick={onClose}
            className="p-1 hover:bg-vscode-bg-hover rounded transition-colors"
          >
            <XCircle className="w-5 h-5 text-vscode-text-secondary" />
          </button>
        </div>

        {/* Drop Zone */}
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
          }}
          className="border-2 border-dashed rounded-lg p-12 text-center transition-colors duration-normal"
        >
          <AnimatePresence mode="wait">
            {isUploading ? (
              <motion.div
                key="uploading"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <Loader className="w-12 h-12 text-vscode-accent animate-spin mb-4" />
                <p className="text-sm text-vscode-text-primary">Processing PDF...</p>
              </motion.div>
            ) : error ? (
              <motion.div
                key="error"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="flex flex-col items-center"
              >
                <XCircle className="w-12 h-12 text-vscode-error mb-4" />
                <p className="text-sm text-vscode-error mb-2">{error}</p>
                <button
                  onClick={() => setError(null)}
                  className="text-xs text-vscode-accent hover:underline"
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
                    scale: isDragging ? 1.1 : 1,
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <Upload className="w-12 h-12 text-vscode-accent mb-4" />
                </motion.div>
                <p className="text-base text-vscode-text-primary font-medium mb-2">
                  Drag & drop your PDF here
                </p>
                <p className="text-sm text-vscode-text-secondary mb-6">
                  or click to browse files
                </p>
                <label className="px-6 py-2 bg-vscode-accent hover:bg-vscode-accent-hover text-white text-sm font-medium rounded transition-colors cursor-pointer">
                  Choose File
                  <input
                    type="file"
                    accept="application/pdf"
                    onChange={handleFileInput}
                    className="hidden"
                  />
                </label>
                <p className="text-xs text-vscode-text-secondary mt-4">
                  Maximum file size: 50MB
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
```

---

## 🎮 Phase 4: Reader Controls - Intuitive Interactions

### 4.1 Zoom Control - Beautiful & Functional

**`src/components/controls/ZoomControl.tsx`**

```typescript
'use client';

import { motion } from 'framer-motion';
import { ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { useReaderStore } from '@/store/readerStore';
import { useHotkeys } from 'react-hotkeys-hook';

const ZOOM_LEVELS = [25, 50, 75, 100, 125, 150, 200, 300, 400];

export function ZoomControl() {
  const { zoom, setZoom } = useReaderStore();

  const handleZoomIn = () => {
    const currentIndex = ZOOM_LEVELS.indexOf(zoom);
    if (currentIndex < ZOOM_LEVELS.length - 1) {
      setZoom(ZOOM_LEVELS[currentIndex + 1]);
    }
  };

  const handleZoomOut = () => {
    const currentIndex = ZOOM_LEVELS.indexOf(zoom);
    if (currentIndex > 0) {
      setZoom(ZOOM_LEVELS[currentIndex - 1]);
    }
  };

  const handleFitToWidth = () => {
    setZoom(100); // Calculate actual fit-to-width
  };

  // Keyboard shortcuts
  useHotkeys('mod+plus', handleZoomIn);
  useHotkeys('mod+minus', handleZoomOut);
  useHotkeys('mod+0', () => setZoom(100));

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      className="bg-vscode-bg-tertiary border border-vscode-border rounded-lg shadow-vscode-lg overflow-hidden"
    >
      <div className="flex flex-col">
        <ControlButton
          icon={<ZoomIn className="w-4 h-4" />}
          label="Zoom In"
          onClick={handleZoomIn}
          disabled={zoom >= 400}
        />
        
        <div className="h-px bg-vscode-border" />
        
        <div className="px-3 py-2 text-center">
          <span className="text-xs font-medium text-vscode-text-primary">
            {zoom}%
          </span>
        </div>
        
        <div className="h-px bg-vscode-border" />
        
        <ControlButton
          icon={<ZoomOut className="w-4 h-4" />}
          label="Zoom Out"
          onClick={handleZoomOut}
          disabled={zoom <= 25}
        />
        
        <div className="h-px bg-vscode-border" />
        
        <ControlButton
          icon={<Maximize2 className="w-4 h-4" />}
          label="Fit to Width"
          onClick={handleFitToWidth}
        />
      </div>
    </motion.div>
  );
}

function ControlButton({ 
  icon, 
  label, 
  onClick, 
  disabled = false 
}: { 
  icon: React.ReactNode; 
  label: string; 
  onClick: () => void; 
  disabled?: boolean;
}) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={{ backgroundColor: disabled ? 'transparent' : '#2a2d2e' }}
      whileTap={{ scale: disabled ? 1 : 0.95 }}
      className={`
        px-3 py-2.5 flex items-center justify-center
        transition-colors duration-fast
        ${disabled 
          ? 'text-vscode-text-disabled cursor-not-allowed' 
          : 'text-vscode-text-primary cursor-pointer'
        }
      `}
      title={label}
    >
      {icon}
    </motion.button>
  );
}
```

### 4.2 Navigation Controls - Smooth Page Transitions

**`src/components/controls/NavigationControls.tsx`**

```typescript
'use client';

import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight } from 'lucide-react';
import { useReaderStore } from '@/store/readerStore';
import { useHotkeys } from 'react-hotkeys-hook';

export function NavigationControls() {
  const { currentPage, totalPages, setCurrentPage } = useReaderStore();

  const goToFirstPage = () => setCurrentPage(1);
  const goToLastPage = () => setCurrentPage(totalPages);
  const goToPreviousPage = () => setCurrentPage(Math.max(1, currentPage - 1));
  const goToNextPage = () => setCurrentPage(Math.min(totalPages, currentPage + 1));

  // Keyboard shortcuts
  useHotkeys('home', goToFirstPage);
  useHotkeys('end', goToLastPage);
  useHotkeys('left, up, pageup', goToPreviousPage);
  useHotkeys('right, down, pagedown, space', goToNextPage);

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ delay: 0.4 }}
      className="bg-vscode-bg-tertiary border border-vscode-border rounded-lg shadow-vscode-lg overflow-hidden"
    >
      <div className="flex flex-col">
        <NavButton
          icon={<ChevronsLeft className="w-4 h-4" />}
          onClick={goToFirstPage}
          disabled={currentPage === 1}
          label="First Page"
        />
        
        <div className="h-px bg-vscode-border" />
        
        <NavButton
          icon={<ChevronLeft className="w-4 h-4" />}
          onClick={goToPreviousPage}
          disabled={currentPage === 1}
          label="Previous"
        />
        
        <div className="h-px bg-vscode-border" />
        
        <NavButton
          icon={<ChevronRight className="w-4 h-4" />}
          onClick={goToNextPage}
          disabled={currentPage === totalPages}
          label="Next"
        />
        
        <div className="h-px bg-vscode-border" />
        
        <NavButton
          icon={<ChevronsRight className="w-4 h-4" />}
          onClick={goToLastPage}
          disabled={currentPage === totalPages}
          label="Last Page"
        />
      </div>
    </motion.div>
  );
}

function NavButton({ 
  icon, 
  onClick, 
  disabled, 
  label 
}: { 
  icon: React.ReactNode; 
  onClick: () => void; 
  disabled: boolean;
  label: string;
}) {
  return (
    <motion.button
      onClick={onClick}
      disabled={disabled}
      whileHover={!disabled ? { backgroundColor: '#2a2d2e', x: 2 } : {}}
      whileTap={!disabled ? { scale: 0.95 } : {}}
      className={`
        px-3 py-2.5 flex items-center justify-center
        transition-colors duration-fast
        ${disabled 
          ? 'text-vscode-text-disabled cursor-not-allowed' 
          : 'text-vscode-text-primary cursor-pointer'
        }
      `}
      title={label}
    >
      {icon}
    </motion.button>
  );
}
```

---

## 🎨 Phase 5: Beautiful UI Components

### 5.1 Custom Button - VSCode Perfect

**`src/components/common/Button.tsx`**

```typescript
'use client';

import { motion } from 'framer-motion';
import { Loader } from 'lucide-react';
import { ButtonHTMLAttributes, ReactNode } from 'react';
import clsx from 'clsx';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  loading?: boolean;
  icon?: ReactNode;
  children: ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'md',
  loading = false,
  icon,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const baseStyles = 'inline-flex items-center justify-center gap-2 font-medium rounded transition-all duration-fast focus:outline-none focus:ring-2 focus:ring-vscode-accent focus:ring-offset-2 focus:ring-offset-vscode-bg-primary disabled:opacity-50 disabled:cursor-not-allowed';

  const variantStyles = {
    primary: 'bg-vscode-accent hover:bg-vscode-accent-hover active:bg-vscode-accent-pressed text-white shadow-sm',
    secondary: 'bg-vscode-bg-tertiary hover:bg-vscode-bg-elevated border border-vscode-border text-vscode-text-primary',
    ghost: 'hover:bg-vscode-bg-hover text-vscode-text-primary',
    danger: 'bg-vscode-error/10 hover:bg-vscode-error/20 border border-vscode-error/50 text-vscode-error',
  };

  const sizeStyles = {
    sm: 'px-3 py-1.5 text-xs',
    md: 'px-4 py-2 text-sm',
    lg: 'px-6 py-3 text-base',
  };

  return (
    <motion.button
      whileHover={{ scale: disabled ? 1 : 1.02 }}
      whileTap={{ scale: disabled ? 1 : 0.98 }}
      className={clsx(baseStyles, variantStyles[variant], sizeStyles[size], className)}
      disabled={disabled || loading}
      {...props}
    >
      {loading ? (
        <Loader className="w-4 h-4 animate-spin" />
      ) : icon ? (
        icon
      ) : null}
      {children}
    </motion.button>
  );
}
```

### 5.2 Empty State - Elegant Placeholder

**`src/components/feedback/EmptyState.tsx`**

```typescript
'use client';

import { motion } from 'framer-motion';
import { BookOpen, Upload, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { FileUploader } from '@/components/upload/FileUploader';

export function EmptyState() {
  const [showUploader, setShowUploader] = useState(false);

  return (
    <div className="h-full flex items-center justify-center p-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="max-w-md text-center"
      >
        {/* Animated Book Icon */}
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
          className="inline-block mb-8"
        >
          <div className="relative">
            <BookOpen className="w-24 h-24 text-vscode-accent" />
            <motion.div
              animate={{
                opacity: [0.3, 0.7, 0.3],
                scale: [1, 1.2, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
              className="absolute -top-2 -right-2"
            >
              <Sparkles className="w-8 h-8 text-vscode-warning" />
            </motion.div>
          </div>
        </motion.div>

        {/* Welcome Text */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-2xl font-bold text-vscode-text-bright mb-3"
        >
          Welcome to VSBook
        </motion.h1>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="text-base text-vscode-text-secondary mb-8 leading-relaxed"
        >
          A developer-friendly PDF reader inspired by Visual Studio Code.
          <br />
          Upload your ebook and start reading with style.
        </motion.p>

        {/* Call to Action */}
        <motion.button
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          whileHover={{ scale: 1.05, boxShadow: '0 8px 16px rgba(0, 122, 204, 0.3)' }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowUploader(true)}
          className="inline-flex items-center gap-3 px-8 py-4 bg-vscode-accent hover:bg-vscode-accent-hover text-white text-base font-semibold rounded-lg transition-colors duration-normal shadow-lg"
        >
          <Upload className="w-5 h-5" />
          Upload Your First PDF
        </motion.button>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mt-12 grid grid-cols-3 gap-6 text-left"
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
              className="flex flex-col items-center gap-2"
            >
              <div className="w-10 h-10 flex items-center justify-center bg-vscode-bg-tertiary rounded-lg border border-vscode-border">
                <span className="text-lg">{feature.shortcut}</span>
              </div>
              <span className="text-xs text-vscode-text-secondary">
                {feature.label}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      {/* Upload Modal */}
      {showUploader && <FileUploader onClose={() => setShowUploader(false)} />}
    </div>
  );
}
```

### 5.3 Custom Scrollbar Styling

**`src/styles/globals.css`**

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

/* VSCode-Style Scrollbars */
.custom-scrollbar::-webkit-scrollbar {
  width: 14px;
  height: 14px;
}

.custom-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar::-webkit-scrollbar-thumb {
  background: rgba(121, 121, 121, 0.4);
  border: 3px solid transparent;
  background-clip: padding-box;
  border-radius: 7px;
}

.custom-scrollbar::-webkit-scrollbar-thumb:hover {
  background: rgba(121, 121, 121, 0.7);
  border: 3px solid transparent;
  background-clip: padding-box;
}

.custom-scrollbar::-webkit-scrollbar-thumb:active {
  background: rgba(121, 121, 121, 0.9);
  border: 2px solid transparent;
  background-clip: padding-box;
}

/* Elegant Scrollbar for PDF */
.custom-scrollbar-elegant::-webkit-scrollbar {
  width: 12px;
}

.custom-scrollbar-elegant::-webkit-scrollbar-track {
  background: #1e1e1e;
}

.custom-scrollbar-elegant::-webkit-scrollbar-thumb {
  background: linear-gradient(180deg, #007acc 0%, #005a9e 100%);
  border-radius: 6px;
  border: 2px solid #1e1e1e;
}

.custom-scrollbar-elegant::-webkit-scrollbar-thumb:hover {
  background: linear-gradient(180deg, #0e639c 0%, #004578 100%);
  box-shadow: 0 0 10px rgba(0, 122, 204, 0.5);
}

/* Thin Scrollbar for Tab Bar */
.custom-scrollbar-thin::-webkit-scrollbar {
  height: 3px;
}

.custom-scrollbar-thin::-webkit-scrollbar-track {
  background: transparent;
}

.custom-scrollbar-thin::-webkit-scrollbar-thumb {
  background: rgba(0, 122, 204, 0.5);
  border-radius: 2px;
}

.custom-scrollbar-thin::-webkit-scrollbar-thumb:hover {
  background: rgba(0, 122, 204, 0.8);
}

/* Smooth Scrolling */
html {
  scroll-behavior: smooth;
}

/* Selection Color */
::selection {
  background: rgba(0, 122, 204, 0.3);
  color: #ffffff;
}

/* Focus Visible */
:focus-visible {
  outline: 2px solid #007acc;
  outline-offset: 2px;
}

/* PDF Page Animations */
.pdf-page {
  transition: transform 0.3s cubic-bezier(0.4, 0.0, 0.6, 1);
}

.pdf-page:hover {
  transform: translateY(-2px);
}

/* Loading Animation */
@keyframes pulse-glow {
  0%, 100% {
    opacity: 1;
    box-shadow: 0 0 20px rgba(0, 122, 204, 0.3);
  }
  50% {
    opacity: 0.7;
    box-shadow: 0 0 40px rgba(0, 122, 204, 0.6);
  }
}

.loading-glow {
  animation: pulse-glow 2s ease-in-out infinite;
}

/* Text Layer Styling for PDF */
.react-pdf__Page__textContent {
  color: transparent;
  user-select: text;
}

.react-pdf__Page__textContent span {
  color: transparent;
}

/* Ensure PDF renders beautifully */
.react-pdf__Page {
  max-width: 100%;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.4);
}

.react-pdf__Page canvas {
  max-width: 100%;
  height: auto !important;
}
```

---

## 🎯 Phase 6: State Management with Zustand

### 6.1 File Store - PDF Document Management

**`src/store/fileStore.ts`**

```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { PDFDocument } from '@/types/pdf.types';
import { getDocument } from 'pdfjs-dist';

interface FileState {
  files: PDFDocument[];
  activeFileId: string | null;
  
  // Actions
  addFile: (file: File) => Promise<void>;
  removeFile: (id: string) => void;
  setActiveFile: (id: string) => void;
  clearAll: () => void;
  openFileDialog: () => void;
}

export const useFileStore = create<FileState>()(
  persist(
    (set, get) => ({
      files: [],
      activeFileId: null,

      addFile: async (file: File) => {
        try {
          // Load PDF to get metadata
          const arrayBuffer = await file.arrayBuffer();
          const pdf = await getDocument({ data: arrayBuffer }).promise;
          
          const pdfDoc: PDFDocument = {
            id: crypto.randomUUID(),
            name: file.name,
            file: file,
            size: file.size,
            pageCount: pdf.numPages,
            currentPage: 1,
            lastOpened: new Date(),
            thumbnail: '', // Generate thumbnail (future)
            metadata: {
              title: await pdf.getMetadata().then(m => m.info?.Title) || file.name,
              author: await pdf.getMetadata().then(m => m.info?.Author),
              creationDate: file.lastModified ? new Date(file.lastModified) : new Date(),
            },
          };

          set((state) => ({
            files: [...state.files, pdfDoc],
            activeFileId: pdfDoc.id,
          }));
        } catch (error) {
          console.error('Failed to load PDF:', error);
          throw new Error('Failed to load PDF file');
        }
      },

      removeFile: (id: string) => {
        set((state) => {
          const newFiles = state.files.filter((f) => f.id !== id);
          const newActiveId = state.activeFileId === id 
            ? (newFiles[0]?.id || null)
            : state.activeFileId;
          
          return {
            files: newFiles,
            activeFileId: newActiveId,
          };
        });
      },

      setActiveFile: (id: string) => {
        set({ activeFileId: id });
      },

      clearAll: () => {
        set({ files: [], activeFileId: null });
      },

      openFileDialog: () => {
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = 'application/pdf';
        input.onchange = async (e) => {
          const file = (e.target as HTMLInputElement).files?.[0];
          if (file) {
            await get().addFile(file);
          }
        };
        input.click();
      },
    }),
    {
      name: 'vsbook-files',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        files: state.files.map(f => ({
          ...f,
          file: undefined, // Don't persist File object
        })),
        activeFileId: state.activeFileId,
      }),
    }
  )
);
```

### 6.2 Reader Store - Reading Experience State

**`src/store/readerStore.ts`**

```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type ViewMode = 'single' | 'continuous' | 'dual';
type FitMode = 'width' | 'page' | 'custom';

interface ReaderState {
  currentPage: number;
  totalPages: number;
  zoom: number;
  viewMode: ViewMode;
  fitMode: FitMode;
  readingTime: number;
  
  // Actions
  setCurrentPage: (page: number) => void;
  setTotalPages: (total: number) => void;
  setZoom: (zoom: number | 'in' | 'out' | 'reset') => void;
  setViewMode: (mode: ViewMode) => void;
  setFitMode: (mode: FitMode) => void;
  incrementReadingTime: () => void;
  resetReader: () => void;
}

export const useReaderStore = create<ReaderState>()(
  persist(
    (set, get) => ({
      currentPage: 1,
      totalPages: 0,
      zoom: 100,
      viewMode: 'continuous',
      fitMode: 'width',
      readingTime: 0,

      setCurrentPage: (page) => {
        set({ currentPage: Math.max(1, Math.min(page, get().totalPages)) });
      },

      setTotalPages: (total) => {
        set({ totalPages: total });
      },

      setZoom: (zoomValue) => {
        const { zoom } = get();
        
        if (typeof zoomValue === 'number') {
          set({ zoom: Math.max(25, Math.min(400, zoomValue)) });
        } else if (zoomValue === 'in') {
          set({ zoom: Math.min(400, zoom + 25) });
        } else if (zoomValue === 'out') {
          set({ zoom: Math.max(25, zoom - 25) });
        } else if (zoomValue === 'reset') {
          set({ zoom: 100 });
        }
      },

      setViewMode: (mode) => {
        set({ viewMode: mode });
      },

      setFitMode: (mode) => {
        set({ fitMode: mode });
      },

      incrementReadingTime: () => {
        set((state) => ({ readingTime: state.readingTime + 1 }));
      },

      resetReader: () => {
        set({
          currentPage: 1,
          totalPages: 0,
          readingTime: 0,
        });
      },
    }),
    {
      name: 'vsbook-reader',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
```

### 6.3 UI Store - Interface Preferences

**`src/store/uiStore.ts`**

```typescript
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type Theme = 'dark' | 'light';

interface UiState {
  sidebarOpen: boolean;
  sidebarWidth: number;
  theme: Theme;
  showLineNumbers: boolean;
  showMinimap: boolean;
  
  // Actions
  toggleSidebar: () => void;
  setSidebarWidth: (width: number) => void;
  setTheme: (theme: Theme) => void;
  toggleLineNumbers: () => void;
  toggleMinimap: () => void;
}

export const useUiStore = create<UiState>()(
  persist(
    (set) => ({
      sidebarOpen: true,
      sidebarWidth: 250,
      theme: 'dark',
      showLineNumbers: false,
      showMinimap: false,

      toggleSidebar: () => {
        set((state) => ({ sidebarOpen: !state.sidebarOpen }));
      },

      setSidebarWidth: (width: number) => {
        const constrainedWidth = Math.max(150, Math.min(500, width));
        set({ sidebarWidth: constrainedWidth });
      },

      setTheme: (theme) => {
        set({ theme });
        document.documentElement.setAttribute('data-theme', theme);
      },

      toggleLineNumbers: () => {
        set((state) => ({ showLineNumbers: !state.showLineNumbers }));
      },

      toggleMinimap: () => {
        set((state) => ({ showMinimap: !state.showMinimap }));
      },
    }),
    {
      name: 'vsbook-ui',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
```

---

## 🎹 Phase 7: Keyboard Shortcuts - Power User Features

### 7.1 Keyboard Shortcut System

**`src/hooks/useKeyboardShortcuts.ts`**

```typescript
import { useEffect } from 'react';
import { useHotkeys } from 'react-hotkeys-hook';
import { useFileStore } from '@/store/fileStore';
import { useReaderStore } from '@/store/readerStore';
import { useUiStore } from '@/store/uiStore';

export function useKeyboardShortcuts() {
  const { openFileDialog, removeFile, activeFileId } = useFileStore();
  const { setCurrentPage, currentPage, totalPages, setZoom, setViewMode } = useReaderStore();
  const { toggleSidebar } = useUiStore();

  // File operations
  useHotkeys('mod+o', (e) => {
    e.preventDefault();
    openFileDialog();
  });

  useHotkeys('mod+w', (e) => {
    e.preventDefault();
    if (activeFileId) removeFile(activeFileId);
  });

  // View controls
  useHotkeys('mod+b', (e) => {
    e.preventDefault();
    toggleSidebar();
  });

  // Navigation
  useHotkeys('pagedown, space, arrowdown, arrowright', (e) => {
    e.preventDefault();
    setCurrentPage(Math.min(totalPages, currentPage + 1));
  });

  useHotkeys('pageup, shift+space, arrowup, arrowleft', (e) => {
    e.preventDefault();
    setCurrentPage(Math.max(1, currentPage - 1));
  });

  useHotkeys('home', (e) => {
    e.preventDefault();
    setCurrentPage(1);
  });

  useHotkeys('end', (e) => {
    e.preventDefault();
    setCurrentPage(totalPages);
  });

  // Zoom controls
  useHotkeys('mod+plus, mod+=', (e) => {
    e.preventDefault();
    setZoom('in');
  });

  useHotkeys('mod+minus, mod+_', (e) => {
    e.preventDefault();
    setZoom('out');
  });

  useHotkeys('mod+0', (e) => {
    e.preventDefault();
    setZoom('reset');
  });

  // View modes
  useHotkeys('mod+1', (e) => {
    e.preventDefault();
    setViewMode('single');
  });

  useHotkeys('mod+2', (e) => {
    e.preventDefault();
    setViewMode('continuous');
  });

  // Go to page
  useHotkeys('mod+g', (e) => {
    e.preventDefault();
    const page = prompt('Go to page:', currentPage.toString());
    if (page) {
      const pageNum = parseInt(page, 10);
      if (!isNaN(pageNum) && pageNum >= 1 && pageNum <= totalPages) {
        setCurrentPage(pageNum);
      }
    }
  });
}
```

**`src/config/shortcuts.ts`**

```typescript
export const KEYBOARD_SHORTCUTS = {
  file: {
    openFile: { keys: ['mod+o'], description: 'Open file' },
    closeFile: { keys: ['mod+w'], description: 'Close current file' },
    nextTab: { keys: ['mod+tab'], description: 'Next tab' },
    prevTab: { keys: ['mod+shift+tab'], description: 'Previous tab' },
  },
  view: {
    toggleSidebar: { keys: ['mod+b'], description: 'Toggle sidebar' },
    zoomIn: { keys: ['mod+plus', 'mod+='], description: 'Zoom in' },
    zoomOut: { keys: ['mod+minus'], description: 'Zoom out' },
    resetZoom: { keys: ['mod+0'], description: 'Reset zoom' },
    singlePage: { keys: ['mod+1'], description: 'Single page view' },
    continuous: { keys: ['mod+2'], description: 'Continuous view' },
  },
  navigation: {
    nextPage: { keys: ['pagedown', 'space', 'arrowdown', 'arrowright'], description: 'Next page' },
    prevPage: { keys: ['pageup', 'shift+space', 'arrowup', 'arrowleft'], description: 'Previous page' },
    firstPage: { keys: ['home'], description: 'First page' },
    lastPage: { keys: ['end'], description: 'Last page' },
    gotoPage: { keys: ['mod+g'], description: 'Go to page...' },
  },
  help: {
    showShortcuts: { keys: ['mod+k', 'mod+s'], description: 'Show keyboard shortcuts' },
  },
} as const;
```

---

## 🎨 Phase 8: Advanced UI Components

### 8.1 Floating Toolbar - Context-Aware Actions

**`src/components/controls/FloatingToolbar.tsx`**

```typescript
'use client';

import { motion, useMotionValue, useTransform } from 'framer-motion';
import { 
  ZoomIn, ZoomOut, Maximize2, ChevronUp, ChevronDown, 
  BookOpen, Grid, Settings, Moon, Sun 
} from 'lucide-react';
import { useReaderStore } from '@/store/readerStore';
import { useUiStore } from '@/store/uiStore';

export function FloatingToolbar() {
  const { zoom, viewMode, setZoom, setViewMode } = useReaderStore();
  const { theme, setTheme } = useUiStore();
  
  const y = useMotionValue(0);
  const opacity = useTransform(y, [-100, 0], [0, 1]);

  return (
    <motion.div
      style={{ y, opacity }}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ type: 'spring', stiffness: 260, damping: 20 }}
      className="fixed bottom-8 left-1/2 -translate-x-1/2 z-30"
    >
      <div className="bg-vscode-bg-tertiary/95 backdrop-blur-xl border border-vscode-border rounded-full shadow-vscode-xl px-2 py-2 flex items-center gap-1">
        <ToolbarButton
          icon={<ChevronUp className="w-4 h-4" />}
          tooltip="Previous Page"
          onClick={() => {}}
        />
        
        <div className="w-px h-6 bg-vscode-border mx-1" />
        
        <ToolbarButton
          icon={<ChevronDown className="w-4 h-4" />}
          tooltip="Next Page"
          onClick={() => {}}
        />
        
        <div className="w-px h-6 bg-vscode-border mx-1" />
        
        <ToolbarButton
          icon={<ZoomOut className="w-4 h-4" />}
          tooltip="Zoom Out"
          onClick={() => setZoom('out')}
        />
        
        <div className="px-3 py-1 text-xs font-medium text-vscode-text-primary min-w-[50px] text-center">
          {zoom}%
        </div>
        
        <ToolbarButton
          icon={<ZoomIn className="w-4 h-4" />}
          tooltip="Zoom In"
          onClick={() => setZoom('in')}
        />
        
        <div className="w-px h-6 bg-vscode-border mx-1" />
        
        <ToolbarButton
          icon={viewMode === 'single' ? <BookOpen className="w-4 h-4" /> : <Grid className="w-4 h-4" />}
          tooltip={viewMode === 'single' ? 'Single Page' : 'Continuous'}
          onClick={() => setViewMode(viewMode === 'single' ? 'continuous' : 'single')}
          active={true}
        />
        
        <div className="w-px h-6 bg-vscode-border mx-1" />
        
        <ToolbarButton
          icon={theme === 'dark' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          tooltip="Toggle Theme"
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
        />
      </div>
    </motion.div>
  );
}

function ToolbarButton({
  icon,
  tooltip,
  onClick,
  active = false,
}: {
  icon: React.ReactNode;
  tooltip: string;
  onClick: () => void;
  active?: boolean;
}) {
  return (
    <motion.button
      whileHover={{ scale: 1.1, backgroundColor: '#2a2d2e' }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className={`
        p-2 rounded-full transition-colors duration-fast
        ${active ? 'bg-vscode-accent text-white' : 'text-vscode-text-primary hover:text-vscode-text-bright'}
      `}
      title={tooltip}
    >
      {icon}
    </motion.button>
  );
}
```

### 8.2 Loading Spinner - Beautiful Animations

**`src/components/common/Spinner.tsx`**

```typescript
'use client';

import { motion } from 'framer-motion';

interface SpinnerProps {
  size?: 'sm' | 'md' | 'lg';
  message?: string;
}

export function Spinner({ size = 'md', message }: SpinnerProps) {
  const sizeClasses = {
    sm: 'w-4 h-4',
    md: 'w-8 h-8',
    lg: 'w-12 h-12',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative">
        {/* Outer Ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
          className={`${sizeClasses[size]} border-2 border-vscode-accent/30 border-t-vscode-accent rounded-full`}
        />
        
        {/* Inner Pulsing Circle */}
        <motion.div
          animate={{ scale: [0.8, 1.2, 0.8], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-vscode-accent rounded-full"
        />
      </div>
      
      {message && (
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-sm text-vscode-text-secondary"
        >
          {message}
        </motion.p>
      )}
    </div>
  );
}
```

---

## 📚 Type Definitions

### PDF Types

**`src/types/pdf.types.ts`**

```typescript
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
```

---

## 🎯 Performance Optimization

### Virtual Scrolling Implementation

**`src/hooks/useVirtualScroll.ts`**

```typescript
import { useState, useEffect, useCallback } from 'react';

interface VirtualScrollOptions {
  totalPages: number;
  viewportHeight: number;
  pageHeight: number;
  enabled: boolean;
  overscan?: number;
}

export function useVirtualScroll({
  totalPages,
  viewportHeight,
  pageHeight,
  enabled,
  overscan = 2,
}: VirtualScrollOptions) {
  const [scrollTop, setScrollTop] = useState(0);
  const [visiblePages, setVisiblePages] = useState<number[]>([]);

  const calculateVisiblePages = useCallback(() => {
    if (!enabled || totalPages === 0) {
      return [1];
    }

    const startIndex = Math.floor(scrollTop / pageHeight);
    const endIndex = Math.ceil((scrollTop + viewportHeight) / pageHeight);

    const start = Math.max(0, startIndex - overscan);
    const end = Math.min(totalPages - 1, endIndex + overscan);

    const pages = [];
    for (let i = start; i <= end; i++) {
      pages.push(i + 1);
    }

    return pages;
  }, [scrollTop, viewportHeight, pageHeight, totalPages, enabled, overscan]);

  useEffect(() => {
    setVisiblePages(calculateVisiblePages());
  }, [calculateVisiblePages]);

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  return {
    visiblePages,
    handleScroll,
  };
}
```

### Lazy Loading Pages

**`src/components/pdf/LazyPDFPage.tsx`**

```typescript
'use client';

import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Page } from 'react-pdf';

interface LazyPDFPageProps {
  pageNumber: number;
  width: number;
}

export function LazyPDFPage({ pageNumber, width }: LazyPDFPageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, {
    margin: '500px', // Load 500px before entering viewport
    once: false,
  });

  return (
    <div ref={ref} className="pdf-page-container">
      {isInView ? (
        <Page
          pageNumber={pageNumber}
          width={width}
          renderTextLayer={true}
          renderAnnotationLayer={true}
          loading={
            <div className="flex items-center justify-center h-[600px] bg-vscode-bg-secondary rounded-lg animate-pulse">
              <span className="text-vscode-text-secondary text-sm">
                Loading page {pageNumber}...
              </span>
            </div>
          }
        />
      ) : (
        <div className="h-[600px] bg-vscode-bg-secondary/50 rounded-lg flex items-center justify-center">
          <span className="text-vscode-text-disabled text-sm">Page {pageNumber}</span>
        </div>
      )}
    </div>
  );
}
```

---

## 🎨 Advanced Animations

### Page Transition Animations

**`src/components/pdf/PageTransition.tsx`**

```typescript
import { motion, Variants } from 'framer-motion';

const pageVariants: Variants = {
  enter: (direction: number) => ({
    x: direction > 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.9,
  }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
  },
  exit: (direction: number) => ({
    x: direction < 0 ? 1000 : -1000,
    opacity: 0,
    scale: 0.9,
  }),
};

export function PageTransition({ 
  children, 
  pageNumber 
}: { 
  children: React.ReactNode; 
  pageNumber: number;
}) {
  return (
    <motion.div
      key={pageNumber}
      custom={1}
      variants={pageVariants}
      initial="enter"
      animate="center"
      exit="exit"
      transition={{
        x: { type: 'spring', stiffness: 300, damping: 30 },
        opacity: { duration: 0.2 },
        scale: { duration: 0.3 },
      }}
    >
      {children}
    </motion.div>
  );
}
```

### Micro-Interactions

**`src/styles/animations.css`**

```css
/* Glow Effect on Active Elements */
@keyframes glow-pulse {
  0%, 100% {
    box-shadow: 0 0 5px rgba(0, 122, 204, 0.3);
  }
  50% {
    box-shadow: 0 0 20px rgba(0, 122, 204, 0.6);
  }
}

.glow-accent {
  animation: glow-pulse 2s ease-in-out infinite;
}

/* Shimmer Loading Effect */
@keyframes shimmer {
  0% {
    background-position: -1000px 0;
  }
  100% {
    background-position: 1000px 0;
  }
}

.shimmer {
  background: linear-gradient(
    90deg,
    #2d2d30 0%,
    #37373d 50%,
    #2d2d30 100%
  );
  background-size: 1000px 100%;
  animation: shimmer 2s infinite;
}

/* Ripple Effect */
@keyframes ripple {
  to {
    transform: scale(4);
    opacity: 0;
  }
}

.ripple-effect {
  position: relative;
  overflow: hidden;
}

.ripple-effect::after {
  content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  width: 20px;
  height: 20px;
  background: rgba(0, 122, 204, 0.5);
  border-radius: 50%;
  transform: translate(-50%, -50%) scale(0);
}

.ripple-effect:active::after {
  animation: ripple 0.6s ease-out;
}

/* Fade Slide In */
@keyframes fade-slide-up {
  from {
    opacity: 0;
    transform: translateY(20px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

.fade-slide-up {
  animation: fade-slide-up 0.4s ease-out;
}

/* Bounce In */
@keyframes bounce-in {
  0% {
    opacity: 0;
    transform: scale(0.3);
  }
  50% {
    opacity: 1;
    transform: scale(1.05);
  }
  70% {
    transform: scale(0.9);
  }
  100% {
    transform: scale(1);
  }
}

.bounce-in {
  animation: bounce-in 0.5s ease-out;
}
```

---

## 🚀 Performance Best Practices

### 1. Code Splitting & Lazy Loading

```typescript
// Lazy load heavy components
import { lazy, Suspense } from 'react';
import { Spinner } from '@/components/common/Spinner';

const PDFViewer = lazy(() => import('@/components/pdf/PDFViewer'));
const SettingsPanel = lazy(() => import('@/components/settings/SettingsPanel'));

function App() {
  return (
    <Suspense fallback={<Spinner size="lg" message="Loading..." />}>
      <PDFViewer />
    </Suspense>
  );
}
```

### 2. Memoization for Expensive Operations

```typescript
import { useMemo, useCallback } from 'react';

function PDFPageList({ pages }: { pages: number[] }) {
  // Memoize expensive calculations
  const visiblePages = useMemo(() => {
    return pages.filter(p => p >= startPage && p <= endPage);
  }, [pages, startPage, endPage]);

  // Memoize callbacks
  const handlePageClick = useCallback((page: number) => {
    setCurrentPage(page);
  }, [setCurrentPage]);

  return (
    <div>
      {visiblePages.map(page => (
        <PDFPage key={page} pageNumber={page} onClick={handlePageClick} />
      ))}
    </div>
  );
}
```

### 3. Debounce Resize Events

```typescript
import { useEffect, useState } from 'react';

function useDebounced Resize() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 });

  useEffect(() => {
    let timeoutId: NodeJS.Timeout;

    const handleResize = () => {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        setDimensions({
          width: window.innerWidth,
          height: window.innerHeight,
        });
      }, 250); // Debounce 250ms
    };

    window.addEventListener('resize', handleResize);
    handleResize(); // Initial call

    return () => {
      window.removeEventListener('resize', handleResize);
      clearTimeout(timeoutId);
    };
  }, []);

  return dimensions;
}
```

### 4. Image & Asset Optimization

```javascript
// vite.config.ts - Asset optimization
export default defineConfig({
  build: {
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          let extType = assetInfo.name.split('.').at(1);
          if (/png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType)) {
            extType = 'images';
          }
          return `assets/${extType}/[name]-[hash][extname]`;
        },
      },
    },
  },
  // Image optimization
  assetsInclude: ['**/*.pdf'],
});
```

---

## 🎨 Responsive Design - Mobile & Tablet Support

### Mobile-First Breakpoints

```typescript
// tailwind.config.js - Add custom breakpoints
module.exports = {
  theme: {
    screens: {
      'xs': '375px',
      'sm': '640px',
      'md': '768px',
      'lg': '1024px',
      'xl': '1280px',
      '2xl': '1536px',
    },
  },
};
```

### Responsive Layout Component

```typescript
'use client';

import { useMediaQuery } from '@/hooks/useMediaQuery';
import { MobileLayout } from './MobileLayout';
import { DesktopLayout } from './DesktopLayout';

export function ResponsiveLayout() {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const isTablet = useMediaQuery('(max-width: 1024px)');

  if (isMobile) {
    return <MobileLayout />;
  }

  if (isTablet) {
    return <TabletLayout />;
  }

  return <DesktopLayout />;
}
```

### Touch-Friendly Controls

```typescript
// Add touch gesture support
import { useSwipeable } from 'react-swipeable';

function PDFViewerMobile() {
  const { setCurrentPage, currentPage } = useReaderStore();

  const handlers = useSwipeable({
    onSwipedLeft: () => setCurrentPage(currentPage + 1),
    onSwipedRight: () => setCurrentPage(currentPage - 1),
    preventScrollOnSwipe: true,
    trackMouse: true,
  });

  return (
    <div {...handlers} className="touch-pan-y">
      {/* PDF content */}
    </div>
  );
}
```

---

## 🎭 Accessibility Features

### ARIA Labels & Keyboard Navigation

```typescript
function AccessibleButton({ label, children, ...props }) {
  return (
    <button
      aria-label={label}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          props.onClick?.();
        }
      }}
      {...props}
    >
      {children}
    </button>
  );
}
```

### Focus Management

```css
/* Focus visible styles */
*:focus-visible {
  outline: 2px solid #007acc;
  outline-offset: 2px;
  border-radius: 2px;
}

/* Skip to main content link */
.skip-link {
  position: absolute;
  top: -40px;
  left: 0;
  background: #007acc;
  color: white;
  padding: 8px;
  text-decoration: none;
  z-index: 100;
}

.skip-link:focus {
  top: 0;
}
```

---

## 🧪 Testing Strategy

### Component Testing with Vitest

```typescript
import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { Button } from '@/components/common/Button';

describe('Button', () => {
  it('renders with correct text', () => {
    render(<Button>Click me</Button>);
    expect(screen.getByText('Click me')).toBeInTheDocument();
  });

  it('handles click events', async () => {
    const handleClick = vi.fn();
    render(<Button onClick={handleClick}>Click</Button>);
    
    const button = screen.getByRole('button');
    await userEvent.click(button);
    
    expect(handleClick).toHaveBeenCalledOnce();
  });

  it('shows loading state', () => {
    render(<Button loading>Submit</Button>);
    expect(screen.getByRole('button')).toBeDisabled();
  });
});
```

---

## 📦 Build & Deployment

### Production Build Configuration

```typescript
// vite.config.ts - Production optimizations
export default defineConfig({
  build: {
    target: 'esnext',
    minify: 'esbuild',
    cssCodeSplit: true,
    sourcemap: false,
    rollupOptions: {
      output: {
        manualChunks: {
          'pdf-vendor': ['react-pdf', 'pdfjs-dist'],
          'ui-vendor': ['framer-motion', 'lucide-react'],
          'utils-vendor': ['zustand', 'date-fns'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
});
```

### Deployment to Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Build project
npm run build

# Deploy
vercel --prod
```

**`vercel.json`**

```json
{
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "framework": "vite",
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "X-Content-Type-Options",
          "value": "nosniff"
        },
        {
          "key": "X-Frame-Options",
          "value": "DENY"
        },
        {
          "key": "X-XSS-Protection",
          "value": "1; mode=block"
        }
      ]
    }
  ]
}
```

---

## 🎯 Implementation Checklist

### Phase 1: Setup (Week 1, Day 1-2)
- [ ] Create Vite + React + TypeScript project
- [ ] Install all dependencies (react-pdf, Tailwind, Framer Motion, Zustand)
- [ ] Configure Tailwind with VSCode colors
- [ ] Setup folder structure and path aliases
- [ ] Configure ESLint and Prettier
- [ ] Setup Git repository

### Phase 2: Core Layout (Week 1, Day 3-4)
- [ ] Build TopBar component with menu
- [ ] Build Sidebar with file explorer
- [ ] Build EditorPanel container
- [ ] Build StatusBar with indicators
- [ ] Implement ResizeHandle for sidebar
- [ ] Add layout animations

### Phase 3: PDF System (Week 1, Day 5 - Week 2, Day 1)
- [ ] Create FileUploader with drag-drop
- [ ] Integrate react-pdf library
- [ ] Configure PDF.js worker
- [ ] Implement file validation
- [ ] Build FileItem component
- [ ] Add upload progress indicator

### Phase 4: PDF Viewer (Week 2, Day 2-4)
- [ ] Build main PDFViewer component
- [ ] Implement single page view
- [ ] Implement continuous scroll view
- [ ] Add virtual scrolling
- [ ] Create LazyPDFPage component
- [ ] Add page transition animations
- [ ] Handle loading and error states

### Phase 5: Reader Controls (Week 2, Day 5)
- [ ] Build ZoomControl component
- [ ] Build NavigationControls component
- [ ] Create PageJumper input
- [ ] Add FloatingToolbar
- [ ] Implement ViewModeToggle

### Phase 6: VSCode Features (Week 3, Day 1-2)
- [ ] Apply complete VSCode dark theme
- [ ] Implement keyboard shortcuts system
- [ ] Create shortcuts help panel
- [ ] Add resizable panels
- [ ] Implement theme switcher (dark/light)

### Phase 7: State Management (Week 3, Day 3)
- [ ] Create fileStore with Zustand
- [ ] Create readerStore
- [ ] Create uiStore
- [ ] Add persistence with localStorage
- [ ] Implement state synchronization

### Phase 8: UI Polish (Week 3, Day 4)
- [ ] Integrate Lucide icons
- [ ] Add Framer Motion animations
- [ ] Create loading states and spinners
- [ ] Build empty states
- [ ] Add toast notifications
- [ ] Implement error boundaries

### Phase 9: Testing & Deploy (Week 3, Day 5)
- [ ] Write component tests
- [ ] Test on multiple browsers
- [ ] Test with various PDF files
- [ ] Performance testing
- [ ] Build production bundle
- [ ] Deploy to Vercel
- [ ] Setup analytics (optional)

---

## 🎨 Design Patterns & Best Practices

### 1. Component Composition Pattern

```typescript
// Bad: Monolithic component
function PDFReader() {
  return (
    <div>
      {/* 500+ lines of code */}
    </div>
  );
}

// Good: Composed components
function PDFReader() {
  return (
    <PDFLayout>
      <PDFHeader />
      <PDFSidebar />
      <PDFContent>
        <PDFViewer />
        <PDFControls />
      </PDFContent>
      <PDFFooter />
    </PDFLayout>
  );
}
```

### 2. Custom Hook Pattern

```typescript
// Extract complex logic into custom hooks
function usePDFDocument(file: File) {
  const [document, setDocument] = useState<PDFDocument | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    loadPDF(file);
  }, [file]);

  const loadPDF = async (file: File) => {
    setLoading(true);
    try {
      const pdf = await parsePDF(file);
      setDocument(pdf);
    } catch (err) {
      setError(err);
    } finally {
      setLoading(false);
    }
  };

  return { document, loading, error, reload: loadPDF };
}
```

### 3. Render Props Pattern for PDF Pages

```typescript
function PDFPageRenderer({ 
  pageNumber, 
  render 
}: { 
  pageNumber: number; 
  render: (props: PDFPageProps) => React.ReactNode;
}) {
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPage(pageNumber).then(setPage).finally(() => setLoading(false));
  }, [pageNumber]);

  if (loading) return <Spinner />;
  if (!page) return null;

  return <>{render({ page, pageNumber })}</>;
}

// Usage
<PDFPageRenderer
  pageNumber={5}
  render={({ page }) => (
    <div className="custom-page-style">
      <Page {...page} />
    </div>
  )}
/>
```

---

## 📚 Utility Functions

### File Helpers

**`src/utils/fileHelpers.ts`**

```typescript
export async function validatePDFFile(file: File): Promise<{ valid: boolean; error?: string }> {
  // Check file type
  if (file.type !== 'application/pdf' && !file.name.endsWith('.pdf')) {
    return { valid: false, error: 'File must be a PDF' };
  }

  // Check file size (50MB limit)
  const maxSize = 50 * 1024 * 1024;
  if (file.size > maxSize) {
    return { valid: false, error: 'File size exceeds 50MB limit' };
  }

  // Check if file is readable
  try {
    const buffer = await file.slice(0, 4).arrayBuffer();
    const header = new Uint8Array(buffer);
    const isPDF = header[0] === 0x25 && header[1] === 0x50 && header[2] === 0x44 && header[3] === 0x46;
    
    if (!isPDF) {
      return { valid: false, error: 'File is not a valid PDF' };
    }
  } catch (error) {
    return { valid: false, error: 'Cannot read file' };
  }

  return { valid: true };
}

export function generateFileId(file: File): string {
  return `${file.name}-${file.size}-${file.lastModified}`;
}

export async function generateThumbnail(file: File): Promise<string> {
  // Generate thumbnail from first page
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await getDocument({ data: arrayBuffer }).promise;
  const page = await pdf.getPage(1);
  
  const viewport = page.getViewport({ scale: 0.2 });
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d')!;
  
  canvas.height = viewport.height;
  canvas.width = viewport.width;
  
  await page.render({ canvasContext: context, viewport }).promise;
  
  return canvas.toDataURL();
}
```

### Formatters

**`src/utils/formatters.ts`**

```typescript
export function formatFileSize(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB'];
  let size = bytes;
  let unitIndex = 0;

  while (size >= 1024 && unitIndex < units.length - 1) {
    size /= 1024;
    unitIndex++;
  }

  return `${size.toFixed(1)} ${units[unitIndex]}`;
}

export function formatDuration(seconds: number): string {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  if (hrs > 0) {
    return `${hrs}h ${mins}m`;
  }
  if (mins > 0) {
    return `${mins}m ${secs}s`;
  }
  return `${secs}s`;
}

export function formatPageRange(current: number, total: number): string {
  return `Page ${current} of ${total}`;
}

export function calculateProgress(current: number, total: number): number {
  return Math.round((current / total) * 100);
}
```

---

## 🎯 Quality Assurance Checklist

### Visual Quality
- [ ] All components match VSCode aesthetic
- [ ] Colors are consistent with theme
- [ ] Typography is readable and consistent
- [ ] Spacing follows 4px grid system
- [ ] Icons are properly sized and aligned
- [ ] Animations are smooth (60fps)
- [ ] No visual glitches or flickers

### Functional Quality
- [ ] PDF uploads successfully
- [ ] PDF renders clearly at all zoom levels
- [ ] Navigation works in all view modes
- [ ] Keyboard shortcuts function correctly
- [ ] Sidebar resizing works smoothly
- [ ] Multiple files can be opened
- [ ] State persists across page reloads

### Performance Quality
- [ ] First page loads in < 2 seconds
- [ ] Page navigation is responsive (< 300ms)
- [ ] Scrolling is smooth (60fps)
- [ ] Memory usage stays under 1GB
- [ ] No memory leaks after long sessions
- [ ] Virtual scrolling works for large PDFs

### Code Quality
- [ ] TypeScript strict mode with no errors
- [ ] ESLint passes with no warnings
- [ ] All components are typed
- [ ] No console.log statements
- [ ] Comments for complex logic
- [ ] Consistent code formatting

### Browser Compatibility
- [ ] Chrome (latest 2 versions)
- [ ] Firefox (latest 2 versions)
- [ ] Safari (latest 2 versions)
- [ ] Edge (latest 2 versions)

### Responsive Design
- [ ] Works on desktop (1920x1080)
- [ ] Works on laptop (1366x768)
- [ ] Works on tablet (768x1024)
- [ ] Touch gestures work on tablet
- [ ] Layout adapts appropriately

---

## 🚀 Launch Readiness

### Pre-Launch Checklist

#### Technical
- [ ] Production build completes without errors
- [ ] Bundle size < 2MB (initial load)
- [ ] Lighthouse score > 90
- [ ] No security vulnerabilities
- [ ] Error tracking implemented
- [ ] Analytics implemented

#### Content
- [ ] README.md completed
- [ ] User documentation written
- [ ] Keyboard shortcuts reference
- [ ] Sample PDF included (optional)

#### Legal
- [ ] License file added (MIT recommended)
- [ ] Open source dependencies reviewed
- [ ] Privacy policy (if collecting data)

---

## 🎊 Success Metrics

### MVP Success Criteria

**Must Have:**
✅ Upload and render PDF files  
✅ Navigate pages smoothly  
✅ VSCode-style dark theme  
✅ Keyboard shortcuts working  
✅ Zoom controls functional  
✅ Responsive on desktop  

**Nice to Have:**
- Multiple file tabs
- Reading progress tracking
- Thumbnail generation
- Tablet optimization

### Post-Launch Metrics

- **Performance:** < 2s first page load, 60fps scrolling
- **Adoption:** 100+ users in first month
- **Engagement:** 15+ minute average session
- **Quality:** < 1% error rate

---

## 🎨 Visual Examples & Code Snippets

### Beautiful Page Number Indicator

```typescript
function AnimatedPageIndicator({ current, total }: { current: number; total: number }) {
  const progress = (current / total) * 100;

  return (
    <motion.div
      className="flex items-center gap-3"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="flex items-center gap-2">
        <motion.span
          key={current}
          initial={{ y: -10, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="text-sm font-semibold text-vscode-text-bright"
        >
          {current}
        </motion.span>
        <span className="text-sm text-vscode-text-secondary">/</span>
        <span className="text-sm text-vscode-text-secondary">{total}</span>
      </div>
      
      <div className="w-32 h-1 bg-vscode-bg-tertiary rounded-full overflow-hidden">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${progress}%` }}
          transition={{ duration: 0.3 }}
          className="h-full bg-gradient-to-r from-vscode-accent to-vscode-info"
        />
      </div>
    </motion.div>
  );
}
```

---

## 🎯 Conclusion

This implementation guide provides a **complete blueprint** for building VSBook - a visually stunning, highly functional PDF reader that developers will love.

### Key Success Factors:

1. **🎨 Visual Excellence:** Pixel-perfect VSCode aesthetic
2. **⚡ Performance:** Smooth, fast, responsive
3. **🎯 Developer UX:** Familiar shortcuts and patterns
4. **📱 Responsive:** Works across devices
5. **🔧 Maintainable:** Clean architecture, typed code
6. **🚀 Extensible:** Ready for future features

### Next Steps:

1. ✅ **Review & approve** this implementation guide
2. 📝 **Create tasks** in project management tool
3. 🎯 **Start Sprint 1** with project setup
4. 🔄 **Iterate rapidly** with daily demos
5. 🚀 **Launch MVP** in 3 weeks

---

**Document prepared by:** Lead Senior Frontend Developer (20+ Years Experience)  
**Date:** February 26, 2026  
**Status:** ✅ Ready for Implementation

*Let's build something beautiful! 🎨✨*
