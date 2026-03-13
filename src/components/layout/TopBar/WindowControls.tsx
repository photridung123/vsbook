import { Minimize2, Maximize2, X } from 'lucide-react';

export function WindowControls() {
  return (
    <div className="flex items-center h-full">
      <button
        className="h-full w-[45px] flex items-center justify-center hover:bg-vscode-bg-hover transition-colors duration-150"
        title="Minimize"
      >
        <Minimize2 className="w-3.5 h-3.5 text-vscode-text-secondary" />
      </button>
      <button
        className="h-full w-[45px] flex items-center justify-center hover:bg-vscode-bg-hover transition-colors duration-150"
        title="Maximize"
      >
        <Maximize2 className="w-3.5 h-3.5 text-vscode-text-secondary" />
      </button>
      <button
        className="h-full w-[45px] flex items-center justify-center hover:bg-vscode-error hover:text-white transition-all duration-150"
        title="Close"
      >
        <X className="w-3.5 h-3.5 text-vscode-text-secondary" />
      </button>
    </div>
  );
}
