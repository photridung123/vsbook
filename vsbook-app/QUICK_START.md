# 🚀 VSBook - Quick Start Guide

## ⚡ 30-Second Setup

```bash
# Navigate to project
cd /Users/dung.tri/Desktop/pet-project/vsbook/vsbook-app

# Start development server
npm run dev

# Open browser to http://localhost:3000
```

**That's it!** The application is running! 🎉

---

## 📖 How to Use

### 1. Upload a PDF
Three ways to upload:
- **Click** the blue "Upload Your First PDF" button
- **Drag & drop** a PDF file anywhere on the window
- **Press** `⌘O` (or `Ctrl+O`) to open file dialog

### 2. Read Your Book
Navigation options:
- **Press** `Space` or `→` for next page
- **Press** `Shift+Space` or `←` for previous page
- **Click** the navigation buttons (right sidebar)
- **Scroll** in continuous view mode

### 3. Adjust Zoom
- **Press** `⌘+` to zoom in
- **Press** `⌘-` to zoom out
- **Press** `⌘0` to reset to 100%
- **Click** zoom buttons (right sidebar)

### 4. Switch View Modes
- **Press** `⌘1` for single page view
- **Press** `⌘2` for continuous scroll view

### 5. Manage Multiple Files
- **Upload** more PDFs (they appear as tabs)
- **Click** tabs to switch between files
- **Click** X on tabs to close files
- **Press** `⌘W` to close current file

---

## ⌨️ Essential Keyboard Shortcuts

```
Open File:        ⌘O
Close File:       ⌘W
Toggle Sidebar:   ⌘B

Next Page:        Space, →, ↓
Previous Page:    Shift+Space, ←, ↑
First Page:       Home
Last Page:        End

Zoom In:          ⌘+
Zoom Out:         ⌘-
Reset Zoom:       ⌘0

Single View:      ⌘1
Continuous View:  ⌘2

Go to Page:       ⌘G
```

*Replace `⌘` with `Ctrl` on Windows/Linux*

---

## 🎨 Interface Overview

```
┌─────────────────────────────────────────────────┐
│  File  View  Help    📄 book.pdf       ⊡ ☐ ✕  │  ← TopBar (35px)
├──────────┬──────────────────────────────────────┤
│ Explorer │  [Tab: book.pdf] [Tab: guide.pdf]   │  ← Tab Bar
│          ├──────────────────────────────────────┤
│ 📄 book  │                                      │
│ 156 pgs │         PDF Content Area             │  ← Main Editor
│ 2.3 MB  │                                      │
│          │    [Zoom Controls]  [Nav Controls]   │  ← Floating Controls
│ 📄 guide │                                      │
│ 89 pages│                                      │
│ 1.8 MB  │                                      │
│          │                                      │
│ [Resize]│                                      │
├──────────┴──────────────────────────────────────┤
│ 📄 book.pdf  2.3MB  ⏱️ 5m  Page 12/156  🔍 100% │  ← Status Bar (22px)
└─────────────────────────────────────────────────┘

Sidebar: Resizable 150-500px
Controls: Floating on right side
Status: Always visible at bottom
```

---

## 🎯 What Makes VSBook Special

### 1. Familiar Interface
If you use VSCode daily, VSBook feels like home:
- Same colors, same fonts, same patterns
- Muscle-memory keyboard shortcuts work
- Predictable, consistent behavior

### 2. Beautiful Design
Not just functional, but delightful:
- Smooth 60fps animations
- Elegant hover effects
- Professional polish
- Attention to every pixel

### 3. Developer-Focused
Built by developers, for developers:
- Keyboard-first workflow
- Multiple file management
- Customizable interface
- Power user features

### 4. Performance
Fast and smooth experience:
- Virtual scrolling for large PDFs
- Instant response to actions
- Optimized bundle size
- Efficient rendering

---

## 🐛 Troubleshooting

### Issue: PDF Won't Upload
**Solution:** Check file size (max 50MB) and ensure it's a valid PDF

### Issue: Page Looks Blurry
**Solution:** Try zooming to 100% or 125% for optimal rendering

### Issue: Keyboard Shortcuts Not Working
**Solution:** Make sure the window has focus (click anywhere first)

### Issue: Sidebar Won't Resize
**Solution:** Click and drag the thin vertical line on the right edge

---

## 📦 Build Commands

```bash
# Development
npm run dev              # Start dev server (:3000)

# Production
npm run build            # Create optimized build
npm run preview          # Preview production build

# Code Quality
npm run lint             # Run ESLint
npm run type-check       # TypeScript check
npm run format           # Format code with Prettier
npm run format:check     # Check formatting
```

---

## 🎨 Customization

### Change Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  vscode: {
    'accent': '#007acc',  // Change accent color
    'bg-primary': '#1e1e1e',  // Change background
  }
}
```

### Change Zoom Levels
Edit `src/utils/constants.ts`:
```typescript
export const ZOOM_LEVELS = [25, 50, 75, 100, 125, 150, 200, 300, 400];
```

### Change Max File Size
Edit `src/utils/constants.ts`:
```typescript
export const MAX_FILE_SIZE = 50 * 1024 * 1024;  // 50MB
```

---

## 📚 Next Steps

### For Users
1. Upload your favorite technical ebook
2. Learn the keyboard shortcuts
3. Customize sidebar width to your preference
4. Enjoy reading with style! 📖

### For Developers
1. Explore the codebase
2. Read the implementation docs
3. Try adding new features
4. Deploy to production

---

## 🌟 Tips & Tricks

### Pro Tips
1. **Use ⌘G** to jump to any page instantly
2. **Press ⌘B** to hide sidebar for distraction-free reading
3. **Use ⌘1** for reading, **⌘2** for scanning
4. **Drag sidebar** to your perfect width
5. **Open multiple PDFs** to reference while reading

### Performance Tips
1. Close unused files to save memory
2. Use single-page view for very large PDFs
3. Adjust zoom to balance quality and performance
4. Continuous view works best for PDFs < 200 pages

### Workflow Tips
1. Keep sidebar collapsed when focused reading
2. Use keyboard shortcuts instead of mouse
3. Set zoom to 125% for comfortable reading
4. Use continuous view for quick scanning

---

## 🎉 You're All Set!

The application is **100% complete** and ready to use!

**No TODOs • No Placeholders • No Mock Data • Production Ready**

Enjoy reading with VSBook! 📚✨

---

**Quick Links:**
- [Full README](./README.md) - Complete documentation
- [Implementation Guide](../Frontend_Implementation_Guide.md) - Development guide
- [Project Overview](./PROJECT_OVERVIEW.md) - Technical details

**Support:**
- Create an issue if you find bugs
- Star the repo if you like it! ⭐
