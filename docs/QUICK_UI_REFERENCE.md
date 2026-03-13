# 🎨 VSBook - Quick UI Reference Guide

## 📐 Design System at a Glance

### Typography Scale
```css
xs    11px   Status bar, small metadata
sm    12px   File metadata, tertiary text
base  13px   Default UI text
md    14px   Sidebar items, labels
lg    16px   Descriptions, readable text
xl    20px   Section headers
2xl   24px   Modal titles
3xl   32px   Page titles
4xl   40px   Hero titles
5xl   48px   Hero titles (responsive)
```

### Spacing Scale (8px Grid)
```css
1     4px    Micro spacing (icon gaps)
2     8px    Inline element gaps
3     12px   Compact padding
4     16px   Default padding
5     20px   Comfortable spacing
6     24px   Spacious padding
8     32px   Section margins
10    40px   Major section gaps
12    48px   Large gaps
16    64px   Extra large gaps
20    80px   Hero section spacing
24    96px   Maximum gaps
```

### Component Heights
```css
Topbar:       35px
StatusBar:    22px
Button-sm:    32px
Button-md:    40px
Button-lg:    48px
Button-hero:  52px
Icon-sm:      20px
Icon-md:      24px
Icon-lg:      32px
Icon-xl:      64px
Icon-xxl:     80px
Icon-hero:    128px
```

### Sidebar Widths
```css
Default:      280px  (SIDEBAR_DEFAULT_WIDTH)
Minimum:      180px  (SIDEBAR_MIN_WIDTH)
Maximum:      500px  (SIDEBAR_MAX_WIDTH)
Collapsed:    48px   (When explicitly collapsed)
```

### Shadow System
```css
shadow-sm     Light touch (2px blur)
shadow-md     Medium depth (4px blur)
shadow-lg     Strong depth (8px blur)
shadow-xl     Maximum depth (16px blur)
```

### Animation Timing
```css
Fast:         200ms  (Button hover, icon hover)
Normal:       300ms  (Modal open, sidebar, transitions)
Slow:         400ms  (Page transitions, major changes)

Easing:       cubic-bezier(0.4, 0, 0.2, 1)
Spring:       damping: 30, stiffness: 300
```

---

## 🎯 Component Quick Reference

### Button
```tsx
<Button 
  size="sm"      // h-8 (32px), px-4 py-2
  size="md"      // h-10 (40px), px-5 py-2.5 [DEFAULT]
  size="lg"      // h-12 (48px), px-8 py-4
  variant="primary"   // bg-accent
  variant="secondary" // bg-secondary
  variant="danger"    // bg-error
/>
```

### IconButton
```tsx
<IconButton 
  size="sm"      // w-8 h-8, p-1.5
  size="md"      // w-10 h-10, p-2 [DEFAULT]
  size="lg"      // w-12 h-12, p-3
  active={bool}  // Accent background + white text
/>
```

### Spinner
```tsx
<Spinner 
  size="sm"      // w-5 h-5
  size="md"      // w-10 h-10 [DEFAULT]
  size="lg"      // w-16 h-16
/>
```

### Modal
```tsx
<Modal 
  size="sm"      // max-w-sm
  size="md"      // max-w-md [DEFAULT]
  size="lg"      // max-w-lg
  size="xl"      // max-w-xl
/>
// Padding: p-8
// Radius: rounded-xl
// Shadow: shadow-xl
```

---

## 🎨 Color Usage Guide

### Text Colors
```css
text-bright:      #ffffff  (Hero titles, active items)
text-primary:     #cccccc  (Default UI text)
text-secondary:   #858585  (Metadata, descriptions)
text-disabled:    #656565  (Disabled states)
```

### Background Colors
```css
bg-primary:       #1e1e1e  (Main background)
bg-secondary:     #252526  (Sidebar, panels)
bg-tertiary:      #2d2d30  (Modals, cards)
bg-hover:         #2a2d2e  (Hover states)
bg-active:        #37373d  (Active items)
```

