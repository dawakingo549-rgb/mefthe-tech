import React, { useState } from 'react';
import {
  Play,
  Undo2,
  Redo2,
  Sun,
  Moon,
  LayoutTemplate,
  Download,
  GitBranch,
  Layers,
} from 'lucide-react';

interface TopBarProps {
  docName: string;
  onRenameDoc: (name: string) => void;
  canUndo: boolean;
  canRedo: boolean;
  onUndo: () => void;
  onRedo: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  showFlows: boolean;
  onToggleFlows: () => void;
  onOpenTemplates: () => void;
  onExportSelected: () => void;
  onOpenPresent: () => void;
  flowCount: number;
}

export const TopBar: React.FC<TopBarProps> = ({
  docName,
  onRenameDoc,
  canUndo,
  canRedo,
  onUndo,
  onRedo,
  isDark,
  onToggleTheme,
  showFlows,
  onToggleFlows,
  onOpenTemplates,
  onExportSelected,
  onOpenPresent,
  flowCount,
}) => {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(docName);

  const commitRename = () => {
    setEditing(false);
    const trimmed = draft.trim();
    if (trimmed) {
      onRenameDoc(trimmed);
    } else {
      setDraft(docName);
    }
  };

  return (
    <header className="h-12 shrink-0 flex items-center justify-between gap-6 px-4 border-b border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 select-none z-30">
      {/* Zone 1: Brand & Document History */}
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-2 shrink-0">
          <div className="w-6 h-6 rounded-md bg-blue-600 flex items-center justify-center text-white">
            <Layers className="w-3.5 h-3.5" />
          </div>
          <span className="text-sm font-bold tracking-tight whitespace-nowrap">
            Forma Studio
          </span>
        </div>

        <span className="text-zinc-300 dark:text-zinc-700" aria-hidden="true">/</span>

        {editing ? (
          <input
            autoFocus
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onBlur={commitRename}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commitRename();
              if (e.key === 'Escape') {
                setDraft(docName);
                setEditing(false);
              }
            }}
            className="px-2 py-0.5 text-sm font-medium rounded bg-zinc-100 dark:bg-zinc-900 border border-blue-500 outline-none max-w-[200px]"
          />
        ) : (
          <button
            type="button"
            onClick={() => {
              setDraft(docName);
              setEditing(true);
            }}
            title="Click to rename file"
            className="text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white truncate max-w-[180px] px-1.5 py-0.5 rounded hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap"
          >
            {docName}
          </button>
        )}

        <div className="hidden sm:flex items-center gap-0.5 ml-2 pl-2 border-l border-zinc-200 dark:border-zinc-800">
          <button
            type="button"
            onClick={onUndo}
            disabled={!canUndo}
            title="Undo (Ctrl+Z)"
            className="p-1.5 rounded-md text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <Undo2 className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onRedo}
            disabled={!canRedo}
            title="Redo (Ctrl+Shift+Z)"
            className="p-1.5 rounded-md text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 hover:text-zinc-900 dark:hover:text-zinc-100 disabled:opacity-35 disabled:pointer-events-none transition-colors"
          >
            <Redo2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Zone 2: Studio Controls */}
      <div className="hidden md:flex items-center gap-2">
        <button
          type="button"
          onClick={onOpenTemplates}
          className="flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0"
        >
          <LayoutTemplate className="w-3.5 h-3.5" />
          Templates
        </button>

        <button
          type="button"
          onClick={onToggleFlows}
          className={`flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
            showFlows
              ? 'bg-blue-50 dark:bg-blue-500/15 text-blue-600 dark:text-blue-400'
              : 'text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-900'
          }`}
          title="Toggle prototype connection lines on canvas"
        >
          <GitBranch className="w-3.5 h-3.5" />
          Flows ({flowCount})
        </button>

        <button
          type="button"
          onClick={onToggleTheme}
          title={isDark ? 'Switch to Light Studio' : 'Switch to Dark Studio'}
          className="p-1.5 rounded-md text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors"
        >
          {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
        </button>
      </div>

      {/* Zone 3: Primary Actions */}
      <div className="flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={onExportSelected}
          className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-900 transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5" />
          Export SVG
        </button>

        <button
          type="button"
          onClick={onOpenPresent}
          className="flex items-center gap-1.5 px-3.5 py-1.5 text-xs font-semibold rounded-md bg-blue-600 hover:bg-blue-700 text-white transition-colors whitespace-nowrap shrink-0"
        >
          <Play className="w-3.5 h-3.5 fill-current" />
          Present
        </button>
      </div>
    </header>
  );
};
