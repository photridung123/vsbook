import { TopBar } from './TopBar';
import { Sidebar } from './Sidebar';
import { EditorPanel } from './EditorPanel';
import { StatusBar } from './StatusBar';
import { SettingsModal } from '@/components/settings/SettingsModal';
import { useKeyboardShortcuts } from '@/hooks/useKeyboardShortcuts';
import { useEffect } from 'react';
import { useReaderStore, useUiStore } from '@/store';

export function AppLayout() {
  useKeyboardShortcuts();
  const { incrementReadingTime } = useReaderStore();
  const { settingsOpen, setSettingsOpen } = useUiStore();

  useEffect(() => {
    const interval = setInterval(() => {
      incrementReadingTime();
    }, 1000);

    return () => clearInterval(interval);
  }, [incrementReadingTime]);

  return (
    <div className="h-screen overflow-hidden bg-vscode-bg-primary">
      <TopBar />
      <Sidebar />
      <EditorPanel />
      <StatusBar />
      <SettingsModal isOpen={settingsOpen} onClose={() => setSettingsOpen(false)} />
    </div>
  );
}