### Accent Colors
```css
accent:           #007acc  (Primary actions, icons)
accent-hover:     #0e639c  (Hover state)
accent-active:    #005a9e  (Active state)
```

### Status Colors
```css
error:            #f48771  (Errors, close buttons)
warning:          #cca700  (Warnings)
success:          #89d185  (Success states)
info:             #75beff  (Info messages)
```

---

## 📏 Layout Guidelines

### Sidebar Layout
```css
Width:            280px (default)
Header height:    35px
Item padding:     px-4 py-2.5
Item gap:         gap-3
Empty padding:    py-16 px-4
```

### TopBar Layout
```css
Height:           35px
Padding:          px-3
Item gap:         gap-2.5
Icon size:        w-4 h-4
Menu width:       min-w-[240px]
```

### StatusBar Layout
```css
Height:           22px
Padding:          px-4
Item gap:         gap-5
Icon size:        w-4 h-4
Divider:          w-px h-3 bg-white/20
```

### Empty State Layout
```css
Max width:        max-w-2xl
Icon size:        w-32 h-32
Title:            text-4xl md:text-5xl
Description:      text-lg max-w-xl
Button height:    52px
Feature badges:   w-16 h-16
Feature gap:      gap-8
```

---

## 🎯 Spacing Patterns

### Vertical Rhythm
```
Hero Icon      (128px)
  ↓ mb-12 (48px gap)
Hero Title     (40px)
  ↓ mb-6 (24px gap)
Description    (18px)
  ↓ mb-12 (48px gap)
CTA Button     (52px)
  ↓ mt-20 (80px gap)
Feature Grid   (64px badges)
```

### Component Padding
```
Modal:         p-8  (32px all sides)
Card:          p-6  (24px all sides)
Button:        px-5 py-2.5 (20px x 10px)
Section:       py-12 (48px vertical)
Container:     px-8 (32px horizontal)
```

### Element Gaps
```
Icon-Text:     gap-2.5 (10px)
Button-Button: gap-3 (12px)
Section-Section: gap-8 (32px)
Component-Component: gap-4 (16px)
```

---

## 🎭 Hover Effects

### Buttons
```tsx
whileHover: { scale: 1.02 }
whileTap: { scale: 0.98 }
transition: { duration: 0.15 }
```

### Icon Buttons
```tsx
whileHover: { scale: 1.15, backgroundColor: '#2a2d2e' }
whileTap: { scale: 0.9 }
transition: { duration: 0.15 }
```

### Control Buttons
```tsx
whileHover: { 
  backgroundColor: '#2a2d2e',
  scale: 1.05,
  x: 3  // Slight slide for nav
}
disabled: { opacity: 0.4 }
```

### Cards/Pages
```tsx
whileHover: { 
  scale: 1.01,
  boxShadow: '0 24px 48px rgba(0,0,0,0.7)'
}
transition: { duration: 0.25 }
```

---

## 📱 Responsive Breakpoints

### Mobile (<768px)
```
- Feature grid: 1 column
- Text: text-4xl (40px titles)
- Padding: Reduced to px-6
- Touch targets: 44px minimum
- Full-width buttons
```

### Tablet (768px-1024px)
```
- Feature grid: 3 columns
- Text: text-5xl (48px titles)
- Standard padding
- Hover effects enabled
```

### Desktop (1024px+)
```
- All features visible
- Maximum spacing applied
- Full hover effects
- Progress bars shown
```

---

## 🎨 Animation Presets

### Entrance (Modal)
```tsx
initial: { scale: 0.95, opacity: 0, y: 20 }
animate: { scale: 1, opacity: 1, y: 0 }
transition: { 
  type: 'spring',
  damping: 30,
  stiffness: 300 
}
```

