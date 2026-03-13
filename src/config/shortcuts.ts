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
    nextPage: {
      keys: ['pagedown', 'space', 'arrowdown', 'arrowright'],
      description: 'Next page',
    },
    prevPage: {
      keys: ['pageup', 'shift+space', 'arrowup', 'arrowleft'],
      description: 'Previous page',
    },
    firstPage: { keys: ['home'], description: 'First page' },
    lastPage: { keys: ['end'], description: 'Last page' },
    gotoPage: { keys: ['mod+g'], description: 'Go to page...' },
  },
  help: {
    showShortcuts: { keys: ['mod+k', 'mod+s'], description: 'Show keyboard shortcuts' },
  },
} as const;
