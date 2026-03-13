# 📚 VSBook - Visual Studio Code-Inspired PDF Reader

<div align="center">

![VSBook Logo](https://img.shields.io/badge/VSBook-PDF%20Reader-007acc?style=for-the-badge&logo=visual-studio-code)

**A beautiful, developer-friendly PDF ebook reader inspired by Visual Studio Code**

[![TypeScript](https://img.shields.io/badge/TypeScript-5.0+-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-18+-61dafb?logo=react&logoColor=white)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-5.0+-646cff?logo=vite&logoColor=white)](https://vitejs.dev/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-3.4+-38bdf8?logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)

[Features](#-features) • [Quick Start](#-quick-start) • [Screenshots](#-screenshots) • [Keyboard Shortcuts](#-keyboard-shortcuts) • [Architecture](#-architecture)

</div>

---

## ✨ Features

### 🎨 **Visual Excellence**
- **VSCode Dark+ Theme** - Pixel-perfect recreation of the beloved developer theme
- **Smooth Animations** - 60fps Framer Motion animations throughout
- **Beautiful UI** - Clean, professional interface with subtle hover effects
- **Custom Scrollbars** - Elegant scrollbars matching VSCode aesthetics

### 📖 **Reading Experience**
- **PDF Rendering** - High-quality PDF rendering with text selection support
- **Multiple View Modes** - Single page or continuous scrolling
- **Zoom Controls** - 25% to 400% zoom with fit-to-width
- **Page Navigation** - Previous/Next, First/Last, Go-to-page

### ⚡ **Developer Features**
- **Keyboard Shortcuts** - Full VSCode-style keyboard navigation
- **Resizable Sidebar** - Drag to resize file explorer panel
- **Tab Management** - Multiple PDFs with tab switching
- **File Explorer** - Manage multiple open documents

### 🚀 **Performance**
- **Virtual Scrolling** - Optimized rendering for large PDFs
- **Lazy Loading** - Pages load on-demand
- **Code Splitting** - Separate vendor chunks for faster loading
- **Persistent State** - Resume exactly where you left off

---

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation

```bash
# Clone the repository
git clone <your-repo-url>
cd vsbook-app

# Install dependencies
npm install

# Start development server
npm run dev
```

The application will open at **http://localhost:3000**

### Build for Production

```bash
# Create optimized production build
npm run build

# Preview production build
npm run preview
```

---

## 🖼️ Screenshots

### Empty State - Welcome Screen
Beautiful welcome screen with animated book icon and feature highlights.

### PDF Reading - Single Page Mode
Clean, distraction-free reading with floating controls.

### PDF Reading - Continuous Mode
Smooth scrolling through multiple pages with elegant shadows.

### File Explorer
Resizable sidebar showing all open PDFs with metadata.

---

## ⌨️ Keyboard Shortcuts

### File Operations
| Shortcut | Action |
|----------|--------|
| `⌘O` (Ctrl+O) | Open file |
| `⌘W` (Ctrl+W) | Close current file |
| `⌘B` (Ctrl+B) | Toggle sidebar |

### Navigation
| Shortcut | Action |
|----------|--------|
| `Space`, `→`, `↓`, `Page Down` | Next page |
| `Shift+Space`, `←`, `↑`, `Page Up` | Previous page |
| `Home` | First page |
| `End` | Last page |
| `⌘G` (Ctrl+G) | Go to page... |

### View Controls
| Shortcut | Action |
|----------|--------|
| `⌘+` (Ctrl+Plus) | Zoom in |
| `⌘-` (Ctrl+Minus) | Zoom out |
| `⌘0` (Ctrl+0) | Reset zoom (100%) |
| `⌘1` (Ctrl+1) | Single page view |
| `⌘2` (Ctrl+2) | Continuous view |

### Help
| Shortcut | Action |
|----------|--------|
| `⌘K ⌘S` (Ctrl+K Ctrl+S) | Show all shortcuts |

---

## 🏗️ Architecture

### Technology Stack

```
Core Framework
├── React 18.2+              UI library
├── TypeScript 5.0+          Type safety
└── Vite 5.0+                Build tool & dev server

UI & Styling
├── TailwindCSS 3.4+         Utility-first CSS
├── Framer Motion 11+        Animations
├── Lucide React             Icon library
└── clsx / tailwind-merge    Conditional classes

PDF Handling
├── react-pdf 7.7+           PDF rendering
└── pdfjs-dist 4.0+          PDF.js core

State Management
└── Zustand 4.5+             Lightweight global state

Utilities
├── date-fns                 Date formatting
├── file-saver               File downloads
└── react-hotkeys-hook       Keyboard shortcuts
```

### Project Structure

```
vsbook-app/
├── src/
│   ├── components/
│   │   ├── layout/              # Layout components
│   │   │   ├── TopBar/          # Top navigation bar
│   │   │   ├── Sidebar/         # File explorer sidebar
│   │   │   ├── EditorPanel/     # Main content area
│   │   │   ├── StatusBar/       # Bottom status bar
│   │   │   └── AppLayout.tsx    # Main layout container
│   │   ├── pdf/                 # PDF-specific components
│   │   │   └── PDFViewer.tsx    # PDF rendering engine
│   │   ├── upload/              # File upload components
│   │   │   └── FileUploader.tsx # Drag-drop uploader
│   │   ├── controls/            # Reader controls
│   │   │   ├── ZoomControl.tsx  # Zoom in/out/fit
│   │   │   └── NavigationControls.tsx # Page navigation
│   │   ├── common/              # Reusable UI components
│   │   │   ├── Button.tsx
│   │   │   ├── IconButton.tsx
│   │   │   ├── Spinner.tsx
│   │   │   ├── Tooltip.tsx
│   │   │   └── Modal.tsx
│   │   └── feedback/            # Feedback components
│   │       ├── EmptyState.tsx   # No files state
│   │       └── ErrorBoundary.tsx # Error handling
│   ├── hooks/                   # Custom React hooks
│   │   ├── useVirtualScroll.ts  # Virtual scrolling
│   │   ├── useKeyboardShortcuts.ts # Keyboard handling
│   │   └── useMediaQuery.ts     # Responsive design
│   ├── store/                   # Zustand stores
│   │   ├── fileStore.ts         # File management
│   │   ├── readerStore.ts       # Reader settings
│   │   └── uiStore.ts           # UI preferences
│   ├── types/                   # TypeScript definitions
│   │   ├── pdf.types.ts
│   │   ├── app.types.ts
│   │   └── ui.types.ts
│   ├── utils/                   # Utility functions
│   │   ├── fileHelpers.ts       # File operations
│   │   ├── formatters.ts        # Data formatters
│   │   └── constants.ts         # App constants
│   ├── config/                  # Configuration
│   │   ├── pdfConfig.ts         # PDF.js config
│   │   └── shortcuts.ts         # Keyboard mappings
│   ├── styles/                  # Global styles
│   │   ├── globals.css          # Base styles
│   │   └── animations.css       # Keyframe animations
│   └── App.tsx                  # Root component
├── tailwind.config.js           # Tailwind configuration
├── vite.config.ts               # Vite configuration
└── tsconfig.json                # TypeScript configuration
```

---

## 🎨 Design System

### Color Palette (VSCode Dark+)

```css
Backgrounds:
  Primary:    #1e1e1e
  Secondary:  #252526
  Tertiary:   #2d2d30
  Elevated:   #37373d
  Hover:      #2a2d2e

Accent:
  Primary:    #007acc (VSCode Blue)
  Hover:      #0e639c
  Pressed:    #005a9e

Text:
  Bright:     #ffffff
  Primary:    #cccccc
  Secondary:  #858585
  Disabled:   #656565

Borders:
  Primary:    #3e3e42
  Subtle:     #454545
  Active:     #007acc

Semantic:
  Success:    #89d185
  Warning:    #cca700
  Error:      #f48771
  Info:       #75beff
```

### Typography

```css
Font Family:
  UI:      'Segoe UI', 'SF Pro Text', system-ui
  Mono:    'Consolas', 'Monaco', 'Courier New'
  Reading: 'Georgia', 'Cambria', 'Times New Roman'

Font Sizes:
  xs:   11px    Tiny labels
  sm:   12px    Status bar
  base: 13px    Default UI
  md:   14px    Sidebar items
  lg:   16px    Section headers
  xl:   20px    Page headers
  2xl:  24px    Titles
```

---

## 🔧 Configuration

### Environment Variables

No environment variables required. The application runs entirely client-side.

### Customization

#### Change Sidebar Width Limits

Edit `src/utils/constants.ts`:

```typescript
export const SIDEBAR_MIN_WIDTH = 150;  // Minimum width
export const SIDEBAR_MAX_WIDTH = 500;  // Maximum width
export const SIDEBAR_DEFAULT_WIDTH = 250;  // Default width
```

#### Modify Zoom Levels

Edit `src/utils/constants.ts`:

```typescript
export const ZOOM_LEVELS = [25, 50, 75, 100, 125, 150, 200, 300, 400];
```

#### Adjust Max File Size

Edit `src/utils/constants.ts`:

```typescript
export const MAX_FILE_SIZE = 50 * 1024 * 1024;  // 50MB
```

---

## 🧪 Development

### Available Scripts

```bash
npm run dev       # Start development server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

### Code Quality

The project enforces:
- **TypeScript Strict Mode** - Full type safety
- **ESLint** - Code quality rules
- **Prettier** - Consistent formatting
- **No Console Logs** - Clean production code
- **Complexity Limits** - Maximum complexity of 10

---

## 📂 File Management

### Supported Formats
- ✅ PDF files (.pdf)
- ❌ EPUB (coming soon)
- ❌ MOBI (coming soon)

### File Size Limits
- Maximum: 50MB per file
- Recommended: Under 20MB for best performance

### Storage
- Files are stored in browser memory (IndexedDB via Zustand persistence)
- File metadata persists across sessions
- Actual file data is re-uploaded on page reload

---

## 🎯 Features Roadmap

### ✅ Completed (v1.0)
- [x] VSCode-inspired UI
- [x] PDF upload and rendering
- [x] Single and continuous view modes
- [x] Zoom controls
- [x] Keyboard shortcuts
- [x] Resizable sidebar
- [x] Tab management
- [x] Reading progress tracking

### 🚧 In Progress (v1.1)
- [ ] Text highlighting
- [ ] Annotations and notes
- [ ] Bookmarks
- [ ] Search within PDF
- [ ] Light theme
- [ ] Table of contents

### 🔮 Future (v2.0)
- [ ] AI summaries
- [ ] Split view mode
- [ ] EPUB/MOBI support
- [ ] Cloud sync
- [ ] Collaboration features
- [ ] Mobile app

---

## 🤝 Contributing

Contributions are welcome! Please follow these guidelines:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Code Style

- Follow existing code patterns
- Use TypeScript strict mode
- Keep functions under 50 lines
- Extract complex logic into hooks
- Add JSDoc comments for complex functions

---

## 🐛 Known Issues

### PDF.js Worker
The application loads the PDF.js worker from CDN. For offline use, download the worker file and update the path in `src/config/pdfConfig.ts`.

### Large Files
PDFs over 100MB may experience performance issues. Virtual scrolling helps but very large files should be split.

### Browser Compatibility
- Chrome/Edge: Full support
- Firefox: Full support
- Safari: Full support (15+)
- Mobile browsers: Limited (touch gestures coming soon)

---

## 📄 License

MIT License - see [LICENSE](LICENSE) for details

---

## 🙏 Acknowledgments

- **Visual Studio Code** - UI/UX inspiration
- **PDF.js** - PDF rendering engine by Mozilla
- **Framer Motion** - Beautiful animations
- **Zustand** - Simple state management

---

## 📞 Support

- 📧 Email: support@vsbook.dev
- 🐛 Issues: [GitHub Issues](https://github.com/yourusername/vsbook/issues)
- 💬 Discussions: [GitHub Discussions](https://github.com/yourusername/vsbook/discussions)

---

## 🌟 Star History

If you find VSBook useful, please consider giving it a star! ⭐

---

<div align="center">

**Built with ❤️ by developers, for developers**

[Website](https://vsbook.dev) • [Documentation](https://docs.vsbook.dev) • [Blog](https://blog.vsbook.dev)

</div>