### Entrance (Page)
```tsx
initial: { opacity: 0, y: 20 }
animate: { opacity: 1, y: 0 }
transition: { duration: 0.3 }
```

### Entrance (Bar - TopBar/StatusBar)
```tsx
initial: { y: -35 }  // or { y: 22 } for bottom
animate: { y: 0 }
transition: { 
  duration: 0.3,
  ease: [0.4, 0, 0.6, 1] 
}
```

### Exit (Fade)
```tsx
exit: { opacity: 0 }
transition: { duration: 0.2 }
```

---

## 🔧 Common Patterns

### Card/Panel
```tsx
className="
  bg-vscode-bg-tertiary 
  border border-vscode-border 
  rounded-xl 
  p-8 
  shadow-xl
"
```

### Button (Primary)
```tsx
className="
  px-8 py-4 
  bg-vscode-accent 
  hover:bg-vscode-accent-hover 
  text-white 
  text-lg 
  font-semibold 
  rounded-lg 
  shadow-lg 
  transition-all 
  duration-200
"
```

### Icon Container
```tsx
className="
  w-16 h-16 
  flex items-center justify-center 
  bg-vscode-bg-tertiary 
  rounded-xl 
  border border-vscode-border 
  hover:border-vscode-accent 
  transition-colors
"
```

### Divider (Vertical)
```tsx
<div className="w-px h-3 bg-white/20" />
```

### Divider (Horizontal)
```tsx
<div className="h-px bg-vscode-border" />
```

---

## ✅ Quality Checklist

### Before Committing
- [ ] All text readable (16px+)
- [ ] All buttons clickable (44px+)
- [ ] All icons visible (20px+)
- [ ] Spacing consistent (8px grid)
- [ ] Shadows applied (4 levels)
- [ ] Animations smooth (200-300ms)
- [ ] Hover states work
- [ ] Focus states visible
- [ ] Responsive tested
- [ ] Build passes (npm run build)
- [ ] Lint passes (npm run lint)

---

## 🎯 Common Sizes Reference

### Most Used Icon Sizes
```
w-4 h-4    16px  (UI icons, controls)
w-5 h-5    20px  (Sidebar items)
w-6 h-6    24px  (Buttons, prominent icons)
w-10 h-10  40px  (Feature icons)
w-16 h-16  64px  (Empty state badges)
w-20 h-20  80px  (Empty state icons)
```

### Most Used Text Sizes
```
text-sm    12px  (Metadata)
text-base  13px  (Default UI)
text-md    14px  (Sidebar items)
text-lg    16px  (Descriptions)
text-2xl   24px  (Modal titles)
text-4xl   40px  (Hero titles)
```

### Most Used Padding
```
p-2        8px   (Compact)
p-4        16px  (Default)
p-6        24px  (Comfortable)
p-8        32px  (Spacious)
py-2.5     10px  (Buttons vertical)
px-4       16px  (Buttons horizontal)
```

### Most Used Margins
```
mb-4       16px  (Small gap)
mb-6       24px  (Medium gap)
mb-8       32px  (Large gap)
mb-12      48px  (Extra large gap)
mt-20      80px  (Hero section gap)
```

---

## 🚀 Quick Tips

1. **Spacing**: Always use multiples of 4px (8px grid)
2. **Icons**: Minimum 20px for clickable elements
3. **Text**: Minimum 16px for body text
4. **Buttons**: Minimum 44px height for touch
5. **Shadows**: Use 4-level system consistently
6. **Animations**: 200ms for interactions, 300ms for transitions
7. **Hover**: Always provide visual feedback
8. **Focus**: Always visible (outline + border-radius)
9. **Contrast**: Maintain WCAG AA (4.5:1 for text)
10. **Responsive**: Test mobile, tablet, desktop

---

**Version:** 1.0  
**Last Updated:** February 26, 2026  
**Status:** ✅ Production Ready

*Quick reference for maintaining consistent UI across VSBook*
